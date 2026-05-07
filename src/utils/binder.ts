// ============================================================
// MobileKit — Variable Binder
// ============================================================
// Helpers to bind node properties to Variables. These wrap Figma's
// setBoundVariable API with forgiving fallbacks (if a variable isn't
// found, we set the raw value so the component still renders).
// ============================================================

import {
  getSemanticColor,
  getSpacing,
  getRadiusSem,
  getRadiusPrim,
  getTypoSize,
  getTypoLine,
} from './registry';
import { hexToFigmaRGB } from './color-utils';

// ── Colors ────────────────────────────────────────────────────

/**
 * Build a SolidPaint whose colour is bound to a semantic colour variable.
 * Returns a plain paint (raw hex) if the variable isn't in the registry.
 *
 * IMPORTANT: Figma's setBoundVariableForPaint validates that the base paint
 * has finite number channels. Passing NaN (e.g. from a malformed fallback hex)
 * crashes the plugin with "paintCopy failed validation: Expected number,
 * received nan at .color.r". We defensively re-sanitise the color here.
 */
export function boundFill(semanticName: string, fallbackHex: string = '#FF00FF'): SolidPaint {
  const rgb = hexToFigmaRGB(fallbackHex);
  // Triple-check: if hexToFigmaRGB's internal fallback somehow still produced
  // non-finite numbers (shouldn't happen but defense-in-depth), force black.
  const safe = {
    r: Number.isFinite(rgb.r) ? rgb.r : 0,
    g: Number.isFinite(rgb.g) ? rgb.g : 0,
    b: Number.isFinite(rgb.b) ? rgb.b : 0,
  };
  const base: SolidPaint = { type: 'SOLID', color: safe };

  const v = getSemanticColor(semanticName);
  if (!v) return base;

  try {
    return figma.variables.setBoundVariableForPaint(base, 'color', v) as SolidPaint;
  } catch (e) {
    console.warn(`[MobileKit] setBoundVariableForPaint failed for "${semanticName}":`, e);
    return base;
  }
}

export function boundFillArray(semanticName: string, fallbackHex: string = '#FF00FF'): Paint[] {
  return [boundFill(semanticName, fallbackHex)];
}

// ── Radius ────────────────────────────────────────────────────

type RadiusNode = FrameNode | ComponentNode | RectangleNode | InstanceNode;

/**
 * Bind cornerRadius to a semantic radius variable (e.g. "Radius/Button").
 * Falls back to a primitive radius, then to a numeric default.
 */
export function bindRadius(
  node: RadiusNode,
  semanticName: string,
  fallbackPx: number = 8
): void {
  const v = getRadiusSem(semanticName) ?? getRadiusPrim(semanticName);
  if (v) {
    node.setBoundVariable('topLeftRadius', v);
    node.setBoundVariable('topRightRadius', v);
    node.setBoundVariable('bottomLeftRadius', v);
    node.setBoundVariable('bottomRightRadius', v);
  } else {
    node.cornerRadius = fallbackPx;
  }
}

// ── Spacing (padding + gap) ───────────────────────────────────

type SpacedNode = FrameNode | ComponentNode | InstanceNode;

/**
 * Bind all four paddings to a single spacing variable. If you need
 * asymmetric padding, call bindPaddingEach instead.
 */
export function bindPaddingAll(node: SpacedNode, spacingName: string, fallbackPx: number): void {
  const v = getSpacing(spacingName);
  if (v) {
    node.setBoundVariable('paddingTop', v);
    node.setBoundVariable('paddingRight', v);
    node.setBoundVariable('paddingBottom', v);
    node.setBoundVariable('paddingLeft', v);
  } else {
    node.paddingTop = fallbackPx;
    node.paddingRight = fallbackPx;
    node.paddingBottom = fallbackPx;
    node.paddingLeft = fallbackPx;
  }
}

export function bindPaddingEach(
  node: SpacedNode,
  pads: { top: string; right: string; bottom: string; left: string },
  fallback: { top: number; right: number; bottom: number; left: number }
): void {
  const bind = (
    prop: 'paddingTop' | 'paddingRight' | 'paddingBottom' | 'paddingLeft',
    name: string,
    fallPx: number
  ) => {
    const v = getSpacing(name);
    if (v) {
      node.setBoundVariable(prop, v);
    } else {
      (node as any)[prop] = fallPx;
    }
  };
  bind('paddingTop',    pads.top,    fallback.top);
  bind('paddingRight',  pads.right,  fallback.right);
  bind('paddingBottom', pads.bottom, fallback.bottom);
  bind('paddingLeft',   pads.left,   fallback.left);
}

export function bindGap(node: SpacedNode, spacingName: string, fallbackPx: number): void {
  const v = getSpacing(spacingName);
  if (v) {
    node.setBoundVariable('itemSpacing', v);
  } else {
    node.itemSpacing = fallbackPx;
  }
}

// ── Typography (for non-style text nodes only) ────────────────

/**
 * Bind fontSize + lineHeight on a raw text node to Typography variables.
 * NOTE: prefer using Text Styles (which are themselves bound to variables)
 * for most cases; this is for ad-hoc text where a style isn't appropriate.
 */
export function bindTypography(text: TextNode, tokenName: string): void {
  const sizeVar = getTypoSize(`${tokenName}/Size`);
  const lineVar = getTypoLine(`${tokenName}/LineHeight`);
  if (sizeVar) text.setBoundVariable('fontSize', sizeVar);
  if (lineVar) text.setBoundVariable('lineHeight', lineVar);
}

// ── Apply Text Style by name (resolved from local styles) ─────
// Figma's applyTextStyle requires a TextStyle object, not a string, so we
// look it up.
let textStyleCache: Record<string, TextStyle> | null = null;
async function ensureTextStyleCache(): Promise<Record<string, TextStyle>> {
  if (textStyleCache) return textStyleCache;
  const styles = await figma.getLocalTextStylesAsync();
  const map: Record<string, TextStyle> = {};
  for (const s of styles) map[s.name] = s;
  textStyleCache = map;
  return map;
}

export async function applyTextStyle(text: TextNode, styleName: string): Promise<boolean> {
  const cache = await ensureTextStyleCache();
  const style = cache[styleName];
  if (!style) return false;
  await text.setTextStyleIdAsync(style.id);
  return true;
}

/** Reset cache — call after a fresh Typography generation. */
export function invalidateTextStyleCache(): void {
  textStyleCache = null;
}
