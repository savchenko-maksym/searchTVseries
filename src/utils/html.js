// Turns an HTML string from the API into plain-text paragraphs.
// DOMParser builds a detached document: its scripts do not run and its
// images do not load. Only textContent leaves this function, so the HTML
// itself never reaches the page.
export function htmlToParagraphs(html) {
  if (typeof html !== 'string' || html.trim() === '') return [];

  const doc = new DOMParser().parseFromString(html, 'text/html');

  // Their contents are code, not readable text.
  doc.querySelectorAll('script, style').forEach((el) => el.remove());
  doc.querySelectorAll('br').forEach((br) => br.replaceWith('\n'));

  const paragraphs = doc.querySelectorAll('p');
  const blocks =
    paragraphs.length > 0
      ? Array.from(paragraphs, (p) => p.textContent)
      : [doc.body.textContent];

  return blocks.map((text) => text.trim()).filter((text) => text !== '');
}
