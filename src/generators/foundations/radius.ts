// ============================================================
// MobileKit — Corner Radius Variables Generator
// ============================================================
import { RADIUS_PRIMITIVE, RADIUS_SEMANTIC } from '../../tokens/spacing-tokens';
import { registry } from '../../utils/registry';

export async function generateRadius(
  onProgress?: (msg: string) => void
): Promise<void> {
  onProgress?.('Creating Radius variables…');

  const existing = await findCollection('Radius');
  let collection: VariableCollection;
  let modeId: string;

  if (existing) {
    collection = existing;
    modeId = collection.modes[0].modeId;
    for (const vid of collection.variableIds) {
      const v = await figma.variables.getVariableByIdAsync(vid);
      if (!v) continue;
      if (v.name in RADIUS_PRIMITIVE) registry.radiusPrim[v.name] = v;
      if (v.name in RADIUS_SEMANTIC)  registry.radiusSem[v.name]  = v;
    }
  } else {
    collection = figma.variables.createVariableCollection('Radius');
    modeId = collection.modes[0].modeId;
    collection.renameMode(modeId, 'Value');
  }

  // ── Primitive Radius ────────────────────────────────────────
  for (const [name, value] of Object.entries(RADIUS_PRIMITIVE)) {
    let v = registry.radiusPrim[name];
    if (!v) {
      v = figma.variables.createVariable(name, collection, 'FLOAT');
      registry.radiusPrim[name] = v;
    }
    v.setValueForMode(modeId, value);
  }

  // ── Semantic Radius (aliases) ───────────────────────────────
  for (const [name, aliasTarget] of Object.entries(RADIUS_SEMANTIC)) {
    let v = registry.radiusSem[name];
    if (!v) {
      v = figma.variables.createVariable(name, collection, 'FLOAT');
      registry.radiusSem[name] = v;
    }
    const target = registry.radiusPrim[aliasTarget];
    if (target) {
      v.setValueForMode(modeId, {
        type: 'VARIABLE_ALIAS',
        id: target.id,
      } as VariableAlias);
    } else {
      v.setValueForMode(modeId, RADIUS_PRIMITIVE[aliasTarget] ?? 0);
    }
  }

  onProgress?.('✅ Radius done!');
}

async function findCollection(name: string): Promise<VariableCollection | null> {
  const cols = await figma.variables.getLocalVariableCollectionsAsync();
  return cols.find(c => c.name === name) ?? null;
}
