const fs = require('fs');
const path = require('path');

const INITIAL_DATA = require('./data.js');
const STYLES = fs.readFileSync(path.resolve(__dirname, './styles.css'), 'utf8');
const appJsPath = path.resolve(__dirname, './app_js.js');
const APP_JS = fs.readFileSync(appJsPath, 'utf8');

const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Learnova — Premium Tech eLearning Platform</title>
  <meta name="description" content="Discover practical tech courses, learn from experienced industry leaders, and build the technology skills you need to thrive in a digital world.">
  <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='7' fill='%232563EB'/><path d='M8 22l8-13 8 13H8zm8-10l-4 7h8l-4-7z' fill='white'/><circle cx='16' cy='11' r='3' fill='white'/></svg>">

  <!-- Google Fonts: Inter & Manrope -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Manrope:wght@500;600;700;800&display=swap" rel="stylesheet">

  <!-- External CDNs: Lucide Icons (pinned v1.79.0 + fallback) & Chart.js (v4.4.0) -->
  <script src="https://unpkg.com/lucide@1.79.0/dist/umd/lucide.min.js" onerror="this.onerror=null;this.src='https://cdn.jsdelivr.net/npm/lucide@1.79.0/dist/umd/lucide.min.js'"></script>
  <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js"></script>

  <style>
${STYLES}
  </style>
</head>
<body>
  <!-- Toast Notification Stack -->
  <div id="toast-container" class="toast-container"></div>

  <!-- Accessible Modal Container -->
  <div id="modal-overlay" class="modal-overlay" onclick="if(event.target===this) closeModal()">
    <div class="modal-window">
      <button class="modal-close-btn" onclick="closeModal()">
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
      </button>
      <h3 id="modal-title" style="font-size: 1.375rem; font-weight: 800; margin-bottom: 16px;"></h3>
      <div id="modal-body"></div>
      <div id="modal-footer" style="margin-top: 20px;"></div>
    </div>
  </div>

  <!-- Single-Page Application Root -->
  <div id="app"></div>

  <!-- Embedded Client Logic & Demo Data -->
  <script id="learnova-app">
    const INITIAL_DATA = ${JSON.stringify(INITIAL_DATA, null, 2)};

${APP_JS}
  </script>
</body>
</html>
`;

const outputPath = path.resolve(__dirname, '../index.html');
fs.writeFileSync(outputPath, htmlContent, 'utf8');

console.log('Successfully generated index.html at ' + outputPath);
console.log('Total file size: ' + (Buffer.byteLength(htmlContent, 'utf8') / 1024).toFixed(2) + ' KB');
