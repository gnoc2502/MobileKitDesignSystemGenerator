// Build the Figma plugin code bundle.
// Usage:
//   node esbuild.js            → one-shot build
//   node esbuild.js --watch    → rebuild on file change
const esbuild = require('esbuild');
const fs = require('fs');
const path = require('path');

const watch = process.argv.includes('--watch');

// Make sure dist/ exists
fs.mkdirSync('dist', { recursive: true });

/** @type {import('esbuild').BuildOptions} */
const config = {
  entryPoints: ['src/code.ts'],
  bundle: true,
  outfile: 'dist/code.js',
  target: 'es2017',
  platform: 'browser',
  format: 'iife',
  logLevel: 'info',
};

async function copyUI() {
  const from = path.join('src', 'ui.html');
  const to = path.join('dist', 'ui.html');
  if (fs.existsSync(from)) {
    fs.copyFileSync(from, to);
    console.log(`✓ Copied ${from} → ${to}`);
  } else {
    console.warn(`! Warning: ${from} not found, skipping UI copy`);
  }
}

if (watch) {
  (async () => {
    const ctx = await esbuild.context({
      ...config,
      plugins: [{
        name: 'copy-ui-on-rebuild',
        setup(build) {
          build.onEnd(() => { copyUI(); });
        }
      }]
    });
    await ctx.watch();
    console.log('Watching for changes…');
  })();
} else {
  esbuild.build(config)
    .then(() => copyUI())
    .catch(() => process.exit(1));
}
