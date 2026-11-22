import fs from 'fs';
import path from 'path';

const filePath = path.join(path.dirname(new URL(import.meta.url).pathname), '../public/style.css');
let content = fs.readFileSync(filePath, 'utf-8');

const oldText = `.copy-btn[aria-label="Copied!"] { border-color: var(--win); color: var(--win); }
.ghost-btn:focus-visible, .fight-btn:focus-visible, .searchbox input:focus-visible, .copy-btn:focus-visible {
  outline: 2px solid var(--gold-bright); outline-offset: 2px;
}`;

const newText = `.copy-btn[aria-label="Copied!"] { border-color: var(--win); color: var(--win); }
.new-btn {
  font: inherit; font-size: .85rem;
  color: var(--parchment);
  background: transparent;
  border: 1px solid var(--panel-edge);
  border-radius: var(--radius-lg);
  padding: 8px 13px;
  cursor: pointer;
  transition: border-color .15s;
}
.new-btn:hover { border-color: var(--gold); }
.ghost-btn:focus-visible, .fight-btn:focus-visible, .searchbox input:focus-visible, .copy-btn:focus-visible, .new-btn:focus-visible {
  outline: 2px solid var(--gold-bright); outline-offset: 2px;
}`;

if (content.includes(oldText)) {
  content = content.replace(oldText, newText);
  fs.writeFileSync(filePath, content);
  console.log('Done');
} else {
  console.log('Old text not found');
}