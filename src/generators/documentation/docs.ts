// ============================================================
// MobileKit — Documentation Generator
// ============================================================
import { getOrCreatePage } from '../../utils/node-utils';
import { PRIMITIVE_COLORS } from '../../tokens/color-tokens';
import { boundFill, bindRadius, bindPaddingAll, bindGap, applyTextStyle } from '../../utils/binder';
import { solidPaint } from '../../utils/color-utils';

const gray = PRIMITIVE_COLORS.Gray;
const blue = PRIMITIVE_COLORS.Blue;



export async function generateDocs(
  onProgress?: (msg: string) => void
): Promise<void> {
  await figma.loadFontAsync({ family: 'Inter', style: 'Regular' });
  await figma.loadFontAsync({ family: 'Inter', style: 'Medium' });
  await figma.loadFontAsync({ family: 'Inter', style: 'Semi Bold' });
  await figma.loadFontAsync({ family: 'Inter', style: 'Bold' });

  onProgress?.('Creating documentation pages…');

  const page = await getOrCreatePage('📋 Documentation');
  await figma.setCurrentPageAsync(page);

  await createVariablesGuide(page);
  await createNamingConventionGuide(page);

  onProgress?.('✅ Documentation done!');
}

// ── Variables Usage Guide ─────────────────────────────────────
async function createVariablesGuide(page: PageNode): Promise<void> {
  const frame = figma.createFrame();
  frame.name = '📋 How to Use Variables';
  frame.layoutMode = 'VERTICAL';
  frame.primaryAxisSizingMode = 'AUTO';
  frame.counterAxisSizingMode = 'FIXED';
  frame.resize(800, 100);
  frame.paddingTop = 48; frame.paddingBottom = 48;
  frame.paddingLeft = 48; frame.paddingRight = 48;
  frame.itemSpacing = 32;
  frame.fills = [boundFill('Surface/Elevated', '#FFFFFF')];
  bindRadius(frame, 'Radius/Card', 16);
  frame.x = 0; frame.y = 0;

  // Title
  const title = figma.createText();
  title.fontName = { family: 'Inter', style: 'Bold' };
  title.characters = '📋 How to Use Variables';
  title.fontSize = 32;
  title.fills = [boundFill('Text/Primary', '#171717')];
  title.layoutAlign = 'STRETCH';
  frame.appendChild(title);

  // Subtitle
  const sub = figma.createText();
  sub.fontName = { family: 'Inter', style: 'Regular' };
  sub.characters = 'A guide to customizing the MobileKit Design System using Figma Variables.';
  sub.fontSize = 16;
  sub.fills = [boundFill('Text/Secondary', '#525252')];
  sub.layoutAlign = 'STRETCH';
  frame.appendChild(sub);

  // Divider
  const div1 = figma.createRectangle();
  div1.name = 'Divider';
  div1.resize(704, 1);
  div1.fills = [boundFill('Border/Default', '#E5E5E5')];
  div1.layoutAlign = 'STRETCH';
  frame.appendChild(div1);

  // Section: Change Brand Color
  await addSection(frame, '🎨 How to Change Brand Color', [
    '1. Open the Variables panel (right sidebar → Local Variables)',
    '2. Find the "Primitive Colors" collection',
    '3. Edit the Blue/600 value to your desired brand color',
    '4. All Semantic tokens referencing Blue will auto-update',
    '5. Check both Light and Dark modes in "Semantic Colors"',
  ]);

  // Section: Switch Light/Dark
  await addSection(frame, '🌓 How to Switch Light/Dark Mode', [
    '1. Select any frame in your design',
    '2. In the right panel, find "Layer" section',
    '3. Click the Variable Mode selector',
    '4. Choose "Semantic Colors" → Switch between Light/Dark',
    '5. All child elements using Semantic variables will update',
  ]);

  // Section: Change Font
  await addSection(frame, '🔤 How to Change Font Family', [
    '1. Go to Assets panel → Local Styles → Text Styles',
    '2. Right-click any text style → "Edit Style"',
    '3. Change the font family from Inter to your choice',
    '4. All text using that style will update across your file',
    '',
    '💡 Tip: Load the Google Font in Figma first via menu:',
    '   Type a text → Select it → Pick your font from font picker',
  ]);

  // Section: Spacing
  await addSection(frame, '📏 How to Use Spacing Variables', [
    '1. Select a frame with Auto Layout',
    '2. Click the spacing/padding value field',
    '3. Click the "Apply variable" icon (hexagon)',
    '4. Browse "Spacing" collection → Pick the token',
    '5. The frame will use the variable value',
    '',
    'Available: Spacing/0 (0px) through Spacing/20 (80px)',
  ]);

  page.appendChild(frame);
}

// ── Naming Convention Guide ───────────────────────────────────
async function createNamingConventionGuide(page: PageNode): Promise<void> {
  const frame = figma.createFrame();
  frame.name = '📐 Naming Convention';
  frame.layoutMode = 'VERTICAL';
  frame.primaryAxisSizingMode = 'AUTO';
  frame.counterAxisSizingMode = 'FIXED';
  frame.resize(800, 100);
  frame.paddingTop = 48; frame.paddingBottom = 48;
  frame.paddingLeft = 48; frame.paddingRight = 48;
  frame.itemSpacing = 32;
  frame.fills = [boundFill('Surface/Elevated', '#FFFFFF')];
  bindRadius(frame, 'Radius/Card', 16);
  frame.x = 900; frame.y = 0;

  const title = figma.createText();
  title.fontName = { family: 'Inter', style: 'Bold' };
  title.characters = '📐 Naming Convention';
  title.fontSize = 32;
  title.fills = [boundFill('Text/Primary', '#171717')];
  title.layoutAlign = 'STRETCH';
  frame.appendChild(title);

  const sub = figma.createText();
  sub.fontName = { family: 'Inter', style: 'Regular' };
  sub.characters = 'Rules for clean layer naming in MobileKit Design System.';
  sub.fontSize = 16;
  sub.fills = [boundFill('Text/Secondary', '#525252')];
  sub.layoutAlign = 'STRETCH';
  frame.appendChild(sub);

  const div1 = figma.createRectangle();
  div1.name = 'Divider';
  div1.resize(704, 1);
  div1.fills = [boundFill('Border/Default', '#E5E5E5')];
  div1.layoutAlign = 'STRETCH';
  frame.appendChild(div1);

  await addSection(frame, '📁 Layer Naming Rules', [
    '✅ DO:',
    '  • Use descriptive names: "Primary Button", "Search Input"',
    '  • Use PascalCase for components: "NavigationBar"',
    '  • Use "/" for hierarchy: "Icon/Arrow/Left"',
    '  • Use "=" for variants: "Type=Primary, State=Default"',
    '',
    '❌ DON\'T:',
    '  • Leave default names: "Frame 123", "Rectangle 45"',
    '  • Use vague names: "Group 1", "Layer copy"',
    '  • Mix languages in naming',
  ]);

  await addSection(frame, '🗂️ Component Structure', [
    'Components/',
    '├── Button',
    '│   └── Type=Primary, Size=Medium, State=Default',
    '├── Text Input',
    '│   └── Size=Large, State=Default, Label=true',
    '├── Checkbox',
    '│   └── State=Checked, Status=Default',
    '├── Tab Bar',
    '│   └── Items=4, Active=1',
    '├── Toast',
    '│   └── Type=Success, Action=true',
    '└── Modal',
    '    └── Type=Confirmation',
  ]);

  await addSection(frame, '🏷️ Variable Naming', [
    'Colors:   Primitive → "Blue/600", Semantic → "Brand/Primary"',
    'Spacing:  "Spacing/4" = 16px',
    'Radius:   Primitive → "Radius/Medium", Semantic → "Radius/Button"',
    'Typography: "Heading/H1/Size", "Body/Medium/LineHeight"',
    '',
    '💡 Always use "/" as separator for grouping.',
  ]);

  page.appendChild(frame);
}

// ── Helper: Add a doc section ─────────────────────────────────
async function addSection(parent: FrameNode, heading: string, lines: string[]): Promise<void> {
  const section = figma.createFrame();
  section.name = heading;
  section.layoutMode = 'VERTICAL';
  section.primaryAxisSizingMode = 'AUTO';
  section.counterAxisSizingMode = 'AUTO';
  section.layoutAlign = 'STRETCH';
  section.itemSpacing = 12;
  section.fills = [];

  const h = figma.createText();
  h.fontName = { family: 'Inter', style: 'Semi Bold' };
  h.characters = heading;
  h.fontSize = 20;
  h.fills = [boundFill('Text/Primary', '#171717')];
  h.layoutAlign = 'STRETCH';
  section.appendChild(h);

  for (const line of lines) {
    if (line === '') {
      const spacer = figma.createFrame();
      spacer.name = 'Spacer';
      spacer.resize(10, 8);
      spacer.fills = [];
      section.appendChild(spacer);
      continue;
    }
    const t = figma.createText();
    t.fontName = { family: 'Inter', style: 'Regular' };
    t.characters = line;
    t.fontSize = 14;
    t.fills = [boundFill('Text/Secondary', '#404040')];
    t.layoutAlign = 'STRETCH';
    section.appendChild(t);
  }

  parent.appendChild(section);
}
