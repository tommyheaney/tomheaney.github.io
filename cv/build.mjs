// Prints cv/cv.html to public/cv.pdf with headless Chrome.
// Set CHROME to your Chrome/Edge path if it isn't in the default Windows location.
import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const chrome = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const src = pathToFileURL(resolve(import.meta.dirname, 'cv.html')).href;
const out = resolve(import.meta.dirname, '..', 'public', 'cv.pdf');
execFileSync(chrome, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--allow-file-access-from-files', `--print-to-pdf=${out}`, src], { stdio: 'inherit' });
console.log('Wrote', out);
