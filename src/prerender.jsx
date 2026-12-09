import { renderToString } from 'react-dom/server'
import App from './App.jsx'

export { notFound, routes } from './App.jsx'
export { company } from './content.js'
export const render = (path) => renderToString(<App path={path} />)
