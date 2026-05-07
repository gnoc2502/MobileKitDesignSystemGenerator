// ============================================================
// MobileKit — Spacing & Radius Token Definitions
// ============================================================

// ── Spacing Scale (4px base) ──────────────────────────────────
export const SPACING_TOKENS: Record<string, number> = {
  'Spacing/0':   0,
  'Spacing/1':   4,
  'Spacing/2':   8,
  'Spacing/3':   12,
  'Spacing/4':   16,
  'Spacing/5':   20,
  'Spacing/6':   24,
  'Spacing/8':   32,
  'Spacing/10':  40,
  'Spacing/12':  48,
  'Spacing/16':  64,
  'Spacing/20':  80,
};

// ── Grid System ───────────────────────────────────────────────
export const GRID_TOKENS: Record<string, number> = {
  'Grid/Columns':   4,
  'Grid/Gutter':    16,
  'Grid/Margin':    16,
};

// ── Corner Radius (Primitive) ─────────────────────────────────
export const RADIUS_PRIMITIVE: Record<string, number> = {
  'Radius/None':    0,
  'Radius/XSmall':  4,
  'Radius/Small':   8,
  'Radius/Medium':  12,
  'Radius/Large':   16,
  'Radius/XLarge':  24,
  'Radius/Full':    9999,
};

// ── Corner Radius (Semantic — aliases to primitive) ───────────
export const RADIUS_SEMANTIC: Record<string, string> = {
  'Radius/Button':  'Radius/Medium',   // 12px
  'Radius/Card':    'Radius/XLarge',   // 24px
  'Radius/Input':   'Radius/Small',    // 8px
  'Radius/Badge':   'Radius/Full',     // 9999px (pill)
  'Radius/Modal':   'Radius/XLarge',   // 24px
  'Radius/Avatar':  'Radius/Full',     // circle
};
