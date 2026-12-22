// Finds the Tailwind classes used in index.html and writes their CSS into <style id="tailwind">.
import { readFileSync, writeFileSync } from 'node:fs';
import postcss from 'postcss';
import tailwind from 'tailwindcss';

const file = new URL('../index.html', import.meta.url);
const block = /<style id="tailwind">[\s\S]*?<\/style>/;
const page = readFileSync(file, 'utf8');
if (!block.test(page)) throw new Error('index.html has no <style id="tailwind"> block');

const config = {
    content: [{ raw: page.replace(block, ''), extension: 'html' }],
    theme: {
        extend: {
            // Set as CSS variables at the top of index.html, because each section has its own color
            colors: {
                page: 'var(--page)', card: 'var(--card)', raised: 'var(--raised)', line: 'var(--line)',
                ink: 'var(--ink)', ink2: 'var(--ink2)', ink3: 'var(--ink3)', leaf: 'var(--lab)'
            }
        }
    }
};

const source = '@tailwind base; @tailwind components; @tailwind utilities;';
const { css } = await postcss([tailwind(config)]).process(source, { from: undefined });
const small = css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .replace(/ ?([{};,]) ?/g, '$1')
    .replace(/;}/g, '}')
    .trim();

writeFileSync(file, page.replace(block, () => `<style id="tailwind">${small}</style>`));
console.log(`Wrote ${(small.length / 1024).toFixed(1)} KB of CSS to index.html`);
