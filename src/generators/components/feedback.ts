// ============================================================
// MobileKit — Feedback Components Generator (v2)
// ============================================================
import { getOrCreatePage } from '../../utils/node-utils';
import {
  boundFill, bindRadius, bindPaddingEach, bindGap, bindPaddingAll, applyTextStyle,
} from '../../utils/binder';
import { loadInterFont } from '../../utils/color-utils';
import { buildShowcase } from '../../utils/showcase';

const SHOWCASE_GAP = 120;

export async function generateFeedback(
  onProgress?: (msg: string) => void
): Promise<void> {
  onProgress?.('Loading fonts for feedback…');
  await loadInterFont('Regular');
  await loadInterFont('Medium');
  await loadInterFont('Semi Bold');

  const page = await getOrCreatePage('⚛️ Components');
  await figma.setCurrentPageAsync(page);

  let yCursor = 5600;  // well below Navigation section

  onProgress?.('Creating Toast…');
  yCursor = await createToastSection(page, yCursor);

  onProgress?.('Creating Modal…');
  yCursor = await createModalSection(page, yCursor);

  onProgress?.('Creating Progress Bar…');
  yCursor = await createProgressBarSection(page, yCursor);

  onProgress?.('Creating Loader…');
  yCursor = await createLoaderSection(page, yCursor);

  onProgress?.('✅ Feedback done!');
}

// ────────────────────────────────────────────────────────────
// Toast Messages
// ────────────────────────────────────────────────────────────
const TOAST_TYPES = ['Success', 'Error', 'Warning', 'Info'] as const;
type ToastType = typeof TOAST_TYPES[number];

// Map each toast type to semantic tokens (falls back to hex if token absent)
const TOAST_TOKENS: Record<ToastType, {
  bg: string; bgHex: string;
  icon: string; iconHex: string;
  text: string; textHex: string;
}> = {
  Success: { bg: 'Success/Surface', bgHex: '#F0FDF4', icon: 'Success/Default', iconHex: '#16A34A', text: 'Success/Text', textHex: '#15803D' },
  Error:   { bg: 'Error/Surface',   bgHex: '#FEF2F2', icon: 'Error/Default',   iconHex: '#DC2626', text: 'Error/Text',   textHex: '#B91C1C' },
  Warning: { bg: 'Warning/Surface', bgHex: '#FFF7ED', icon: 'Warning/Default', iconHex: '#F97316', text: 'Warning/Text', textHex: '#C2410C' },
  Info:    { bg: 'Brand/Primary',   bgHex: '#EFF6FF', icon: 'Brand/Primary',   iconHex: '#2563EB', text: 'Brand/Primary', textHex: '#1D4ED8' },
};

async function createToastSection(page: PageNode, yStart: number): Promise<number> {
  const variants: ComponentNode[] = [];
  let gx = 0, gy = 0;
  for (const type of TOAST_TYPES) {
    for (const hasAction of [true, false]) {
      const comp = await createToast(type, hasAction);
      comp.x = gx; comp.y = gy;
      variants.push(comp);
      gx += 400;
    }
    gx = 0; gy += 80;
  }
  const set = figma.combineAsVariants(variants, page);
  set.name = 'Toast';
  set.x = 0;
  set.y = yStart;

  const showcase = await buildShowcase({
    title: 'Toast',
    subtitle: 'Inline status messages. Uses Success / Error / Warning semantic color families with light surface background.',
    rowLabels: [...TOAST_TYPES],
    colLabels: ['With Dismiss', 'No Dismiss'],
    cell: (row, col) => {
      const inst = set.defaultVariant.createInstance();
      const hasAction = col === 'With Dismiss';
      try { inst.setProperties({ Type: row, Action: String(hasAction) } as any); } catch {}
      return inst;
    },
    x: set.width + SHOWCASE_GAP,
    y: yStart,
  });
  page.appendChild(showcase);

  return yStart + Math.max(set.height, showcase.height) + 120;
}

async function createToast(type: ToastType, hasAction: boolean): Promise<ComponentNode> {
  const tk = TOAST_TOKENS[type];
  const comp = figma.createComponent();
  comp.name = `Type=${type}, Action=${hasAction}`;
  comp.layoutMode = 'HORIZONTAL';
  comp.primaryAxisSizingMode = 'FIXED';
  comp.counterAxisSizingMode = 'AUTO';
  comp.resize(343, 10);
  comp.counterAxisAlignItems = 'CENTER';
  bindPaddingEach(comp,
    { top: 'Spacing/3', right: 'Spacing/4', bottom: 'Spacing/3', left: 'Spacing/4' },
    { top: 12, right: 16, bottom: 12, left: 16 }
  );
  bindGap(comp, 'Spacing/3', 12);
  bindRadius(comp, 'Radius/Medium', 12);
  comp.fills = [boundFill(tk.bg, tk.bgHex)];
  comp.strokes = [boundFill(tk.icon, tk.iconHex)];
  comp.strokeWeight = 1;
  comp.strokeAlign = 'INSIDE';
  comp.effects = [{
    type: 'DROP_SHADOW',
    color: { r: 0, g: 0, b: 0, a: 0.08 },
    offset: { x: 0, y: 4 },
    radius: 12, spread: 0, visible: true, blendMode: 'NORMAL',
  }];

  // Icon
  const icon = figma.createEllipse();
  icon.name = 'Icon';
  icon.resize(20, 20);
  icon.fills = [boundFill(tk.icon, tk.iconHex)];
  comp.appendChild(icon);

  // Message
  const msg = figma.createText();
  msg.name = 'Message';
  msg.fontName = { family: 'Inter', style: 'Medium' };
  msg.characters = `${type} message here`;
  await applyTextStyle(msg, 'Body/Small');
  msg.fills = [boundFill(tk.text, tk.textHex)];
  msg.layoutGrow = 1;
  comp.appendChild(msg);

  // Dismiss
  if (hasAction) {
    const dismiss = figma.createFrame();
    dismiss.name = 'Dismiss';
    dismiss.resize(20, 20);
    dismiss.fills = [];
    const x1 = figma.createRectangle();
    x1.resize(14, 2);
    x1.x = 3; x1.y = 9;
    x1.rotation = 45;
    x1.fills = [boundFill(tk.icon, tk.iconHex)];
    x1.cornerRadius = 1;
    dismiss.appendChild(x1);
    comp.appendChild(dismiss);
  }
  return comp;
}

// ────────────────────────────────────────────────────────────
// Modal
// ────────────────────────────────────────────────────────────
const MODAL_TYPES = ['Alert', 'Confirmation', 'Custom'] as const;
type ModalType = typeof MODAL_TYPES[number];

async function createModalSection(page: PageNode, yStart: number): Promise<number> {
  const variants: ComponentNode[] = [];
  let gx = 0;
  for (const type of MODAL_TYPES) {
    const comp = await createModal(type);
    comp.x = gx; comp.y = 0;
    variants.push(comp);
    gx += 400;
  }
  const set = figma.combineAsVariants(variants, page);
  set.name = 'Modal';
  set.x = 0;
  set.y = yStart;

  const showcase = await buildShowcase({
    title: 'Modal',
    subtitle: 'Centered dialog with title, body, and actions. Uses Surface/Elevated card + Brand/Primary for primary action.',
    rowLabels: ['Dialog'],
    colLabels: [...MODAL_TYPES],
    cell: (row, col) => {
      const inst = set.defaultVariant.createInstance();
      try { inst.setProperties({ Type: col } as any); } catch {}
      return inst;
    },
    x: set.width + SHOWCASE_GAP,
    y: yStart,
  });
  page.appendChild(showcase);

  return yStart + Math.max(set.height, showcase.height) + 120;
}

async function createModal(type: ModalType): Promise<ComponentNode> {
  const comp = figma.createComponent();
  comp.name = `Type=${type}`;
  comp.layoutMode = 'VERTICAL';
  comp.primaryAxisSizingMode = 'AUTO';
  comp.counterAxisSizingMode = 'FIXED';
  comp.resize(320, 10);
  bindPaddingAll(comp, 'Spacing/6', 24);
  bindGap(comp, 'Spacing/4', 16);
  bindRadius(comp, 'Radius/Modal', 24);
  comp.fills = [boundFill('Surface/Elevated', '#FFFFFF')];
  comp.effects = [{
    type: 'DROP_SHADOW',
    color: { r: 0, g: 0, b: 0, a: 0.16 },
    offset: { x: 0, y: 8 },
    radius: 24, spread: 0, visible: true, blendMode: 'NORMAL',
  }];

  // Icon (for Alert)
  if (type === 'Alert') {
    const iconBg = figma.createEllipse();
    iconBg.name = 'Icon Background';
    iconBg.resize(48, 48);
    iconBg.fills = [boundFill('Warning/Surface', '#FFEDD5')];
    comp.appendChild(iconBg);
  }

  // Title
  const title = figma.createText();
  title.name = 'Title';
  title.fontName = { family: 'Inter', style: 'Semi Bold' };
  title.characters = type === 'Alert' ? 'Alert Title' : (type === 'Confirmation' ? 'Are you sure?' : 'Modal Title');
  await applyTextStyle(title, 'Heading/H5');
  title.fills = [boundFill('Text/Primary', '#171717')];
  title.layoutAlign = 'STRETCH';
  title.textAlignHorizontal = type === 'Alert' ? 'CENTER' : 'LEFT';
  comp.appendChild(title);

  // Body
  const body = figma.createText();
  body.name = 'Body';
  body.fontName = { family: 'Inter', style: 'Regular' };
  body.characters = 'This is a description text for the modal dialog. It provides context.';
  await applyTextStyle(body, 'Body/Small');
  body.fills = [boundFill('Text/Secondary', '#525252')];
  body.layoutAlign = 'STRETCH';
  body.textAlignHorizontal = type === 'Alert' ? 'CENTER' : 'LEFT';
  comp.appendChild(body);

  // Actions
  const actions = figma.createFrame();
  actions.name = 'Actions';
  actions.layoutMode = type === 'Confirmation' ? 'HORIZONTAL' : 'VERTICAL';
  actions.primaryAxisSizingMode = 'AUTO';
  actions.counterAxisSizingMode = 'AUTO';
  actions.layoutAlign = 'STRETCH';
  bindGap(actions, 'Spacing/3', 12);
  actions.fills = [];

  // Primary button
  const primary = figma.createFrame();
  primary.name = 'Primary Action';
  primary.layoutMode = 'HORIZONTAL';
  primary.primaryAxisSizingMode = type === 'Confirmation' ? 'AUTO' : 'FIXED';
  primary.counterAxisSizingMode = 'AUTO';
  if (type === 'Confirmation') primary.layoutGrow = 1;
  primary.layoutAlign = 'STRETCH';
  bindPaddingEach(primary,
    { top: 'Spacing/3', right: 'Spacing/5', bottom: 'Spacing/3', left: 'Spacing/5' },
    { top: 12, right: 20, bottom: 12, left: 20 }
  );
  primary.primaryAxisAlignItems = 'CENTER';
  primary.counterAxisAlignItems = 'CENTER';
  bindRadius(primary, 'Radius/Button', 12);
  primary.fills = [boundFill('Brand/Primary', '#2563EB')];

  const pText = figma.createText();
  pText.fontName = { family: 'Inter', style: 'Semi Bold' };
  pText.characters = type === 'Alert' ? 'OK' : 'Confirm';
  await applyTextStyle(pText, 'Button/Medium');
  pText.fills = [boundFill('Text/OnBrand', '#FFFFFF')];
  primary.appendChild(pText);
  actions.appendChild(primary);

  // Secondary button (for Confirmation & Custom)
  if (type !== 'Alert') {
    const secondary = figma.createFrame();
    secondary.name = 'Secondary Action';
    secondary.layoutMode = 'HORIZONTAL';
    secondary.primaryAxisSizingMode = type === 'Confirmation' ? 'AUTO' : 'FIXED';
    secondary.counterAxisSizingMode = 'AUTO';
    if (type === 'Confirmation') secondary.layoutGrow = 1;
    secondary.layoutAlign = 'STRETCH';
    bindPaddingEach(secondary,
      { top: 'Spacing/3', right: 'Spacing/5', bottom: 'Spacing/3', left: 'Spacing/5' },
      { top: 12, right: 20, bottom: 12, left: 20 }
    );
    secondary.primaryAxisAlignItems = 'CENTER';
    secondary.counterAxisAlignItems = 'CENTER';
    bindRadius(secondary, 'Radius/Button', 12);
    secondary.fills = [boundFill('Surface/Card', '#F5F5F5')];

    const sText = figma.createText();
    sText.fontName = { family: 'Inter', style: 'Semi Bold' };
    sText.characters = 'Cancel';
    await applyTextStyle(sText, 'Button/Medium');
    sText.fills = [boundFill('Text/Secondary', '#525252')];
    secondary.appendChild(sText);
    actions.appendChild(secondary);
  }

  comp.appendChild(actions);
  return comp;
}

// ────────────────────────────────────────────────────────────
// Progress Bar
// ────────────────────────────────────────────────────────────
const PROGRESS_TYPES = ['Linear', 'Circular'] as const;
const PROGRESS_PERCENTS = [0, 25, 50, 75, 100] as const;

async function createProgressBarSection(page: PageNode, yStart: number): Promise<number> {
  const variants: ComponentNode[] = [];
  let gx = 0, gy = 0;
  for (const type of PROGRESS_TYPES) {
    for (const pct of PROGRESS_PERCENTS) {
      const comp = createProgressBar(type, pct);
      comp.x = gx; comp.y = gy;
      variants.push(comp);
      gx += (type === 'Linear' ? 320 : 100);
    }
    gx = 0; gy += (type === 'Linear' ? 80 : 100);
  }
  const set = figma.combineAsVariants(variants, page);
  set.name = 'Progress Bar';
  set.x = 0;
  set.y = yStart;

  const showcase = await buildShowcase({
    title: 'Progress Bar',
    subtitle: 'Linear and circular variants at 0 / 25 / 50 / 75 / 100%. Fill uses Brand/Primary, track uses Border/Default.',
    rowLabels: [...PROGRESS_TYPES],
    colLabels: ['0%', '25%', '50%', '75%', '100%'],
    cell: (row, col) => {
      const pct = parseInt(col.replace('%', ''), 10);
      const inst = set.defaultVariant.createInstance();
      try { inst.setProperties({ Type: row, Progress: String(pct) } as any); } catch {}
      return inst;
    },
    x: set.width + SHOWCASE_GAP,
    y: yStart,
  });
  page.appendChild(showcase);

  return yStart + Math.max(set.height, showcase.height) + 120;
}

function createProgressBar(type: string, percent: number): ComponentNode {
  const comp = figma.createComponent();
  comp.name = `Type=${type}, Progress=${percent}`;

  if (type === 'Linear') {
    comp.layoutMode = 'VERTICAL';
    comp.primaryAxisSizingMode = 'AUTO';
    comp.counterAxisSizingMode = 'FIXED';
    comp.resize(280, 10);
    bindGap(comp, 'Spacing/2', 8);
    comp.fills = [];

    // Track (we draw track + fill as one auto-layout row below, but progress
    // is a raw horizontal structure using absolute positioning)
    const stack = figma.createFrame();
    stack.name = 'Bar';
    stack.resize(280, 8);
    stack.layoutAlign = 'STRETCH';
    stack.clipsContent = true;
    stack.fills = [boundFill('Border/Default', '#E5E5E5')];
    bindRadius(stack, 'Radius/XSmall', 4);

    const fill = figma.createRectangle();
    fill.name = 'Fill';
    const w = Math.max(0, (280 * percent) / 100);
    fill.resize(w, 8);
    fill.fills = [boundFill('Brand/Primary', '#2563EB')];
    fill.cornerRadius = 4;
    fill.x = 0; fill.y = 0;
    stack.appendChild(fill);

    comp.appendChild(stack);

    const label = figma.createText();
    label.name = 'Label';
    label.fontName = { family: 'Inter', style: 'Medium' };
    label.characters = `${percent}%`;
    label.fontSize = 12;
    label.fills = [boundFill('Text/Secondary', '#525252')];
    comp.appendChild(label);
  } else {
    // Circular
    comp.resize(64, 64);
    comp.fills = [];

    const bgCircle = figma.createEllipse();
    bgCircle.name = 'Track';
    bgCircle.resize(64, 64);
    bgCircle.fills = [];
    bgCircle.strokes = [boundFill('Border/Default', '#E5E5E5')];
    bgCircle.strokeWeight = 6;
    comp.appendChild(bgCircle);

    const arcCircle = figma.createEllipse();
    arcCircle.name = 'Progress';
    arcCircle.resize(64, 64);
    arcCircle.fills = [];
    arcCircle.strokes = [boundFill('Brand/Primary', '#2563EB')];
    arcCircle.strokeWeight = 6;
    arcCircle.arcData = {
      startingAngle: -Math.PI / 2,
      endingAngle: -Math.PI / 2 + (2 * Math.PI * percent) / 100,
      innerRadius: 0.8,
    };
    comp.appendChild(arcCircle);

    const label = figma.createText();
    label.name = 'Label';
    label.fontName = { family: 'Inter', style: 'Semi Bold' };
    label.characters = `${percent}%`;
    label.fontSize = 14;
    label.fills = [boundFill('Text/Primary', '#171717')];
    label.textAlignHorizontal = 'CENTER';
    label.x = percent === 100 ? 14 : 18;
    label.y = 23;
    comp.appendChild(label);
  }
  return comp;
}

// ────────────────────────────────────────────────────────────
// Loader
// ────────────────────────────────────────────────────────────
const LOADER_SIZES = ['Large', 'Medium', 'Small'] as const;

async function createLoaderSection(page: PageNode, yStart: number): Promise<number> {
  const variants: ComponentNode[] = [];
  let gx = 0;
  for (const size of LOADER_SIZES) {
    const comp = createLoader(size);
    comp.x = gx; comp.y = 0;
    variants.push(comp);
    gx += 100;
  }
  const set = figma.combineAsVariants(variants, page);
  set.name = 'Loader';
  set.x = 0;
  set.y = yStart;

  const showcase = await buildShowcase({
    title: 'Loader',
    subtitle: 'Indeterminate spinner in three sizes. Ring uses Brand/Primary, track uses Border/Default.',
    rowLabels: ['Spinner'],
    colLabels: [...LOADER_SIZES],
    cell: (row, col) => {
      const inst = set.defaultVariant.createInstance();
      try { inst.setProperties({ Size: col } as any); } catch {}
      return inst;
    },
    x: set.width + SHOWCASE_GAP,
    y: yStart,
  });
  page.appendChild(showcase);

  return yStart + Math.max(set.height, showcase.height) + 120;
}

function createLoader(size: string): ComponentNode {
  const s = size === 'Large' ? 48 : size === 'Medium' ? 32 : 20;
  const sw = size === 'Large' ? 4 : size === 'Medium' ? 3 : 2;

  const comp = figma.createComponent();
  comp.name = `Size=${size}`;
  comp.resize(s, s);
  comp.fills = [];

  const bg = figma.createEllipse();
  bg.name = 'Track';
  bg.resize(s, s);
  bg.fills = [];
  bg.strokes = [boundFill('Border/Default', '#E5E5E5')];
  bg.strokeWeight = sw;
  comp.appendChild(bg);

  const arc = figma.createEllipse();
  arc.name = 'Spinner';
  arc.resize(s, s);
  arc.fills = [];
  arc.strokes = [boundFill('Brand/Primary', '#2563EB')];
  arc.strokeWeight = sw;
  arc.arcData = {
    startingAngle: -Math.PI / 2,
    endingAngle: Math.PI / 4,
    innerRadius: 0.85,
  };
  comp.appendChild(arc);

  return comp;
}
