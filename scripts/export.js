import mjml2html from 'mjml';
import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Read MJML template
const mjmlPath = join(__dirname, '../templates/welcome.mjml');
const mjmlContent = readFileSync(mjmlPath, 'utf8');

// Convert MJML to HTML
const result = mjml2html(mjmlContent, {
  minify: true,
  minifyOptions: {
    minifyCSS: true
  }
});

// Check for errors
if (result.errors.length > 0) {
  console.error('MJML compilation errors:');
  result.errors.forEach(error => console.error(error));
  process.exit(1);
}

// Write HTML output
const outputPath = join(__dirname, '../output/welcome.html');
writeFileSync(outputPath, result.html);

console.log(`✓ Successfully exported welcome.html`);
console.log(`  Size: ${Buffer.byteLength(result.html, 'utf8')} bytes`);
