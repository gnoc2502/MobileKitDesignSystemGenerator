// ============================================================
// MobileKit — Color Token Definitions
// ============================================================

export interface ColorScale {
  [shade: string]: string; // hex
}

export interface PrimitiveColors {
  [hue: string]: ColorScale;
}

export interface SemanticToken {
  lightAlias: string;   // e.g. "Blue/600"
  darkAlias: string;    // e.g. "Blue/400"
}

export interface SemanticColors {
  [path: string]: SemanticToken;
}

// ── Primitive Palette ─────────────────────────────────────────
export const PRIMITIVE_COLORS: PrimitiveColors = {
  Gray: {
    '50':  '#FAFAFA',
    '100': '#F5F5F5',
    '200': '#E5E5E5',
    '300': '#D4D4D4',
    '400': '#A3A3A3',
    '500': '#737373',
    '600': '#525252',
    '700': '#404040',
    '800': '#262626',
    '900': '#171717',
  },
  Blue: {
    '50':  '#EFF6FF',
    '100': '#DBEAFE',
    '200': '#BFDBFE',
    '300': '#93C5FD',
    '400': '#60A5FA',
    '500': '#3B82F6',
    '600': '#2563EB',
    '700': '#1D4ED8',
    '800': '#1E40AF',
    '900': '#1E3A8A',
  },
  Green: {
    '50':  '#F0FDF4',
    '100': '#DCFCE7',
    '200': '#BBF7D0',
    '300': '#86EFAC',
    '400': '#4ADE80',
    '500': '#22C55E',
    '600': '#16A34A',
    '700': '#15803D',
    '800': '#166534',
    '900': '#14532D',
  },
  Red: {
    '50':  '#FEF2F2',
    '100': '#FEE2E2',
    '200': '#FECACA',
    '300': '#FCA5A5',
    '400': '#F87171',
    '500': '#EF4444',
    '600': '#DC2626',
    '700': '#B91C1C',
    '800': '#991B1B',
    '900': '#7F1D1D',
  },
  Orange: {
    '50':  '#FFF7ED',
    '100': '#FFEDD5',
    '200': '#FED7AA',
    '300': '#FDBA74',
    '400': '#FB923C',
    '500': '#F97316',
    '600': '#EA580C',
    '700': '#C2410C',
    '800': '#9A3412',
    '900': '#7C2D12',
  },
  Purple: {
    '50':  '#FAF5FF',
    '100': '#F3E8FF',
    '200': '#E9D5FF',
    '300': '#D8B4FE',
    '400': '#C084FC',
    '500': '#A855F7',
    '600': '#9333EA',
    '700': '#7E22CE',
    '800': '#6B21A8',
    '900': '#581C87',
  },
  White: {
    '0': '#FFFFFF',
  },
  Black: {
    '0': '#000000',
  },
};

// ── Semantic Tokens (Light alias / Dark alias) ────────────────
// Format: "Hue/Shade" referencing PRIMITIVE_COLORS keys
export const SEMANTIC_COLORS: SemanticColors = {
  // Brand
  'Brand/Primary':        { lightAlias: 'Blue/600',   darkAlias: 'Blue/400' },
  'Brand/Secondary':      { lightAlias: 'Purple/600', darkAlias: 'Purple/400' },
  'Brand/Primary Hover':  { lightAlias: 'Blue/700',   darkAlias: 'Blue/300' },
  'Brand/Primary Pressed':{ lightAlias: 'Blue/800',   darkAlias: 'Blue/200' },

  // Surface
  'Surface/Background':   { lightAlias: 'White/0',    darkAlias: 'Gray/900' },
  'Surface/Card':         { lightAlias: 'Gray/50',    darkAlias: 'Gray/800' },
  'Surface/Elevated':     { lightAlias: 'White/0',    darkAlias: 'Gray/700' },
  'Surface/Overlay':      { lightAlias: 'Black/0',    darkAlias: 'Black/0' },

  // Text
  'Text/Primary':         { lightAlias: 'Gray/900',   darkAlias: 'Gray/50' },
  'Text/Secondary':       { lightAlias: 'Gray/600',   darkAlias: 'Gray/400' },
  'Text/Tertiary':        { lightAlias: 'Gray/400',   darkAlias: 'Gray/600' },
  'Text/Disabled':        { lightAlias: 'Gray/300',   darkAlias: 'Gray/700' },
  'Text/OnBrand':         { lightAlias: 'White/0',    darkAlias: 'White/0' },

  // Status — Success
  'Success/Default':      { lightAlias: 'Green/600',  darkAlias: 'Green/400' },
  'Success/Surface':      { lightAlias: 'Green/50',   darkAlias: 'Green/900' },
  'Success/Text':         { lightAlias: 'Green/700',  darkAlias: 'Green/300' },

  // Status — Error
  'Error/Default':        { lightAlias: 'Red/600',    darkAlias: 'Red/400' },
  'Error/Surface':        { lightAlias: 'Red/50',     darkAlias: 'Red/900' },
  'Error/Text':           { lightAlias: 'Red/700',    darkAlias: 'Red/300' },

  // Status — Warning
  'Warning/Default':      { lightAlias: 'Orange/500', darkAlias: 'Orange/400' },
  'Warning/Surface':      { lightAlias: 'Orange/50',  darkAlias: 'Orange/900' },
  'Warning/Text':         { lightAlias: 'Orange/700', darkAlias: 'Orange/300' },

  // Border
  'Border/Default':       { lightAlias: 'Gray/200',   darkAlias: 'Gray/700' },
  'Border/Strong':        { lightAlias: 'Gray/400',   darkAlias: 'Gray/500' },
  'Border/Focused':       { lightAlias: 'Blue/500',   darkAlias: 'Blue/400' },

  // Icon
  'Icon/Primary':         { lightAlias: 'Gray/900',   darkAlias: 'Gray/50' },
  'Icon/Secondary':       { lightAlias: 'Gray/500',   darkAlias: 'Gray/400' },
  'Icon/OnBrand':         { lightAlias: 'White/0',    darkAlias: 'White/0' },
  'Icon/Disabled':        { lightAlias: 'Gray/300',   darkAlias: 'Gray/700' },
};
