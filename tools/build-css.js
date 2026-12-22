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
            colors: {
                page: '#f4f7f5', card: '#ffffff', raised: '#ecf1ee', line: '#dbe3de',
                ink: '#17231d', ink2: '#46564d', ink3: '#5f6f66',
                leaf: '#1f6f47', leafsoft: '#e0efe6',
                sea: '#2a6680', clay: '#a5392c', ochre: '#8a5510'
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
