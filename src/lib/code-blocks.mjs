const names = {
  plaintext: 'Text', text: 'Text', txt: 'Text', swift: 'Swift', go: 'Go', cpp: 'C++', c: 'C', objc: 'Objective-C',
  bash: 'Shell', sh: 'Shell', zsh: 'Shell', shell: 'Shell', xml: 'XML', html: 'HTML', css: 'CSS', json: 'JSON', yaml: 'YAML',
  js: 'JavaScript', javascript: 'JavaScript', ts: 'TypeScript', typescript: 'TypeScript', sql: 'SQL',
};

/** "{2,5-7}" in the fence line -> Set(2, 5, 6, 7) */
function markedLines(meta) {
  const lines = new Set();
  for (const part of meta.match(/\{([\d,\s-]+)\}/)?.[1].split(',') ?? []) {
    const [from, to = from] = part.split('-').map(Number);
    if (from > 0) for (let n = from; n <= Math.min(to, from + 999); n++) lines.add(n);
  }
  return lines;
}

/**
 * Shiki transformer: a title bar with the file name or language, and marked lines.
 * ```swift title="Cache.swift" {2,5-7}
 */
export const codeBlocks = {
  name: 'code-blocks',
  line(node, n) {
    if (markedLines(this.options.meta?.__raw ?? '').has(n)) this.addClassToHast(node, 'marked');
  },
  root(root) {
    const { lang, meta } = this.options;
    const title = meta?.__raw?.match(/title="([^"]+)"/)?.[1];
    const label = names[lang] ?? lang[0].toUpperCase() + lang.slice(1);
    const el = (tagName, properties, children) => ({ type: 'element', tagName, properties, children });
    root.children = [
      el('div', { class: 'code' }, [
        el('div', { class: 'code-bar' }, [el('span', {}, [{ type: 'text', value: title ?? label }])]),
        ...root.children,
      ]),
    ];
  },
};

/** Remark plugin: ==text== becomes <mark>text</mark>. Code is left alone. */
export function remarkMark() {
  const walk = (node) => {
    if (!node.children) return;
    node.children = node.children.flatMap((child) => {
      if (child.type !== 'text') { walk(child); return child; }
      // Odd entries are the captured highlights.
      return child.value.split(/==(?=\S)([^=]*[^=\s])==/).flatMap((value, i) => {
        if (!value) return [];
        const text = { type: 'text', value };
        return i % 2 ? { type: 'emphasis', data: { hName: 'mark' }, children: [text] } : text;
      });
    });
  };
  return walk;
}
