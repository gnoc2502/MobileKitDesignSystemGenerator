// ============================================================
// MobileKit — Input & Form Components Generator (v2)
// Full variable binding + showcase boards
// ============================================================
import { getOrCreatePage } from '../../utils/node-utils';
import {
  boundFill, bindRadius, bindPaddingEach, bindGap, applyTextStyle,
} from '../../utils/binder';
import { loadInterFont } from '../../utils/color-utils';
import { buildShowcase } from '../../utils/showcase';

const COL_X_START = 0;
const SET_WIDTH_RESERVED = 500;   // space between set and its showcase
const SHOWCASE_GAP = 120;

// ── Main ──────────────────────────────────────────────────────
export async function generateInputs(
  onProgress?: (msg: string) => void
): Promise<void> {
  onProgress?.('Loading fonts for inputs…');
  await loadInterFont('Regular');
  await loadInterFont('Medium');
  await loadInterFont('Semi Bold');

  const page = await getOrCreatePage('⚛️ Components');
  await figma.setCurrentPageAsync(page);

  let yCursor = 1200;  // start below Buttons section

  onProgress?.('Creating Text Input…');
  yCursor = await createTextInputSection(page, yCursor);

  onProgress?.('Creating Checkbox…');
  yCursor = await createCheckboxSection(page, yCursor);

  onProgress?.('Creating Radio…');
  yCursor = await createRadioSection(page, yCursor);

  onProgress?.('Creating Switch…');
  yCursor = await createSwitchSection(page, yCursor);

  onProgress?.('Creating Search Bar…');
  yCursor = await createSearchBarSection(page, yCursor);

  onProgress?.('✅ Inputs & Forms done!');
}

// ────────────────────────────────────────────────────────────
// Text Input
// ────────────────────────────────────────────────────────────
const INPUT_STATES = ['Default', 'Focused', 'Filled', 'Error', 'Disabled'] as const;
const INPUT_SIZES = ['Large', 'Medium'] as const;
type InputState = typeof INPUT_STATES[number];
type InputSize = typeof INPUT_SIZES[number];

async function createTextInputSection(page: PageNode, yStart: number): Promise<number> {
  const variants: ComponentNode[] = [];
  let gx = 0, gy = 0;
  const STEP_X = 380, STEP_Y = 110;

  for (const size of INPUT_SIZES) {
    for (const state of INPUT_STATES) {
      const comp = await createTextInput(size, state);
      comp.x = gx;
      comp.y = gy;
      variants.push(comp);
      gx += STEP_X;
    }
    gx = 0;
    gy += STEP_Y;
  }

  const set = figma.combineAsVariants(variants, page);
  set.name = 'Text Input';
  set.x = COL_X_START;
  set.y = yStart;

  const showcase = await buildShowcase({
    title: 'Text Input',
    subtitle: 'With label + helper text. Default / Focused / Filled / Error / Disabled states using Border/*, Text/*, Surface/* tokens.',
    rowLabels: [...INPUT_STATES],
    colLabels: [...INPUT_SIZES],
    cell: (row, col) => {
      const inst = set.defaultVariant.createInstance();
      try {
        inst.setProperties({ Size: col, State: row } as any);
      } catch {}
      return inst;
    },
    x: set.width + SHOWCASE_GAP,
    y: yStart,
  });
  page.appendChild(showcase);

  return yStart + Math.max(set.height, showcase.height) + 120;
}

async function createTextInput(size: InputSize, state: InputState): Promise<ComponentNode> {
  const isLarge = size === 'Large';
  const height = isLarge ? 48 : 40;

  const comp = figma.createComponent();
  comp.name = `Size=${size}, State=${state}`;
  comp.layoutMode = 'VERTICAL';
  comp.primaryAxisSizingMode = 'AUTO';
  comp.counterAxisSizingMode = 'FIXED';
  comp.resize(320, 10);
  bindGap(comp, 'Spacing/1', 6);
  comp.fills = [];

  // ── Label ──
  const label = figma.createText();
  label.name = 'Label';
  label.fontName = { family: 'Inter', style: 'Medium' };
  label.characters = 'Label';
  label.fills = [boundFill(state === 'Disabled' ? 'Text/Disabled' : 'Text/Secondary', '#525252')];
  await applyTextStyle(label, 'Label/Large');
  label.layoutAlign = 'STRETCH';
  comp.appendChild(label);

  // ── Input Field ──
  const field = figma.createFrame();
  field.name = 'Input Field';
  field.layoutMode = 'HORIZONTAL';
  field.primaryAxisSizingMode = 'FIXED';
  field.counterAxisSizingMode = 'FIXED';
  field.layoutAlign = 'STRETCH';
  field.resize(320, height);
  field.primaryAxisAlignItems = 'SPACE_BETWEEN';
  field.counterAxisAlignItems = 'CENTER';
  bindPaddingEach(field,
    { top: 'Spacing/3', right: 'Spacing/4', bottom: 'Spacing/3', left: 'Spacing/4' },
    { top: 12, right: 16, bottom: 12, left: 16 }
  );
  bindGap(field, 'Spacing/2', 8);
  bindRadius(field, 'Radius/Input', 8);

  // Styling by state
  switch (state) {
    case 'Default':
      field.fills = [boundFill('Surface/Elevated', '#FFFFFF')];
      field.strokes = [boundFill('Border/Default', '#D4D4D4')];
      field.strokeWeight = 1;
      break;
    case 'Focused':
      field.fills = [boundFill('Surface/Elevated', '#FFFFFF')];
      field.strokes = [boundFill('Border/Focused', '#3B82F6')];
      field.strokeWeight = 2;
      break;
    case 'Filled':
      field.fills = [boundFill('Surface/Elevated', '#FFFFFF')];
      field.strokes = [boundFill('Border/Default', '#D4D4D4')];
      field.strokeWeight = 1;
      break;
    case 'Error':
      field.fills = [boundFill('Error/Surface', '#FEF2F2')];
      field.strokes = [boundFill('Error/Default', '#DC2626')];
      field.strokeWeight = 2;
      break;
    case 'Disabled':
      field.fills = [boundFill('Surface/Card', '#F5F5F5')];
      field.strokes = [boundFill('Border/Default', '#E5E5E5')];
      field.strokeWeight = 1;
      break;
  }
  field.strokeAlign = 'INSIDE';

  // Value text
  const val = figma.createText();
  val.name = 'Value';
  val.fontName = { family: 'Inter', style: 'Regular' };
  val.layoutGrow = 1;
  await applyTextStyle(val, isLarge ? 'Body/Medium' : 'Body/Small');

  if (state === 'Default' || state === 'Focused') {
    val.characters = 'Placeholder';
    val.fills = [boundFill('Text/Tertiary', '#A3A3A3')];
  } else if (state === 'Filled') {
    val.characters = 'Input text';
    val.fills = [boundFill('Text/Primary', '#171717')];
  } else if (state === 'Error') {
    val.characters = 'Input text';
    val.fills = [boundFill('Error/Text', '#B91C1C')];
  } else {
    val.characters = 'Disabled';
    val.fills = [boundFill('Text/Disabled', '#D4D4D4')];
  }

  field.appendChild(val);
  comp.appendChild(field);

  // ── Helper ──
  const helper = figma.createText();
  helper.name = 'Helper Text';
  helper.fontName = { family: 'Inter', style: 'Regular' };
  helper.characters = state === 'Error' ? 'Error message here' : 'Helper text';
  await applyTextStyle(helper, 'Caption/Default');
  helper.fills = [boundFill(state === 'Error' ? 'Error/Text' : 'Text/Tertiary', '#737373')];
  helper.layoutAlign = 'STRETCH';
  comp.appendChild(helper);

  // Boolean properties: Show Label, Show Helper
  try {
    comp.addComponentProperty('Show Label', 'BOOLEAN', true);
    comp.addComponentProperty('Show Helper', 'BOOLEAN', true);
  } catch {}

  const props = Object.keys(comp.componentPropertyDefinitions);
  const labelProp = props.find(n => n.startsWith('Show Label'));
  const helperProp = props.find(n => n.startsWith('Show Helper'));
  if (labelProp) label.componentPropertyReferences = { visible: labelProp };
  if (helperProp) helper.componentPropertyReferences = { visible: helperProp };

  return comp;
}

// ────────────────────────────────────────────────────────────
// Checkbox
// ────────────────────────────────────────────────────────────
const CHECK_STATES = ['Unchecked', 'Checked', 'Indeterminate'] as const;
const STATUSES = ['Default', 'Disabled'] as const;
type CheckState = typeof CHECK_STATES[number];
type Status = typeof STATUSES[number];

async function createCheckboxSection(page: PageNode, yStart: number): Promise<number> {
  const variants: ComponentNode[] = [];
  let gx = 0, gy = 0;
  const STEP_X = 200, STEP_Y = 60;

  for (const check of CHECK_STATES) {
    for (const status of STATUSES) {
      const comp = await createCheckbox(check, status);
      comp.x = gx;
      comp.y = gy;
      variants.push(comp);
      gx += STEP_X;
    }
    gx = 0;
    gy += STEP_Y;
  }

  const set = figma.combineAsVariants(variants, page);
  set.name = 'Checkbox';
  set.x = COL_X_START;
  set.y = yStart;

  const showcase = await buildShowcase({
    title: 'Checkbox',
    subtitle: 'Three check states × two statuses. Uses Brand/Primary for checked state.',
    rowLabels: [...CHECK_STATES],
    colLabels: [...STATUSES],
    cell: (row, col) => {
      const inst = set.defaultVariant.createInstance();
      try {
        inst.setProperties({ State: row, Status: col } as any);
      } catch {}
      return inst;
    },
    x: set.width + SHOWCASE_GAP,
    y: yStart,
  });
  page.appendChild(showcase);

  return yStart + Math.max(set.height, showcase.height) + 120;
}

async function createCheckbox(check: CheckState, status: Status): Promise<ComponentNode> {
  const comp = figma.createComponent();
  comp.name = `State=${check}, Status=${status}`;
  comp.layoutMode = 'HORIZONTAL';
  comp.primaryAxisSizingMode = 'AUTO';
  comp.counterAxisSizingMode = 'AUTO';
  comp.counterAxisAlignItems = 'CENTER';
  bindGap(comp, 'Spacing/2', 8);
  comp.fills = [];

  const isDisabled = status === 'Disabled';
  const isChecked = check === 'Checked' || check === 'Indeterminate';

  // Box
  const box = figma.createFrame();
  box.name = 'Box';
  box.resize(20, 20);
  bindRadius(box, 'Radius/XSmall', 4);

  if (isChecked) {
    box.fills = [boundFill(isDisabled ? 'Text/Disabled' : 'Brand/Primary', isDisabled ? '#D4D4D4' : '#2563EB')];
    box.strokes = [];

    const mark = figma.createRectangle();
    mark.name = 'Mark';
    if (check === 'Checked') {
      mark.resize(10, 6);
      mark.x = 5;
      mark.y = 7;
    } else {
      mark.resize(10, 2);
      mark.x = 5;
      mark.y = 9;
    }
    mark.fills = [boundFill('Text/OnBrand', '#FFFFFF')];
    mark.cornerRadius = 1;
    box.appendChild(mark);
  } else {
    box.fills = [boundFill(isDisabled ? 'Surface/Card' : 'Surface/Elevated', isDisabled ? '#F5F5F5' : '#FFFFFF')];
    box.strokes = [boundFill(isDisabled ? 'Border/Default' : 'Border/Strong', isDisabled ? '#E5E5E5' : '#A3A3A3')];
    box.strokeWeight = 1.5;
    box.strokeAlign = 'INSIDE';
  }
  comp.appendChild(box);

  // Label
  const label = figma.createText();
  label.name = 'Label';
  label.fontName = { family: 'Inter', style: 'Regular' };
  label.characters = 'Checkbox label';
  await applyTextStyle(label, 'Body/Small');
  label.fills = [boundFill(isDisabled ? 'Text/Disabled' : 'Text/Primary', isDisabled ? '#A3A3A3' : '#171717')];
  comp.appendChild(label);

  return comp;
}

// ────────────────────────────────────────────────────────────
// Radio
// ────────────────────────────────────────────────────────────
const RADIO_STATES = ['Unselected', 'Selected'] as const;
type RadioState = typeof RADIO_STATES[number];

async function createRadioSection(page: PageNode, yStart: number): Promise<number> {
  const variants: ComponentNode[] = [];
  let gx = 0, gy = 0;
  for (const r of RADIO_STATES) {
    for (const s of STATUSES) {
      const comp = await createRadio(r, s);
      comp.x = gx; comp.y = gy;
      variants.push(comp);
      gx += 200;
    }
    gx = 0; gy += 60;
  }

  const set = figma.combineAsVariants(variants, page);
  set.name = 'Radio';
  set.x = COL_X_START;
  set.y = yStart;

  const showcase = await buildShowcase({
    title: 'Radio',
    subtitle: 'Single-select choice. Selected state uses Brand/Primary ring.',
    rowLabels: [...RADIO_STATES],
    colLabels: [...STATUSES],
    cell: (row, col) => {
      const inst = set.defaultVariant.createInstance();
      try { inst.setProperties({ State: row, Status: col } as any); } catch {}
      return inst;
    },
    x: set.width + SHOWCASE_GAP,
    y: yStart,
  });
  page.appendChild(showcase);

  return yStart + Math.max(set.height, showcase.height) + 120;
}

async function createRadio(state: RadioState, status: Status): Promise<ComponentNode> {
  const comp = figma.createComponent();
  comp.name = `State=${state}, Status=${status}`;
  comp.layoutMode = 'HORIZONTAL';
  comp.primaryAxisSizingMode = 'AUTO';
  comp.counterAxisSizingMode = 'AUTO';
  comp.counterAxisAlignItems = 'CENTER';
  bindGap(comp, 'Spacing/2', 8);
  comp.fills = [];

  const isDisabled = status === 'Disabled';
  const isSelected = state === 'Selected';

  // Outer ring — use a Frame + stroke for a proper ring look, then an
  // inner dot when selected.
  const outer = figma.createEllipse();
  outer.name = 'Ring';
  outer.resize(20, 20);
  outer.fills = [boundFill(isDisabled ? 'Surface/Card' : 'Surface/Elevated', isDisabled ? '#F5F5F5' : '#FFFFFF')];
  outer.strokes = [boundFill(
    isSelected
      ? (isDisabled ? 'Text/Disabled' : 'Brand/Primary')
      : (isDisabled ? 'Border/Default' : 'Border/Strong'),
    isSelected
      ? (isDisabled ? '#D4D4D4' : '#2563EB')
      : (isDisabled ? '#E5E5E5' : '#A3A3A3')
  )];
  outer.strokeWeight = isSelected ? 6 : 1.5;
  outer.strokeAlign = 'INSIDE';
  comp.appendChild(outer);

  const label = figma.createText();
  label.name = 'Label';
  label.fontName = { family: 'Inter', style: 'Regular' };
  label.characters = 'Radio label';
  await applyTextStyle(label, 'Body/Small');
  label.fills = [boundFill(isDisabled ? 'Text/Disabled' : 'Text/Primary', isDisabled ? '#A3A3A3' : '#171717')];
  comp.appendChild(label);

  return comp;
}

// ────────────────────────────────────────────────────────────
// Switch
// ────────────────────────────────────────────────────────────
const SWITCH_STATES = ['Off', 'On'] as const;
type SwitchState = typeof SWITCH_STATES[number];

async function createSwitchSection(page: PageNode, yStart: number): Promise<number> {
  const variants: ComponentNode[] = [];
  let gx = 0, gy = 0;
  for (const ss of SWITCH_STATES) {
    for (const st of STATUSES) {
      const comp = createSwitch(ss, st);
      comp.x = gx; comp.y = gy;
      variants.push(comp);
      gx += 120;
    }
    gx = 0; gy += 60;
  }

  const set = figma.combineAsVariants(variants, page);
  set.name = 'Switch';
  set.x = COL_X_START;
  set.y = yStart;

  const showcase = await buildShowcase({
    title: 'Switch',
    subtitle: 'Binary toggle. On state uses Brand/Primary track with white thumb.',
    rowLabels: [...SWITCH_STATES],
    colLabels: [...STATUSES],
    cell: (row, col) => {
      const inst = set.defaultVariant.createInstance();
      try { inst.setProperties({ State: row, Status: col } as any); } catch {}
      return inst;
    },
    x: set.width + SHOWCASE_GAP,
    y: yStart,
  });
  page.appendChild(showcase);

  return yStart + Math.max(set.height, showcase.height) + 120;
}

function createSwitch(state: SwitchState, status: Status): ComponentNode {
  const comp = figma.createComponent();
  comp.name = `State=${state}, Status=${status}`;
  comp.resize(52, 32);
  comp.fills = [];

  const isOn = state === 'On';
  const isDisabled = status === 'Disabled';

  // Track
  const track = figma.createRectangle();
  track.name = 'Track';
  track.resize(52, 32);
  track.cornerRadius = 16;
  track.fills = [boundFill(
    isOn
      ? (isDisabled ? 'Text/Disabled' : 'Brand/Primary')
      : (isDisabled ? 'Border/Default' : 'Border/Strong'),
    isOn
      ? (isDisabled ? '#D4D4D4' : '#2563EB')
      : (isDisabled ? '#E5E5E5' : '#A3A3A3')
  )];
  comp.appendChild(track);

  // Thumb
  const thumb = figma.createEllipse();
  thumb.name = 'Thumb';
  thumb.resize(24, 24);
  thumb.y = 4;
  thumb.x = isOn ? 24 : 4;
  thumb.fills = [boundFill('Surface/Elevated', '#FFFFFF')];
  thumb.effects = [{
    type: 'DROP_SHADOW',
    color: { r: 0, g: 0, b: 0, a: 0.15 },
    offset: { x: 0, y: 1 },
    radius: 3,
    spread: 0,
    visible: true,
    blendMode: 'NORMAL',
  }];
  comp.appendChild(thumb);

  return comp;
}

// ────────────────────────────────────────────────────────────
// Search Bar
// ────────────────────────────────────────────────────────────
const SEARCH_STATES = ['Default', 'Focused', 'Filled'] as const;
type SearchState = typeof SEARCH_STATES[number];

async function createSearchBarSection(page: PageNode, yStart: number): Promise<number> {
  const variants: ComponentNode[] = [];
  let gx = 0, gy = 0;
  for (const size of INPUT_SIZES) {
    for (const state of SEARCH_STATES) {
      const comp = await createSearchBar(size, state);
      comp.x = gx; comp.y = gy;
      variants.push(comp);
      gx += 380;
    }
    gx = 0; gy += 80;
  }

  const set = figma.combineAsVariants(variants, page);
  set.name = 'Search Bar';
  set.x = COL_X_START;
  set.y = yStart;

  const showcase = await buildShowcase({
    title: 'Search Bar',
    subtitle: 'Pill-shaped search field with icon. Uses Surface/Card background by default, Surface/Elevated when focused.',
    rowLabels: [...SEARCH_STATES],
    colLabels: [...INPUT_SIZES],
    cell: (row, col) => {
      const inst = set.defaultVariant.createInstance();
      try { inst.setProperties({ Size: col, State: row } as any); } catch {}
      return inst;
    },
    x: set.width + SHOWCASE_GAP,
    y: yStart,
  });
  page.appendChild(showcase);

  return yStart + Math.max(set.height, showcase.height) + 120;
}

async function createSearchBar(size: InputSize, state: SearchState): Promise<ComponentNode> {
  const isLarge = size === 'Large';
  const height = isLarge ? 48 : 40;

  const comp = figma.createComponent();
  comp.name = `Size=${size}, State=${state}`;
  comp.layoutMode = 'HORIZONTAL';
  comp.primaryAxisSizingMode = 'FIXED';
  comp.counterAxisSizingMode = 'FIXED';
  comp.resize(343, height);
  comp.counterAxisAlignItems = 'CENTER';
  bindPaddingEach(comp,
    { top: 'Spacing/3', right: 'Spacing/4', bottom: 'Spacing/3', left: 'Spacing/4' },
    { top: 12, right: 16, bottom: 12, left: 16 }
  );
  bindGap(comp, 'Spacing/2', 8);
  // Pill radius — use Full
  bindRadius(comp, 'Radius/Full', 9999);

  comp.fills = [boundFill(state === 'Focused' ? 'Surface/Elevated' : 'Surface/Card', state === 'Focused' ? '#FFFFFF' : '#F5F5F5')];
  if (state === 'Focused') {
    comp.strokes = [boundFill('Border/Focused', '#3B82F6')];
    comp.strokeWeight = 2;
    comp.strokeAlign = 'INSIDE';
  }

  // Search icon (circle + stroke tail approximation)
  const iconFrame = figma.createFrame();
  iconFrame.name = 'Search Icon';
  iconFrame.resize(20, 20);
  iconFrame.fills = [];
  const circle = figma.createEllipse();
  circle.resize(12, 12);
  circle.x = 2;
  circle.y = 2;
  circle.fills = [];
  circle.strokes = [boundFill('Icon/Secondary', '#737373')];
  circle.strokeWeight = 2;
  iconFrame.appendChild(circle);
  comp.appendChild(iconFrame);

  // Text
  const text = figma.createText();
  text.name = 'Text';
  text.fontName = { family: 'Inter', style: 'Regular' };
  text.layoutGrow = 1;
  await applyTextStyle(text, isLarge ? 'Body/Medium' : 'Body/Small');

  if (state === 'Filled') {
    text.characters = 'Search query';
    text.fills = [boundFill('Text/Primary', '#171717')];
  } else {
    text.characters = 'Search…';
    text.fills = [boundFill('Text/Tertiary', '#A3A3A3')];
  }
  comp.appendChild(text);

  return comp;
}
