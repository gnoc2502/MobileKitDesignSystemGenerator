// ============================================================
// MobileKit — Button Components Generator (v2)
// Full variable binding + boolean icon properties + showcase board
// ============================================================
import { getOrCreatePage } from '../../utils/node-utils';
import { boundFill, bindRadius, bindPaddingEach, bindGap, applyTextStyle } from '../../utils/binder';
import { loadInterFont } from '../../utils/color-utils';
import { buildShowcase } from '../../utils/showcase';

// ── Taxonomy ──────────────────────────────────────────────────
const HIERARCHIES = ['Primary', 'Secondary', 'Tertiary', 'Ghost'] as const;
const SIZES = ['Large', 'Medium', 'Small'] as const;
const STATES = ['Default', 'Hover', 'Pressed', 'Disabled'] as const;

type Hierarchy = typeof HIERARCHIES[number];
type Size = typeof SIZES[number];
type State = typeof STATES[number];

interface SizeConfig {
  height: number;
  padH: string;   // spacing token name
  padV: string;
  padHFall: number;
  padVFall: number;
  gap: string;
  gapFall: number;
  textStyle: string;
  iconSize: number;
}

const SIZE_MAP: Record<Size, SizeConfig> = {
  Large:  { height: 48, padH: 'Spacing/6', padV: 'Spacing/3', padHFall: 24, padVFall: 12, gap: 'Spacing/2', gapFall: 8, textStyle: 'Button/Large',  iconSize: 20 },
  Medium: { height: 40, padH: 'Spacing/5', padV: 'Spacing/2', padHFall: 20, padVFall: 10, gap: 'Spacing/1', gapFall: 6, textStyle: 'Button/Medium', iconSize: 18 },
  Small:  { height: 32, padH: 'Spacing/4', padV: 'Spacing/1', padHFall: 16, padVFall: 6,  gap: 'Spacing/1', gapFall: 4, textStyle: 'Button/Small',  iconSize: 16 },
};

interface StyleTokens {
  bg: string | null;         // semantic color name, or null for transparent
  text: string;
  border: string | null;
  // fallback hex
  bgHex: string;
  textHex: string;
  borderHex: string;
}

function getStyle(h: Hierarchy, s: State): StyleTokens {
  // Disabled maps to desaturated surface/text regardless of hierarchy
  if (s === 'Disabled') {
    return {
      bg: h === 'Ghost' || h === 'Tertiary' ? null : 'Surface/Card',
      text: 'Text/Disabled',
      border: h === 'Tertiary' ? 'Border/Default' : null,
      bgHex: '#F5F5F5', textHex: '#D4D4D4', borderHex: '#E5E5E5',
    };
  }

  switch (h) {
    case 'Primary':
      return {
        bg: s === 'Default' ? 'Brand/Primary'
          : s === 'Hover'   ? 'Brand/Primary Hover'
          :                   'Brand/Primary Pressed',
        text: 'Text/OnBrand',
        border: null,
        bgHex: '#2563EB', textHex: '#FFFFFF', borderHex: '#000000',
      };
    case 'Secondary':
      return {
        bg: s === 'Default' ? 'Success/Surface'   // light-blueish surface
          : s === 'Hover'   ? 'Success/Surface'
          :                   'Success/Surface',
        text: 'Brand/Primary',
        border: null,
        bgHex: '#DBEAFE', textHex: '#2563EB', borderHex: '#000000',
      };
    case 'Tertiary':
      return {
        bg: s === 'Default' ? null
          : s === 'Hover'   ? 'Surface/Card'
          :                   'Surface/Card',
        text: 'Text/Primary',
        border: 'Border/Default',
        bgHex: '#FFFFFF', textHex: '#171717', borderHex: '#E5E5E5',
      };
    case 'Ghost':
      return {
        bg: s === 'Default' ? null
          : s === 'Hover'   ? 'Surface/Card'
          :                   'Surface/Card',
        text: 'Text/Primary',
        border: null,
        bgHex: '#FFFFFF', textHex: '#171717', borderHex: '#000000',
      };
  }
  // Unreachable — all hierarchies handled above. Defensive default.
  return {
    bg: 'Brand/Primary', text: 'Text/OnBrand', border: null,
    bgHex: '#2563EB', textHex: '#FFFFFF', borderHex: '#000000',
  };
}

// ── Main generator ────────────────────────────────────────────
export async function generateButtons(
  onProgress?: (msg: string) => void
): Promise<void> {
  onProgress?.('Loading fonts for buttons…');
  await loadInterFont('Semi Bold');
  await loadInterFont('Medium');
  await loadInterFont('Regular');

  const page = await getOrCreatePage('⚛️ Components');
  await figma.setCurrentPageAsync(page);

  onProgress?.('Creating button variants…');
  const variants: ComponentNode[] = [];

  // Lay variants out in a grid so Figma's combineAsVariants produces a
  // readable ComponentSet (no overlap bug).
  let gx = 0;
  let gy = 0;
  const GRID_STEP_X = 220;
  const GRID_STEP_Y = 80;

  for (const h of HIERARCHIES) {
    for (const s of SIZES) {
      for (const st of STATES) {
        const comp = await createButton(h, s, st);
        comp.x = gx;
        comp.y = gy;
        variants.push(comp);
        gx += GRID_STEP_X;
      }
      gx = 0;
      gy += GRID_STEP_Y;
    }
  }

  onProgress?.('Combining as ComponentSet…');
  const set = figma.combineAsVariants(variants, page);
  set.name = 'Button';
  set.x = 0;
  set.y = 0;

  onProgress?.('Building showcase board…');
  // Create instance-based showcase to the right of the component set
  const showcase = await buildShowcase({
    title: 'Buttons',
    subtitle: 'Variants: 4 hierarchies × 3 sizes × 4 states. Uses Brand/*, Surface/*, Text/* semantic tokens with auto Light/Dark switching.',
    rowLabels: [...HIERARCHIES],
    colLabels: [...SIZES],
    cell: (row, col) => {
      // For each cell, show the Default state with a leading icon
      const inst = set.defaultVariant.createInstance();
      setVariantProps(inst, {
        Hierarchy: row,
        Size: col,
        State: 'Default',
      });
      // Toggle on lead icon if the property exists
      try {
        inst.setProperties({ 'Show Lead Icon': 'true' } as any);
      } catch {}
      return inst;
    },
    x: set.width + 120,
    y: 0,
  });
  page.appendChild(showcase);

  onProgress?.('✅ Buttons done!');
}

function setVariantProps(inst: InstanceNode, props: Record<string, string>): void {
  try {
    inst.setProperties(props as any);
  } catch (e) {
    console.warn('Failed to set variant props', props, e);
  }
}

// ── Variant construction ──────────────────────────────────────
async function createButton(h: Hierarchy, s: Size, st: State): Promise<ComponentNode> {
  const sz = SIZE_MAP[s];
  const style = getStyle(h, st);

  const comp = figma.createComponent();
  comp.name = `Hierarchy=${h}, Size=${s}, State=${st}`;
  comp.layoutMode = 'HORIZONTAL';
  comp.primaryAxisSizingMode = 'AUTO';
  comp.counterAxisSizingMode = 'AUTO';
  comp.primaryAxisAlignItems = 'CENTER';
  comp.counterAxisAlignItems = 'CENTER';

  // Padding (bound to spacing vars)
  bindPaddingEach(comp,
    { top: sz.padV, right: sz.padH, bottom: sz.padV, left: sz.padH },
    { top: sz.padVFall, right: sz.padHFall, bottom: sz.padVFall, left: sz.padHFall }
  );
  bindGap(comp, sz.gap, sz.gapFall);

  // Radius (bound to Radius/Button semantic)
  bindRadius(comp, 'Radius/Button', 12);

  // Background fill
  if (style.bg) {
    comp.fills = [boundFill(style.bg, style.bgHex)];
  } else {
    comp.fills = [];
  }

  // Border
  if (style.border) {
    comp.strokes = [boundFill(style.border, style.borderHex)];
    comp.strokeWeight = 1;
    comp.strokeAlign = 'INSIDE';
  }

  // ── Boolean child: Lead Icon ─────────────────────────
  const leadIcon = buildIcon('Lead Icon', sz.iconSize, style.text, style.textHex);
  comp.appendChild(leadIcon);

  // ── Label ────────────────────────────────────────────
  const label = figma.createText();
  label.name = 'Label';
  label.fontName = { family: 'Inter', style: 'Semi Bold' };
  label.characters = 'Button';
  label.fills = [boundFill(style.text, style.textHex)];
  label.fontSize = s === 'Large' ? 16 : s === 'Medium' ? 14 : 12;
  // Apply text style (will bind fontSize+lineHeight automatically via style)
  const styleApplied = await applyTextStyle(label, sz.textStyle);
  if (!styleApplied) {
    // Style not available → leave fontSize as-is
  }
  comp.appendChild(label);

  // ── Boolean child: Trail Icon ─────────────────────────
  const trailIcon = buildIcon('Trail Icon', sz.iconSize, style.text, style.textHex);
  comp.appendChild(trailIcon);

  // Start with both icons hidden by default (user toggles via bool prop)
  leadIcon.visible = false;
  trailIcon.visible = true;  // trailing arrow is common pattern

  // ── Component properties (boolean props for icons) ────
  // Only define props on the DEFAULT variant of a set (first one encountered).
  // Figma requires all variants in a set to share the exact same props. We
  // define them all here and Figma will merge them when combineAsVariants
  // runs, provided every variant calls addComponentProperty with the same
  // name+type+defaultValue.
  try {
    comp.addComponentProperty('Show Lead Icon', 'BOOLEAN', false);
    comp.addComponentProperty('Show Trail Icon', 'BOOLEAN', true);
  } catch (e) {
    // If the property already exists on this component (shouldn't happen
    // on a freshly created node), ignore.
  }

  // Wire visibility to the boolean properties
  const propNames = Object.keys(comp.componentPropertyDefinitions);
  const leadProp = propNames.find(n => n.startsWith('Show Lead Icon'));
  const trailProp = propNames.find(n => n.startsWith('Show Trail Icon'));
  if (leadProp)  leadIcon.componentPropertyReferences  = { visible: leadProp };
  if (trailProp) trailIcon.componentPropertyReferences = { visible: trailProp };

  return comp;
}

function buildIcon(name: string, size: number, colorSem: string, fallback: string): FrameNode {
  const frame = figma.createFrame();
  frame.name = name;
  frame.resize(size, size);
  frame.fills = [];
  frame.clipsContent = false;

  // Simple geometric placeholder icon
  const circle = figma.createEllipse();
  circle.resize(size * 0.7, size * 0.7);
  circle.x = size * 0.15;
  circle.y = size * 0.15;
  circle.fills = [boundFill(colorSem, fallback)];
  frame.appendChild(circle);

  return frame;
}
