// Writes one real HTML file per page so each has its own title and link preview.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'

const { render, routes, notFound, company } = await import('../dist-ssr/prerender.js')
const template = await readFile('dist/index.html', 'utf8')
const escape = (s) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')

function page(path, { title, description }) {
  const meta = [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    `<meta property="og:image" content="${company.url}/og.png" />`,
    company.url && path && `<meta property="og:url" content="${company.url}${path}" />`,
    company.url && path && `<link rel="canonical" href="${company.url}${path}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ].filter(Boolean).join('\n    ')
  return template
    .replace(/<!--meta-->[\s\S]*<!--\/meta-->/, () => meta)
    .replace('<div id="root"></div>', () => `<div id="root">${render(path || '/404/')}</div>`)
}

for (const [path, info] of Object.entries(routes)) {
  await mkdir(`dist${path}`, { recursive: true })
  await writeFile(`dist${path}index.html`, page(path, info))
}
await writeFile('dist/404.html', page('', notFound))
await rm('dist-ssr', { recursive: true })
if (!company.url) console.warn('NOTE: set company.url in src/content.js so link previews work.')
