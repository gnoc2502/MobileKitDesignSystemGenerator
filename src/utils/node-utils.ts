// ============================================================
// MobileKit — Node Creation Utility Functions
// ============================================================

/**
 * Get or create a page by name (dynamic-page compatible).
 * MUST be awaited. In documentAccess: "dynamic-page" mode, pages need to be
 * loaded before their properties (like `name`) can be read.
 */
export async function getOrCreatePage(name: string): Promise<PageNode> {
  // Make sure all pages are loaded so we can read their names
  await figma.loadAllPagesAsync();
  for (const child of figma.root.children) {
    if (child.name === name) return child;
  }
  const page = figma.createPage();
  page.name = name;
  return page;
}

/**
 * Create a frame with auto-layout configured
 */
export function createAutoLayoutFrame(
  name: string,
  direction: 'HORIZONTAL' | 'VERTICAL',
  padding: { top: number; right: number; bottom: number; left: number },
  gap: number
): FrameNode {
  const frame = figma.createFrame();
  frame.name = name;
  frame.layoutMode = direction;
  frame.primaryAxisSizingMode = 'AUTO';
  frame.counterAxisSizingMode = 'AUTO';
  frame.paddingTop = padding.top;
  frame.paddingRight = padding.right;
  frame.paddingBottom = padding.bottom;
  frame.paddingLeft = padding.left;
  frame.itemSpacing = gap;
  frame.fills = [];
  return frame;
}

/**
 * Create a text node with loaded font
 */
export async function createTextNode(
  characters: string,
  fontFamily: string = 'Inter',
  fontStyle: string = 'Regular',
  fontSize: number = 14,
  color: RGB = { r: 0, g: 0, b: 0 }
): Promise<TextNode> {
  const text = figma.createText();
  await figma.loadFontAsync({ family: fontFamily, style: fontStyle });
  text.fontName = { family: fontFamily, style: fontStyle };
  text.characters = characters;
  text.fontSize = fontSize;
  text.fills = [{ type: 'SOLID', color }];
  return text;
}

/**
 * Create a rectangle with fills and corner radius
 */
export function createRect(
  width: number,
  height: number,
  fills: Paint[],
  radius: number = 0
): RectangleNode {
  const rect = figma.createRectangle();
  rect.resize(width, height);
  rect.fills = fills;
  rect.cornerRadius = radius;
  return rect;
}

/**
 * Create a component with auto-layout
 */
export function createAutoLayoutComponent(
  name: string,
  direction: 'HORIZONTAL' | 'VERTICAL',
  padding: { top: number; right: number; bottom: number; left: number },
  gap: number
): ComponentNode {
  const comp = figma.createComponent();
  comp.name = name;
  comp.layoutMode = direction;
  comp.primaryAxisSizingMode = 'AUTO';
  comp.counterAxisSizingMode = 'AUTO';
  comp.paddingTop = padding.top;
  comp.paddingRight = padding.right;
  comp.paddingBottom = padding.bottom;
  comp.paddingLeft = padding.left;
  comp.itemSpacing = gap;
  comp.fills = [];
  return comp;
}

/**
 * Set up section frame on a page for organization
 */
export function createSectionFrame(
  name: string,
  width: number = 1200,
  padding: number = 40
): FrameNode {
  const frame = figma.createFrame();
  frame.name = name;
  frame.layoutMode = 'VERTICAL';
  frame.primaryAxisSizingMode = 'AUTO';
  frame.counterAxisSizingMode = 'FIXED';
  frame.resize(width, 100);
  frame.paddingTop = padding;
  frame.paddingRight = padding;
  frame.paddingBottom = padding;
  frame.paddingLeft = padding;
  frame.itemSpacing = 24;
  frame.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }];
  return frame;
}

/**
 * Create an icon placeholder (simple vector shape)
 */
export function createIconPlaceholder(
  size: number = 24,
  color: RGB = { r: 0.32, g: 0.32, b: 0.32 }
): FrameNode {
  const frame = figma.createFrame();
  frame.name = 'Icon';
  frame.resize(size, size);
  frame.fills = [];

  const ellipse = figma.createEllipse();
  ellipse.resize(size * 0.6, size * 0.6);
  ellipse.x = size * 0.2;
  ellipse.y = size * 0.2;
  ellipse.fills = [{ type: 'SOLID', color }];

  frame.appendChild(ellipse);
  return frame;
}
