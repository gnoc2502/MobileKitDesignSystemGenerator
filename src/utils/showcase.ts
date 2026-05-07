// ============================================================
// MobileKit — Showcase Board Builder
// ============================================================
// Builds a Lookscout-style presentation board for a component set:
//
//   ┌─────────────────────────────────────────────┐
//   │  Component Name                              │
//   ├──────────┬──────┬──────┬──────┬──────┬──────┤
//   │          │ Col1 │ Col2 │ Col3 │ …           │
//   ├──────────┼──────┼──────┼──────┼──────┼──────┤
//   │ Row 1    │  ▢   │  ▢   │  ▢   │ …           │
//   │ Row 2    │  ▢   │  ▢   │  ▢   │ …           │
//   └─────────────────────────────────────────────┘
//
// Cells are populated by a user-provided factory that returns an InstanceNode
// (or a plain Frame) for each (rowLabel, colLabel) pair.
// ============================================================

import { boundFill, bindRadius, bindPaddingEach, bindGap } from './binder';
import { loadInterFont } from './color-utils';

export interface ShowcaseOptions {
  title: string;
  subtitle?: string;
  rowLabels: string[];
  colLabels: string[];
  /** Factory for each cell. Return null/undefined to leave the cell empty. */
  cell: (row: string, col: string) => SceneNode | null | undefined;
  /** Width of the board (px). Default 1200. */
  width?: number;
  /** Position on the page. */
  x?: number;
  y?: number;
}

const CARD_PAD = 48;
const GUTTER = 24;
const ROW_LABEL_W = 120;

/**
 * Build the presentation board and return the outer frame.
 * The frame is NOT appended to any page — caller decides where it goes.
 */
export async function buildShowcase(opts: ShowcaseOptions): Promise<FrameNode> {
  await loadInterFont('Bold');
  await loadInterFont('Semi Bold');
  await loadInterFont('Medium');
  await loadInterFont('Regular');

  const card = figma.createFrame();
  card.name = `📋 ${opts.title} — Showcase`;
  card.layoutMode = 'VERTICAL';
  card.primaryAxisSizingMode = 'AUTO';
  card.counterAxisSizingMode = 'AUTO';
  card.itemSpacing = 32;
  bindPaddingEach(card,
    { top: 'Spacing/12', right: 'Spacing/12', bottom: 'Spacing/12', left: 'Spacing/12' },
    { top: CARD_PAD, right: CARD_PAD, bottom: CARD_PAD, left: CARD_PAD }
  );
  card.fills = [boundFill('Surface/Elevated', '#FFFFFF')];
  bindRadius(card, 'Radius/Card', 24);
  card.effects = [{
    type: 'DROP_SHADOW',
    color: { r: 0, g: 0, b: 0, a: 0.06 },
    offset: { x: 0, y: 2 },
    radius: 8,
    spread: 0,
    visible: true,
    blendMode: 'NORMAL',
  }];
  card.x = opts.x ?? 0;
  card.y = opts.y ?? 0;

  // ── Header ────────────────────────────────────────
  const header = figma.createFrame();
  header.name = 'Header';
  header.layoutMode = 'VERTICAL';
  header.primaryAxisSizingMode = 'AUTO';
  header.counterAxisSizingMode = 'AUTO';
  header.layoutAlign = 'STRETCH';
  header.itemSpacing = 4;
  header.fills = [];

  const titleText = figma.createText();
  titleText.fontName = { family: 'Inter', style: 'Bold' };
  titleText.characters = opts.title;
  titleText.fontSize = 28;
  titleText.fills = [boundFill('Text/Primary', '#171717')];
  header.appendChild(titleText);

  if (opts.subtitle) {
    const sub = figma.createText();
    sub.fontName = { family: 'Inter', style: 'Regular' };
    sub.characters = opts.subtitle;
    sub.fontSize = 14;
    sub.fills = [boundFill('Text/Secondary', '#525252')];
    header.appendChild(sub);
  }

  card.appendChild(header);

  // ── Grid (column headers + rows) ─────────────────
  const grid = figma.createFrame();
  grid.name = 'Grid';
  grid.layoutMode = 'VERTICAL';
  grid.primaryAxisSizingMode = 'AUTO';
  grid.counterAxisSizingMode = 'AUTO';
  grid.layoutAlign = 'STRETCH';
  grid.itemSpacing = 16;
  grid.fills = [];

  // Column header row
  grid.appendChild(await buildHeaderRow(opts.colLabels));

  // Data rows
  for (const rowLabel of opts.rowLabels) {
    grid.appendChild(await buildDataRow(rowLabel, opts.colLabels, opts.cell));
  }

  card.appendChild(grid);
  return card;
}

async function buildHeaderRow(colLabels: string[]): Promise<FrameNode> {
  const row = figma.createFrame();
  row.name = 'Column Headers';
  row.layoutMode = 'HORIZONTAL';
  row.primaryAxisSizingMode = 'AUTO';
  row.counterAxisSizingMode = 'AUTO';
  row.layoutAlign = 'STRETCH';
  row.itemSpacing = GUTTER;
  row.fills = [];

  // Spacer for row-label column
  const spacer = figma.createFrame();
  spacer.name = 'Spacer';
  spacer.resize(ROW_LABEL_W, 1);
  spacer.fills = [];
  row.appendChild(spacer);

  for (const col of colLabels) {
    const cell = figma.createFrame();
    cell.name = `Col: ${col}`;
    cell.layoutMode = 'HORIZONTAL';
    cell.primaryAxisSizingMode = 'AUTO';
    cell.counterAxisSizingMode = 'AUTO';
    cell.primaryAxisAlignItems = 'CENTER';
    cell.counterAxisAlignItems = 'CENTER';
    cell.layoutGrow = 1;
    cell.fills = [];

    const t = figma.createText();
    t.fontName = { family: 'Inter', style: 'Medium' };
    t.characters = col;
    t.fontSize = 12;
    t.fills = [boundFill('Text/Tertiary', '#A3A3A3')];
    cell.appendChild(t);

    row.appendChild(cell);
  }

  return row;
}

async function buildDataRow(
  rowLabel: string,
  colLabels: string[],
  cellFactory: (row: string, col: string) => SceneNode | null | undefined
): Promise<FrameNode> {
  const row = figma.createFrame();
  row.name = `Row: ${rowLabel}`;
  row.layoutMode = 'HORIZONTAL';
  row.primaryAxisSizingMode = 'AUTO';
  row.counterAxisSizingMode = 'AUTO';
  row.layoutAlign = 'STRETCH';
  row.counterAxisAlignItems = 'CENTER';
  row.itemSpacing = GUTTER;
  row.fills = [];

  // Row label
  const labelBox = figma.createFrame();
  labelBox.name = 'Row Label';
  labelBox.resize(ROW_LABEL_W, 1);
  labelBox.layoutMode = 'HORIZONTAL';
  labelBox.primaryAxisSizingMode = 'FIXED';
  labelBox.counterAxisSizingMode = 'AUTO';
  labelBox.primaryAxisAlignItems = 'MIN';
  labelBox.counterAxisAlignItems = 'CENTER';
  labelBox.fills = [];

  const lt = figma.createText();
  lt.fontName = { family: 'Inter', style: 'Medium' };
  lt.characters = rowLabel;
  lt.fontSize = 13;
  lt.fills = [boundFill('Text/Secondary', '#525252')];
  labelBox.appendChild(lt);

  row.appendChild(labelBox);

  // Cells
  for (const col of colLabels) {
    const cell = figma.createFrame();
    cell.name = `Cell: ${rowLabel}/${col}`;
    cell.layoutMode = 'HORIZONTAL';
    cell.primaryAxisSizingMode = 'AUTO';
    cell.counterAxisSizingMode = 'AUTO';
    cell.primaryAxisAlignItems = 'CENTER';
    cell.counterAxisAlignItems = 'CENTER';
    cell.layoutGrow = 1;
    cell.fills = [];

    try {
      const node = cellFactory(rowLabel, col);
      if (node) cell.appendChild(node);
    } catch (e) {
      console.warn(`Showcase cell [${rowLabel}/${col}] failed:`, e);
    }

    row.appendChild(cell);
  }

  return row;
}
