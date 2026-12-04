import { Marked, type Tokens } from 'marked';

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

/**
 * Renderiza notas de lanzamiento (Markdown de GitHub) a HTML seguro:
 * - el HTML embebido se escapa (no se interpreta),
 * - solo se permiten enlaces http(s) y se abren con rel="noopener noreferrer",
 * - las imágenes se convierten en enlaces de texto (no se cargan recursos externos).
 */
const md = new Marked({
  gfm: true,
  breaks: false,
  renderer: {
    html(token: Tokens.HTML | Tokens.Tag) {
      return escapeHtml(token.text);
    },
    link(token: Tokens.Link) {
      const href = token.href ?? '';
      const text = this.parser.parseInline(token.tokens);
      if (!/^https?:\/\//i.test(href)) return text;
      return `<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${text}</a>`;
    },
    image(token: Tokens.Image) {
      const href = token.href ?? '';
      if (!/^https?:\/\//i.test(href)) return escapeHtml(token.text ?? '');
      return `<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(token.text || href)}</a>`;
    },
    heading(token: Tokens.Heading) {
      const level = Math.min(6, Math.max(4, token.depth + 2));
      return `<h${level}>${this.parser.parseInline(token.tokens)}</h${level}>`;
    },
  },
});

export function renderMarkdown(source: string): string {
  if (!source) return '';
  return md.parse(source, { async: false }) as string;
}
