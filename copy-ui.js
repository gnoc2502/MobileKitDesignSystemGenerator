// Standalone UI copy helper — invoked after esbuild so even if a bundled
// plugin isn't re-emitted, the UI file stays in sync.
const fs = require('fs');
const path = require('path');

const from = path.join('src', 'ui.html');
const to = path.join('dist', 'ui.html');

fs.mkdirSync('dist', { recursive: true });

if (!fs.existsSync(from)) {
  console.error(`✗ ${from} not found — cannot copy UI.`);
  process.exit(1);
}

fs.copyFileSync(from, to);
console.log(`✓ UI copied: ${from} → ${to}`);
