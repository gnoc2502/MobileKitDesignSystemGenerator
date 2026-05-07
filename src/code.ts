// ============================================================
// MobileKit DS Generator — Main Plugin Entry
// ============================================================
import { generateColors }     from './generators/foundations/colors';
import { generateTypography } from './generators/foundations/typography';
import { generateSpacing }    from './generators/foundations/spacing';
import { generateRadius }     from './generators/foundations/radius';
import { generateButtons }    from './generators/components/buttons';
import { generateInputs }     from './generators/components/inputs';
import { generateNavigation } from './generators/components/navigation';
import { generateFeedback }   from './generators/components/feedback';
import { generateDocs }       from './generators/documentation/docs';
import { hydrateRegistry }    from './utils/registry';

// ── Module registry ───────────────────────────────────────
type GeneratorFn = (onProgress?: (msg: string) => void) => Promise<void>;

const GENERATORS: Record<string, { fn: GeneratorFn; label: string }> = {
  colors:     { fn: generateColors,     label: 'Color System' },
  typography: { fn: generateTypography, label: 'Typography' },
  spacing:    { fn: generateSpacing,    label: 'Spacing & Grid' },
  radius:     { fn: generateRadius,     label: 'Corner Radius' },
  buttons:    { fn: generateButtons,    label: 'Buttons' },
  inputs:     { fn: generateInputs,     label: 'Inputs & Forms' },
  navigation: { fn: generateNavigation, label: 'Navigation' },
  feedback:   { fn: generateFeedback,   label: 'Feedback' },
  docs:       { fn: generateDocs,       label: 'Documentation' },
};


// ── Determine launch mode ─────────────────────────────────
const command = figma.command;

// Everything is wrapped in an async IIFE so we can await figma.loadAllPagesAsync()
// at the top level — required by documentAccess: "dynamic-page".
(async () => {
  // In dynamic-page mode, ANY code that reads figma.root.children or iterates
  // pages must first call this. Doing it once up-front is the simplest pattern.
  await figma.loadAllPagesAsync();

  // Hydrate the Variable Registry from any existing collections in the file.
  // This ensures that if a user runs a component generator without running
  // Foundations first, the component can still bind to whatever tokens exist.
  await hydrateRegistry();

  if (command && command !== 'generate-all') {
    // Launched from sub-menu → run single module without UI
    const moduleKey = command.replace('generate-', '');
    const gen = GENERATORS[moduleKey];
    if (gen) {
      try {
        await gen.fn((msg) => figma.notify(msg));
        figma.notify(`✅ ${gen.label} generated!`);
      } catch (err: any) {
        figma.notify(`❌ Error: ${err.message ?? err}`, { error: true });
        console.error(err);
      }
      figma.closePlugin();
    } else {
      figma.notify(`Unknown command: ${command}`, { error: true });
      figma.closePlugin();
    }
  } else {
    // Show UI Panel
    figma.showUI(__html__, { width: 340, height: 640, themeColors: true });

    figma.ui.onmessage = async (msg: { type: string; modules?: string[] }) => {
      if (msg.type === 'generate' && msg.modules) {
        const modules = msg.modules;
        const total = modules.length;

        try {
          for (let i = 0; i < total; i++) {
            const key = modules[i];
            const gen = GENERATORS[key];
            if (!gen) continue;

            const percent = Math.round(((i) / total) * 100);
            figma.ui.postMessage({
              type: 'progress',
              percent,
              message: `Generating ${gen.label}… (${i + 1}/${total})`,
            });

            await gen.fn((detail) => {
              figma.ui.postMessage({
                type: 'progress',
                percent: Math.round(((i + 0.5) / total) * 100),
                message: detail,
              });
            });
          }

          figma.ui.postMessage({ type: 'done' });
          figma.notify('✅ MobileKit Design System generated successfully!');
        } catch (err: any) {
          console.error(err);
          figma.ui.postMessage({
            type: 'error',
            message: err.message || 'An unknown error occurred',
          });
          figma.notify(`❌ Error: ${err.message ?? err}`, { error: true });
        }
      }
    };
  }
})().catch((err) => {
  // Last-resort safety net — so plugin shows a useful message instead of a
  // silent “An error occurred while running this plugin” toast.
  console.error(err);
  figma.notify(`❌ Plugin failed to start: ${err?.message ?? err}`, { error: true });
  figma.closePlugin();
});
