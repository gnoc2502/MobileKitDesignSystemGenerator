// ============================================================
// MobileKit — Typography Token Definitions
// ============================================================

export interface TypographyToken {
  family: string;
  style: string;       // "Regular" | "Medium" | "Semi Bold" | "Bold"
  size: number;        // px
  lineHeight: number;  // px
  letterSpacing: number; // px (converted from em at build time)
}

export const TYPOGRAPHY_TOKENS: Record<string, TypographyToken> = {
  // Headings
  'Heading/H1': {
    family: 'Inter',
    style: 'Bold',
    size: 48,
    lineHeight: 56,
    letterSpacing: -0.96, // -0.02em * 48
  },
  'Heading/H2': {
    family: 'Inter',
    style: 'Bold',
    size: 36,
    lineHeight: 44,
    letterSpacing: -0.72, // -0.02em * 36
  },
  'Heading/H3': {
    family: 'Inter',
    style: 'Semi Bold',
    size: 30,
    lineHeight: 38,
    letterSpacing: -0.3, // -0.01em * 30
  },
  'Heading/H4': {
    family: 'Inter',
    style: 'Semi Bold',
    size: 24,
    lineHeight: 32,
    letterSpacing: -0.24,
  },
  'Heading/H5': {
    family: 'Inter',
    style: 'Medium',
    size: 20,
    lineHeight: 28,
    letterSpacing: 0,
  },
  'Heading/H6': {
    family: 'Inter',
    style: 'Medium',
    size: 16,
    lineHeight: 24,
    letterSpacing: 0,
  },

  // Body
  'Body/Large': {
    family: 'Inter',
    style: 'Regular',
    size: 18,
    lineHeight: 28,
    letterSpacing: 0,
  },
  'Body/Medium': {
    family: 'Inter',
    style: 'Regular',
    size: 16,
    lineHeight: 24,
    letterSpacing: 0,
  },
  'Body/Small': {
    family: 'Inter',
    style: 'Regular',
    size: 14,
    lineHeight: 20,
    letterSpacing: 0,
  },

  // Caption
  'Caption/Default': {
    family: 'Inter',
    style: 'Regular',
    size: 12,
    lineHeight: 16,
    letterSpacing: 0.12, // 0.01em * 12
  },

  // Button text
  'Button/Large': {
    family: 'Inter',
    style: 'Semi Bold',
    size: 16,
    lineHeight: 24,
    letterSpacing: 0.16,
  },
  'Button/Medium': {
    family: 'Inter',
    style: 'Semi Bold',
    size: 14,
    lineHeight: 20,
    letterSpacing: 0.14,
  },
  'Button/Small': {
    family: 'Inter',
    style: 'Medium',
    size: 12,
    lineHeight: 16,
    letterSpacing: 0.24,
  },

  // Label
  'Label/Large': {
    family: 'Inter',
    style: 'Medium',
    size: 14,
    lineHeight: 20,
    letterSpacing: 0,
  },
  'Label/Medium': {
    family: 'Inter',
    style: 'Medium',
    size: 12,
    lineHeight: 16,
    letterSpacing: 0,
  },
};
