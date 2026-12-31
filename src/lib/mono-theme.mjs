// Syntax highlighting without colour: weight for keywords, italics for comments.
export default {
  name: 'mono', type: 'light', fg: '#000000', bg: '#ffffff',
  settings: [
    { settings: { foreground: '#000000', background: '#ffffff' } },
    { scope: ['keyword', 'storage', 'entity.name.type', 'support.type'], settings: { foreground: '#000000', fontStyle: 'bold' } },
    { scope: ['keyword.operator'], settings: { foreground: '#000000', fontStyle: '' } },
    { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: '#000000', fontStyle: 'italic' } },
  ],
};
