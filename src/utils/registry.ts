// ============================================================
// MobileKit — Variable Registry
// ============================================================
// Single source of truth for all Variables created by the plugin.
// Foundations generators WRITE here. Component generators READ here.
// This lets components bind their properties to semantic tokens.
// ============================================================

type VarMap = Record<string, Variable>;

export const registry = {
  primitiveColor: {} as VarMap,    // e.g. "Blue/600" → Variable
  semanticColor:  {} as VarMap,    // e.g. "Brand/Primary" → Variable
  spacing:        {} as VarMap,    // e.g. "Spacing/4" → Variable
  radiusPrim:     {} as VarMap,    // e.g. "Radius/Medium" → Variable
  radiusSem:      {} as VarMap,    // e.g. "Radius/Button" → Variable
  typoSize:       {} as VarMap,    // e.g. "Body/Medium/Size" → Variable
  typoLine:       {} as VarMap,    // e.g. "Body/Medium/LineHeight" → Variable
};

/**
 * Re-hydrate the registry by scanning existing variable collections in the
 * current file. Lets Component generators find variables created by a
 * previous Foundations run (e.g. user runs Colors, then later runs Buttons).
 */
export async function hydrateRegistry(): Promise<void> {
  const collections = await figma.variables.getLocalVariableCollectionsAsync();
  const vars = await figma.variables.getLocalVariablesAsync();

  const idToVar: Record<string, Variable> = {};
  for (const v of vars) idToVar[v.id] = v;

  for (const col of collections) {
    let bucket: VarMap | null = null;
    switch (col.name) {
      case 'Primitive Colors': bucket = registry.primitiveColor; break;
      case 'Semantic Colors':  bucket = registry.semanticColor;  break;
      case 'Spacing':          bucket = registry.spacing;        break;
      case 'Radius':           bucket = registry.radiusPrim;     break;
      case 'Radius Semantic':  bucket = registry.radiusSem;      break;
      case 'Typography':       bucket = null; /* handled below */ break;
      default: continue;
    }

    if (bucket) {
      for (const vid of col.variableIds) {
        const v = idToVar[vid];
        if (v) bucket[v.name] = v;
      }
    }

    if (col.name === 'Typography') {
      for (const vid of col.variableIds) {
        const v = idToVar[vid];
        if (!v) continue;
        if (v.name.endsWith('/Size'))       registry.typoSize[v.name] = v;
        if (v.name.endsWith('/LineHeight')) registry.typoLine[v.name] = v;
      }
    }
  }
}

/** Convenience accessors — returns undefined if not found. */
export const getSemanticColor = (name: string) => registry.semanticColor[name];
export const getPrimitiveColor = (name: string) => registry.primitiveColor[name];
export const getSpacing = (name: string) => registry.spacing[name];
export const getRadiusSem = (name: string) => registry.radiusSem[name];
export const getRadiusPrim = (name: string) => registry.radiusPrim[name];
export const getTypoSize = (name: string) => registry.typoSize[name];
export const getTypoLine = (name: string) => registry.typoLine[name];
