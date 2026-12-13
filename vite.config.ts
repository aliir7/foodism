import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwind from '@tailwindcss/vite';

// Zod 4.6.7 quotes the annotation in two documentation comments.
// Preserve the real tree-shaking directives, source offsets and all other diagnostics.
const zodComments: Plugin = {
  name: 'zod-doc-comments',
  enforce: 'pre',
  apply: 'build',
  transform(code, id) {
    if (!/\/zod\/v4\/core\/(util|regexes)\.js$/.test(id)) return;
    const next = code.replace(/^(\s*(?:\/\/|\*)[^\n]*`)@__PURE__(?=`)/gm, '$1pure-call');
    if (next !== code) return { code: next, map: null };
  },
};
export default defineConfig({ plugins: [zodComments, react(), tailwind()] });
