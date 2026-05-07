// ============================================================
// MobileKit — Typography Generator (with full variable binding)
// ============================================================
import { TYPOGRAPHY_TOKENS } from '../../tokens/typo-tokens';
import { loadInterFont } from '../../utils/color-utils';
import { registry } from '../../utils/registry';
import { invalidateTextStyleCache } from '../../utils/binder';

export async function generateTypography(
  onProgress?: (msg: string) => void
): Promise<void> {
  onProgress?.('Loading Inter font variants…');

  // Pre-load all needed font styles using robust loader
  const stylesNeeded = new Set<string>();
  for (const t of Object.values(TYPOGRAPHY_TOKENS)) {
    stylesNeeded.add(t.style);
  }
  const fontNameMap: Record<string, FontName> = {};
  for (const style of stylesNeeded) {
    fontNameMap[style] = await loadInterFont(style);
  }

  onProgress?.('Creating Typography variable collection…');

  // Create / reuse Typography variable collection
  let collection = await findCollection('Typography');
  let modeId: string;
  if (collection) {
    modeId = collection.modes[0].modeId;
    // Hydrate existing vars into registry
    for (const vid of collection.variableIds) {
      const v = await figma.variables.getVariableByIdAsync(vid);
      if (!v) continue;
      if (v.name.endsWith('/Size'))       registry.typoSize[v.name] = v;
      if (v.name.endsWith('/LineHeight')) registry.typoLine[v.name] = v;
    }
  } else {
    collection = figma.variables.createVariableCollection('Typography');
    modeId = collection.modes[0].modeId;
    collection.renameMode(modeId, 'Value');
  }

  onProgress?.('Creating Text Styles + binding to variables…');

  // Pre-fetch existing text styles so we can update instead of duplicate
  const existingStyles = await figma.getLocalTextStylesAsync();
  const styleByName: Record<string, TextStyle> = {};
  for (const s of existingStyles) styleByName[s.name] = s;

  for (const [name, token] of Object.entries(TYPOGRAPHY_TOKENS)) {
    // ── 1) Ensure Size + LineHeight variables exist ─────────
    let sizeVar = registry.typoSize[`${name}/Size`];
    if (!sizeVar) {
      sizeVar = figma.variables.createVariable(`${name}/Size`, collection, 'FLOAT');
      registry.typoSize[`${name}/Size`] = sizeVar;
    }
    sizeVar.setValueForMode(modeId, token.size);

    let lineVar = registry.typoLine[`${name}/LineHeight`];
    if (!lineVar) {
      lineVar = figma.variables.createVariable(`${name}/LineHeight`, collection, 'FLOAT');
      registry.typoLine[`${name}/LineHeight`] = lineVar;
    }
    lineVar.setValueForMode(modeId, token.lineHeight);

    // ── 2) Create / reuse Text Style ────────────────────────
    const style = styleByName[name] ?? figma.createTextStyle();
    style.name = name;
    style.fontName = fontNameMap[token.style];
    // We still set fontSize so style renders even if variables are unavailable.
    style.fontSize = token.size;
    style.lineHeight = { value: token.lineHeight, unit: 'PIXELS' };
    if (token.letterSpacing !== 0) {
      style.letterSpacing = { value: token.letterSpacing, unit: 'PIXELS' };
    }

    // ── 3) Bind Text Style → Variables (the key fix) ────────
    // Figma Text Style has setBoundVariable for 'fontSize' and 'lineHeight'.
    try {
      style.setBoundVariable('fontSize', sizeVar);
      style.setBoundVariable('lineHeight', lineVar);
    } catch (e) {
      console.warn(`Could not bind variables on style "${name}":`, e);
    }
  }

  invalidateTextStyleCache();
  onProgress?.('✅ Typography done!');
}

async function findCollection(name: string): Promise<VariableCollection | null> {
  const cols = await figma.variables.getLocalVariableCollectionsAsync();
  return cols.find(c => c.name === name) ?? null;
}
