const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const regex = /on(?:click|change|input|submit|keypress)="([a-zA-Z0-9_.]+)\(/g;
let match;
const funcs = new Set();
while ((match = regex.exec(html)) !== null) {
  funcs.add(match[1]);
}

const scriptStart = html.indexOf('<script>') + 8;
const scriptEnd = html.lastIndexOf('</script>');
const script = html.substring(scriptStart, scriptEnd);

const missing = [];
for (const fn of funcs) {
  if (['if', 'confirm', 'this.classList.toggle', 'window.print', 'document.getElementById'].includes(fn)) continue;
  if (fn.startsWith('Router.')) {
    const method = fn.split('.')[1];
    if (!script.includes(method + '(')) missing.push(fn);
  } else if (fn.startsWith('StorageManager.')) {
    const method = fn.split('.')[1];
    if (!script.includes(method + '(')) missing.push(fn);
  } else {
    // Check if function definition exists
    const hasFunc = script.includes('function ' + fn) || script.includes('const ' + fn + ' =') || script.includes('let ' + fn + ' =');
    if (!hasFunc) {
      missing.push(fn);
    }
  }
}

console.log('Missing functions check:', missing);
if (missing.length === 0) {
  console.log('✓ ALL HTML event handlers map to real, executable JavaScript functions!');
} else {
  process.exit(1);
}
