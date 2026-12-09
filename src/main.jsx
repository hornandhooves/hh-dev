import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/space-grotesk'
import App, { notFound, routes } from './App.jsx'
import './styles.css'

const path = window.location.pathname.replace(/index\.html$/, '').replace(/\/?$/, '/')
const root = document.getElementById('root')
document.title = (routes[path] ?? notFound).title

// Built pages arrive pre-rendered; the dev server starts empty.
if (root.firstElementChild) hydrateRoot(root, <App path={path} />)
else {
  createRoot(root).render(<App path={path} />)
  // The browser cannot jump to #section until the content exists.
  requestAnimationFrame(() => document.getElementById(window.location.hash.slice(1))?.scrollIntoView())
}
