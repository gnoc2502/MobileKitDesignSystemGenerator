// ============================================================
// MobileKit — Spacing & Grid Variables Generator
// ============================================================
import { SPACING_TOKENS, GRID_TOKENS } from '../../tokens/spacing-tokens';
import { registry } from '../../utils/registry';

export async function generateSpacing(
  onProgress?: (msg: string) => void
): Promise<void> {
  onProgress?.('Creating Spacing variables…');
  await ensureSpacingCollection();

  onProgress?.('Creating Grid variables…');
  await ensureGridCollection();

  onProgress?.('✅ Spacing & Grid done!');
}

async function ensureSpacingCollection(): Promise<void> {
  const existing = await findCollection('Spacing');
  let collection: VariableCollection;
  let modeId: string;

  if (existing) {
    collection = existing;
    modeId = collection.modes[0].modeId;
    for (const vid of collection.variableIds) {
      const v = await figma.variables.getVariableByIdAsync(vid);
      if (v) registry.spacing[v.name] = v;
    }
  } else {
    collection = figma.variables.createVariableCollection('Spacing');
    modeId = collection.modes[0].modeId;
    collection.renameMode(modeId, 'Value');
  }

  for (const [name, value] of Object.entries(SPACING_TOKENS)) {
    let v = registry.spacing[name];
    if (!v) {
      v = figma.variables.createVariable(name, collection, 'FLOAT');
      registry.spacing[name] = v;
    }
    v.setValueForMode(modeId, value);
  }
}

async function ensureGridCollection(): Promise<void> {
  const existing = await findCollection('Grid');
  let collection: VariableCollection;
  let modeId: string;

  if (existing) {
    collection = existing;
    modeId = collection.modes[0].modeId;
  } else {
    collection = figma.variables.createVariableCollection('Grid');
    modeId = collection.modes[0].modeId;
    collection.renameMode(modeId, 'Value');
  }

  // Grid values aren't tracked in registry (not consumed by components)
  const existingIds = new Set(collection.variableIds);
  const existingByName: Record<string, Variable> = {};
  for (const vid of existingIds) {
    const v = await figma.variables.getVariableByIdAsync(vid);
    if (v) existingByName[v.name] = v;
  }
  for (const [name, value] of Object.entries(GRID_TOKENS)) {
    const v = existingByName[name]
      ?? figma.variables.createVariable(name, collection, 'FLOAT');
    v.setValueForMode(modeId, value);
  }
}

async function findCollection(name: string): Promise<VariableCollection | null> {
  const cols = await figma.variables.getLocalVariableCollectionsAsync();
  return cols.find(c => c.name === name) ?? null;
}
