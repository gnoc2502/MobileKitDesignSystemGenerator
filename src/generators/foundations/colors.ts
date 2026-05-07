// ============================================================
// MobileKit — Color Variables Generator
// ============================================================
import { PRIMITIVE_COLORS, SEMANTIC_COLORS } from '../../tokens/color-tokens';
import { hexToFigmaRGBA } from '../../utils/color-utils';
import { registry } from '../../utils/registry';

export async function generateColors(
  onProgress?: (msg: string) => void
): Promise<void> {
  onProgress?.('Creating Primitive Colors collection…');
  await createPrimitiveColors();

  onProgress?.('Creating Semantic Colors collection (Light/Dark)…');
  await createSemanticColors();

  onProgress?.('✅ Colors done!');
}

async function createPrimitiveColors(): Promise<void> {
  const existing = await findCollection('Primitive Colors');
  if (existing) {
    await hydrateFromCollection(existing, registry.primitiveColor);
    return;
  }

  const collection = figma.variables.createVariableCollection('Primitive Colors');
  const defaultModeId = collection.modes[0].modeId;
  collection.renameMode(defaultModeId, 'Value');

  for (const [hue, shades] of Object.entries(PRIMITIVE_COLORS)) {
    for (const [shade, hex] of Object.entries(shades)) {
      const varName = `${hue}/${shade}`;
      const variable = figma.variables.createVariable(varName, collection, 'COLOR');
      variable.setValueForMode(defaultModeId, hexToFigmaRGBA(hex));
      registry.primitiveColor[varName] = variable;
    }
  }
}

async function createSemanticColors(): Promise<void> {
  const existing = await findCollection('Semantic Colors');
  if (existing) {
    await hydrateFromCollection(existing, registry.semanticColor);
    return;
  }

  const collection = figma.variables.createVariableCollection('Semantic Colors');
  const lightModeId = collection.modes[0].modeId;
  collection.renameMode(lightModeId, 'Light');
  const darkModeId = collection.addMode('Dark');

  for (const [tokenPath, token] of Object.entries(SEMANTIC_COLORS)) {
    const variable = figma.variables.createVariable(tokenPath, collection, 'COLOR');

    const lightPrimVar = registry.primitiveColor[token.lightAlias];
    const darkPrimVar  = registry.primitiveColor[token.darkAlias];

    if (lightPrimVar && darkPrimVar) {
      variable.setValueForMode(lightModeId, {
        type: 'VARIABLE_ALIAS',
        id: lightPrimVar.id,
      } as VariableAlias);
      variable.setValueForMode(darkModeId, {
        type: 'VARIABLE_ALIAS',
        id: darkPrimVar.id,
      } as VariableAlias);
    } else {
      const lightHex = getPrimitiveHex(token.lightAlias);
      const darkHex  = getPrimitiveHex(token.darkAlias);
      variable.setValueForMode(lightModeId, hexToFigmaRGBA(lightHex));
      variable.setValueForMode(darkModeId, hexToFigmaRGBA(darkHex));
    }

    registry.semanticColor[tokenPath] = variable;
  }
}

function getPrimitiveHex(path: string): string {
  const [hue, shade] = path.split('/');
  return PRIMITIVE_COLORS[hue]?.[shade] ?? '#FF00FF';
}

async function findCollection(name: string): Promise<VariableCollection | null> {
  const cols = await figma.variables.getLocalVariableCollectionsAsync();
  return cols.find(c => c.name === name) ?? null;
}

async function hydrateFromCollection(
  col: VariableCollection,
  bucket: Record<string, Variable>
): Promise<void> {
  for (const vid of col.variableIds) {
    const v = await figma.variables.getVariableByIdAsync(vid);
    if (v) bucket[v.name] = v;
  }
}
