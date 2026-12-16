// Copies the web game into ./game and rewires CDN links to local files,
// so the desktop app works fully offline.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), game = path.join(root, 'game'), vendor = path.join(game, 'vendor');
fs.mkdirSync(path.join(vendor, 'fonts'), { recursive: true });
const three = path.dirname(require.resolve('three/package.json'));
const files = ['shaders/CopyShader.js', 'shaders/LuminosityHighPassShader.js', 'postprocessing/EffectComposer.js',
  'postprocessing/RenderPass.js', 'postprocessing/ShaderPass.js', 'postprocessing/UnrealBloomPass.js'];
fs.copyFileSync(path.join(three, 'build/three.min.js'), path.join(vendor, 'three.min.js'));
for (const f of files) fs.copyFileSync(path.join(three, 'examples/js', f), path.join(vendor, path.basename(f)));
const fontDir = path.join(path.dirname(require.resolve('@fontsource/orbitron/package.json')), 'files');
let css = '';
for (const w of [500, 800]) {
  const f = `orbitron-latin-${w}-normal.woff2`;
  fs.copyFileSync(path.join(fontDir, f), path.join(vendor, 'fonts', f));
  css += `@font-face{font-family:'Orbitron';font-style:normal;font-weight:${w};font-display:swap;src:url(fonts/${f}) format('woff2')}\n`;
}
fs.writeFileSync(path.join(vendor, 'orbitron.css'), css);
let html = fs.readFileSync(path.join(root, 'src', 'index.html'), 'utf8');
html = html.replace(/<link href="https:\/\/fonts\.googleapis\.com[^>]*>/, '<link href="vendor/orbitron.css" rel="stylesheet">')
  .replace('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js', 'vendor/three.min.js')
  .replace(/https:\/\/cdn\.jsdelivr\.net\/npm\/three@0\.128\.0\/examples\/js\/(shaders|postprocessing)\//g, 'vendor/')
  .replace('<head>', '<head>\n<meta http-equiv="Content-Security-Policy" content="default-src \'self\'; script-src \'self\' \'unsafe-inline\'; style-src \'self\' \'unsafe-inline\'; img-src \'self\' data: blob:; font-src \'self\'">');
if (/https?:\/\/(cdn|cdnjs|fonts)\./.test(html)) throw new Error('A CDN link is still present');
fs.writeFileSync(path.join(game, 'index.html'), html);
console.log('game prepared in', game);
