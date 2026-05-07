// ============================================================
// MobileKit — Navigation Components Generator (v2)
// ============================================================
import { getOrCreatePage } from '../../utils/node-utils';
import {
  boundFill, bindRadius, bindPaddingEach, bindGap, applyTextStyle,
} from '../../utils/binder';
import { loadInterFont } from '../../utils/color-utils';
import { buildShowcase } from '../../utils/showcase';

const SHOWCASE_GAP = 120;

export async function generateNavigation(
  onProgress?: (msg: string) => void
): Promise<void> {
  onProgress?.('Loading fonts for navigation…');
  await loadInterFont('Regular');
  await loadInterFont('Medium');
  await loadInterFont('Semi Bold');
  await loadInterFont('Bold');

  const page = await getOrCreatePage('⚛️ Components');
  await figma.setCurrentPageAsync(page);

  let yCursor = 3600;  // start well below Buttons + Inputs

  onProgress?.('Creating Tab Bar…');
  yCursor = await createTabBarSection(page, yCursor);

  onProgress?.('Creating Navigation Bar…');
  yCursor = await createNavBarSection(page, yCursor);

  onProgress?.('Creating Stepper…');
  yCursor = await createStepperSection(page, yCursor);

  onProgress?.('✅ Navigation done!');
}

// ────────────────────────────────────────────────────────────
// Tab Bar
// ────────────────────────────────────────────────────────────
const TAB_ITEM_COUNTS = [3, 4, 5] as const;

async function createTabBarSection(page: PageNode, yStart: number): Promise<number> {
  const variants: ComponentNode[] = [];
  let gx = 0, gy = 0;
  for (const count of TAB_ITEM_COUNTS) {
    for (let active = 0; active < count; active++) {
      const comp = await createTabBar(count, active);
      comp.x = gx; comp.y = gy;
      variants.push(comp);
      gx += 420;
    }
    gx = 0; gy += 100;
  }

  const set = figma.combineAsVariants(variants, page);
  set.name = 'Tab Bar';
  set.x = 0;
  set.y = yStart;

  const showcase = await buildShowcase({
    title: 'Tab Bar',
    subtitle: 'Bottom navigation. Active tab uses Brand/Primary, inactive tabs use Icon/Secondary + Text/Tertiary.',
    rowLabels: ['3 Items', '4 Items', '5 Items'],
    colLabels: ['Home', 'Search', 'Middle', 'Profile', 'Settings'],
    cell: (row, col) => {
      const count = row === '3 Items' ? 3 : row === '4 Items' ? 4 : 5;
      // Map column label to active index (0-based)
      const labelOrder = ['Home', 'Search', 'Middle', 'Profile', 'Settings'];
      const activeIdx = labelOrder.indexOf(col);
      if (activeIdx < 0 || activeIdx >= count) return null;
      const inst = set.defaultVariant.createInstance();
      try {
        inst.setProperties({ Items: String(count), Active: String(activeIdx + 1) } as any);
      } catch {}
      return inst;
    },
    x: set.width + SHOWCASE_GAP,
    y: yStart,
  });
  page.appendChild(showcase);

  return yStart + Math.max(set.height, showcase.height) + 120;
}

async function createTabBar(itemCount: number, activeIndex: number): Promise<ComponentNode> {
  const comp = figma.createComponent();
  comp.name = `Items=${itemCount}, Active=${activeIndex + 1}`;
  comp.layoutMode = 'HORIZONTAL';
  comp.primaryAxisSizingMode = 'FIXED';
  comp.counterAxisSizingMode = 'AUTO';
  comp.resize(375, 10);
  bindPaddingEach(comp,
    { top: 'Spacing/2', right: 'Spacing/0', bottom: 'Spacing/2', left: 'Spacing/0' },
    { top: 8, right: 0, bottom: 8, left: 0 }
  );
  comp.fills = [boundFill('Surface/Elevated', '#FFFFFF')];
  comp.effects = [{
    type: 'DROP_SHADOW',
    color: { r: 0, g: 0, b: 0, a: 0.08 },
    offset: { x: 0, y: -1 },
    radius: 8, spread: 0, visible: true, blendMode: 'NORMAL',
  }];

  const labels = ['Home', 'Search', 'Activity', 'Profile', 'Settings'];
  for (let i = 0; i < itemCount; i++) {
    const isActive = i === activeIndex;
    const tab = figma.createFrame();
    tab.name = labels[i];
    tab.layoutMode = 'VERTICAL';
    tab.primaryAxisSizingMode = 'AUTO';
    tab.counterAxisSizingMode = 'AUTO';
    tab.layoutGrow = 1;
    tab.counterAxisAlignItems = 'CENTER';
    bindGap(tab, 'Spacing/1', 4);
    bindPaddingEach(tab,
      { top: 'Spacing/1', right: 'Spacing/0', bottom: 'Spacing/1', left: 'Spacing/0' },
      { top: 4, right: 0, bottom: 4, left: 0 }
    );
    tab.fills = [];

    const icon = figma.createEllipse();
    icon.name = 'Icon';
    icon.resize(24, 24);
    icon.fills = [boundFill(isActive ? 'Brand/Primary' : 'Icon/Secondary', isActive ? '#2563EB' : '#737373')];
    tab.appendChild(icon);

    const label = figma.createText();
    label.name = 'Label';
    label.fontName = { family: 'Inter', style: isActive ? 'Medium' : 'Regular' };
    label.characters = labels[i];
    label.fontSize = 10;
    await applyTextStyle(label, 'Label/Medium');
    label.fills = [boundFill(isActive ? 'Brand/Primary' : 'Text/Tertiary', isActive ? '#2563EB' : '#A3A3A3')];
    tab.appendChild(label);

    comp.appendChild(tab);
  }
  return comp;
}

// ────────────────────────────────────────────────────────────
// Navigation Bar
// ────────────────────────────────────────────────────────────
const NAVBAR_TYPES = ['Default', 'Search', 'LargeTitle'] as const;

async function createNavBarSection(page: PageNode, yStart: number): Promise<number> {
  const variants: ComponentNode[] = [];
  let gx = 0, gy = 0;
  for (const type of NAVBAR_TYPES) {
    for (const hasBack of [true, false]) {
      const comp = await createNavBar(type, hasBack);
      comp.x = gx; comp.y = gy;
      variants.push(comp);
      gx += 420;
    }
    gx = 0; gy += 140;
  }
  const set = figma.combineAsVariants(variants, page);
  set.name = 'Navigation Bar';
  set.x = 0;
  set.y = yStart;

  const showcase = await buildShowcase({
    title: 'Navigation Bar',
    subtitle: 'Top bar with title, optional back button, and optional search. Uses Surface/Elevated background.',
    rowLabels: [...NAVBAR_TYPES],
    colLabels: ['With Back', 'No Back'],
    cell: (row, col) => {
      const hasBack = col === 'With Back';
      const inst = set.defaultVariant.createInstance();
      try { inst.setProperties({ Type: row, Back: String(hasBack) } as any); } catch {}
      return inst;
    },
    x: set.width + SHOWCASE_GAP,
    y: yStart,
  });
  page.appendChild(showcase);

  return yStart + Math.max(set.height, showcase.height) + 120;
}

async function createNavBar(type: string, hasBack: boolean): Promise<ComponentNode> {
  const comp = figma.createComponent();
  comp.name = `Type=${type}, Back=${hasBack}`;
  comp.layoutMode = 'VERTICAL';
  comp.primaryAxisSizingMode = 'AUTO';
  comp.counterAxisSizingMode = 'FIXED';
  comp.resize(375, 10);
  comp.fills = [boundFill('Surface/Elevated', '#FFFFFF')];

  // Status bar spacer
  const spacer = figma.createFrame();
  spacer.name = 'Status Bar';
  spacer.resize(375, 44);
  spacer.layoutAlign = 'STRETCH';
  spacer.fills = [];
  comp.appendChild(spacer);

  // Content row
  const row = figma.createFrame();
  row.name = 'Content';
  row.layoutMode = 'HORIZONTAL';
  row.primaryAxisSizingMode = 'FIXED';
  row.counterAxisSizingMode = 'AUTO';
  row.layoutAlign = 'STRETCH';
  bindPaddingEach(row,
    { top: 'Spacing/2', right: 'Spacing/4', bottom: 'Spacing/3', left: 'Spacing/4' },
    { top: 8, right: 16, bottom: 12, left: 16 }
  );
  row.primaryAxisAlignItems = 'SPACE_BETWEEN';
  row.counterAxisAlignItems = 'CENTER';
  bindGap(row, 'Spacing/3', 12);
  row.fills = [];

  // Back
  const backFrame = figma.createFrame();
  backFrame.name = hasBack ? 'Back' : 'Spacer';
  backFrame.resize(24, 24);
  backFrame.fills = [];
  if (hasBack) {
    const arrow = figma.createRectangle();
    arrow.resize(12, 2);
    arrow.x = 4; arrow.y = 11;
    arrow.fills = [boundFill('Icon/Primary', '#171717')];
    arrow.cornerRadius = 1;
    backFrame.appendChild(arrow);
  }
  row.appendChild(backFrame);

  if (type === 'Search') {
    const sf = figma.createFrame();
    sf.name = 'Search Field';
    sf.layoutMode = 'HORIZONTAL';
    sf.layoutGrow = 1;
    sf.counterAxisSizingMode = 'AUTO';
    bindPaddingEach(sf,
      { top: 'Spacing/2', right: 'Spacing/3', bottom: 'Spacing/2', left: 'Spacing/3' },
      { top: 10, right: 12, bottom: 10, left: 12 }
    );
    bindRadius(sf, 'Radius/Full', 20);
    bindGap(sf, 'Spacing/2', 8);
    sf.counterAxisAlignItems = 'CENTER';
    sf.fills = [boundFill('Surface/Card', '#F5F5F5')];

    const sText = figma.createText();
    sText.fontName = { family: 'Inter', style: 'Regular' };
    sText.characters = 'Search…';
    await applyTextStyle(sText, 'Body/Small');
    sText.fills = [boundFill('Text/Tertiary', '#A3A3A3')];
    sf.appendChild(sText);
    row.appendChild(sf);
  } else {
    const title = figma.createText();
    title.name = 'Title';
    title.fontName = { family: 'Inter', style: type === 'LargeTitle' ? 'Bold' : 'Semi Bold' };
    title.characters = 'Page Title';
    await applyTextStyle(title, type === 'LargeTitle' ? 'Heading/H2' : 'Heading/H6');
    title.fills = [boundFill('Text/Primary', '#171717')];
    title.layoutGrow = 1;
    title.textAlignHorizontal = type === 'LargeTitle' ? 'LEFT' : 'CENTER';
    row.appendChild(title);
  }

  // Action
  const action = figma.createEllipse();
  action.name = 'Action';
  action.resize(24, 24);
  action.fills = [boundFill('Icon/Secondary', '#525252')];
  row.appendChild(action);

  comp.appendChild(row);
  return comp;
}

// ────────────────────────────────────────────────────────────
// Stepper
// ────────────────────────────────────────────────────────────
const STEPPER_TOTALS = [3, 4, 5] as const;

async function createStepperSection(page: PageNode, yStart: number): Promise<number> {
  const variants: ComponentNode[] = [];
  let gx = 0, gy = 0;
  for (const total of STEPPER_TOTALS) {
    for (let cur = 1; cur <= total; cur++) {
      const comp = await createStepper(total, cur);
      comp.x = gx; comp.y = gy;
      variants.push(comp);
      gx += 360;
    }
    gx = 0; gy += 80;
  }

  const set = figma.combineAsVariants(variants, page);
  set.name = 'Stepper';
  set.x = 0;
  set.y = yStart;

  const showcase = await buildShowcase({
    title: 'Stepper',
    subtitle: 'Multi-step progress indicator. Completed steps filled with Brand/Primary, active step outlined, upcoming steps gray.',
    rowLabels: ['3 Steps', '4 Steps', '5 Steps'],
    colLabels: ['Step 1', 'Step 2', 'Step 3', 'Step 4', 'Step 5'],
    cell: (row, col) => {
      const total = row === '3 Steps' ? 3 : row === '4 Steps' ? 4 : 5;
      const step = parseInt(col.replace('Step ', ''), 10);
      if (step > total) return null;
      const inst = set.defaultVariant.createInstance();
      try { inst.setProperties({ Steps: String(total), Current: String(step) } as any); } catch {}
      return inst;
    },
    x: set.width + SHOWCASE_GAP,
    y: yStart,
  });
  page.appendChild(showcase);

  return yStart + Math.max(set.height, showcase.height) + 120;
}

async function createStepper(total: number, current: number): Promise<ComponentNode> {
  const comp = figma.createComponent();
  comp.name = `Steps=${total}, Current=${current}`;
  comp.layoutMode = 'HORIZONTAL';
  comp.primaryAxisSizingMode = 'FIXED';
  comp.counterAxisSizingMode = 'AUTO';
  comp.resize(320, 10);
  comp.counterAxisAlignItems = 'CENTER';
  comp.itemSpacing = 0;
  comp.fills = [];

  for (let i = 1; i <= total; i++) {
    const done = i < current;
    const active = i === current;

    const sf = figma.createFrame();
    sf.name = `Step ${i}`;
    sf.resize(32, 32);
    sf.fills = [];

    const circle = figma.createEllipse();
    circle.resize(32, 32);
    circle.fills = [boundFill(
      done ? 'Brand/Primary' : (active ? 'Surface/Elevated' : 'Surface/Card'),
      done ? '#2563EB' : (active ? '#FFFFFF' : '#E5E5E5')
    )];
    if (active) {
      circle.strokes = [boundFill('Brand/Primary', '#2563EB')];
      circle.strokeWeight = 2;
      circle.strokeAlign = 'INSIDE';
    }
    sf.appendChild(circle);

    const num = figma.createText();
    num.fontName = { family: 'Inter', style: 'Semi Bold' };
    num.characters = done ? '✓' : `${i}`;
    await applyTextStyle(num, 'Label/Large');
    num.fills = [boundFill(
      done ? 'Text/OnBrand' : (active ? 'Brand/Primary' : 'Text/Tertiary'),
      done ? '#FFFFFF' : (active ? '#2563EB' : '#A3A3A3')
    )];
    num.x = i >= 10 ? 7 : 11;
    num.y = 8;
    sf.appendChild(num);

    comp.appendChild(sf);

    if (i < total) {
      const line = figma.createRectangle();
      line.name = 'Connector';
      line.resize(30, 2);
      line.fills = [boundFill(done ? 'Brand/Primary' : 'Border/Default', done ? '#2563EB' : '#E5E5E5')];
      line.cornerRadius = 1;
      comp.appendChild(line);
    }
  }
  return comp;
}
