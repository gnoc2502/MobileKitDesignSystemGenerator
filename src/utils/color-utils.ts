// ============================================================
// MobileKit — Color Utility Functions
// ============================================================

/**
 * Convert hex string (#RRGGBB or #RGB) to Figma RGB {r,g,b}.
 * Figma uses 0-1 range for each channel.
 * Returns black {0,0,0} for any invalid input — NEVER returns NaN values.
 * This is important because Figma's setBoundVariableForPaint validates that
 * color channels are finite numbers, and NaN will crash the plugin.
 */
export function hexToFigmaRGB(hex: string): RGB {
  const fallback = { r: 0, g: 0, b: 0 };
  if (typeof hex !== 'string') return fallback;

  let h = hex.trim().replace(/^#/, '');
  if (h.length === 3) {
    h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
  }
  // Allow 8-char hex (RGBA) by dropping the alpha
  if (h.length === 8) h = h.substring(0, 6);
  if (h.length !== 6 || !/^[0-9A-Fa-f]{6}$/.test(h)) {
    console.warn(`[MobileKit] Invalid hex "${hex}", using black fallback`);
    return fallback;
  }

  const r = parseInt(h.substring(0, 2), 16) / 255;
  const g = parseInt(h.substring(2, 4), 16) / 255;
  const b = parseInt(h.substring(4, 6), 16) / 255;
  // Belt-and-braces — ensure no NaN ever escapes
  if (!Number.isFinite(r) || !Number.isFinite(g) || !Number.isFinite(b)) {
    return fallback;
  }
  return { r, g, b };
}

/**
 * Convert hex to Figma RGBA (with alpha)
 */
export function hexToFigmaRGBA(hex: string, alpha: number = 1): RGBA {
  const rgb = hexToFigmaRGB(hex);
  return { ...rgb, a: alpha };
}

/**
 * Create a solid paint fill from a hex color
 */
export function solidPaint(hex: string, opacity: number = 1): SolidPaint {
  return {
    type: 'SOLID',
    color: hexToFigmaRGB(hex),
    opacity,
  };
}

/**
 * Clone a solid paint and change its color
 */
export function paintFromRGB(rgb: RGB, opacity: number = 1): SolidPaint {
  return {
    type: 'SOLID',
    color: rgb,
    opacity,
  };
}

// ── Font Name Resolution ──────────────────────────────────────
// Cache the resolved style names to avoid re-probing
const resolvedStyles: Record<string, string> = {};

/**
 * Resolve the actual Figma font style name.
 * Different Inter installations use different naming:
 *   "Semi Bold" vs "SemiBold", "Extra Bold" vs "ExtraBold"
 */
export async function resolveInterStyle(desiredStyle: string): Promise<string> {
  if (resolvedStyles[desiredStyle]) return resolvedStyles[desiredStyle];

  // Try the desired style as-is first
  const candidates = getCandidates(desiredStyle);

  for (const style of candidates) {
    try {
      await figma.loadFontAsync({ family: 'Inter', style });
      resolvedStyles[desiredStyle] = style;
      return style;
    } catch (_) {
      // Try next candidate
    }
  }

  // Fallback to Regular
  console.warn(`Could not resolve Inter style "${desiredStyle}", falling back to Regular`);
  await figma.loadFontAsync({ family: 'Inter', style: 'Regular' });
  resolvedStyles[desiredStyle] = 'Regular';
  return 'Regular';
}

function getCandidates(style: string): string[] {
  switch (style) {
    case 'Semi Bold':
      return ['Semi Bold', 'SemiBold', 'Semibold'];
    case 'SemiBold':
      return ['SemiBold', 'Semi Bold', 'Semibold'];
    case 'Extra Bold':
      return ['Extra Bold', 'ExtraBold', 'Extrabold'];
    case 'ExtraBold':
      return ['ExtraBold', 'Extra Bold', 'Extrabold'];
    default:
      return [style];
  }
}

/**
 * Load Inter font with automatic style name resolution.
 * Always use this instead of direct figma.loadFontAsync for Inter.
 */
export async function loadInterFont(style: string): Promise<FontName> {
  const resolved = await resolveInterStyle(style);
  return { family: 'Inter', style: resolved };
}
