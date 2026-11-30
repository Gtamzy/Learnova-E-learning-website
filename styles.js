const fs = require('fs');
const path = require('path');

const STYLES = fs.readFileSync(path.resolve(__dirname, './styles.css'), 'utf8');

module.exports = STYLES;
