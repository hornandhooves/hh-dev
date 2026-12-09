import { Layout } from './components.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import Home from './pages/Home.jsx'
import NotFound from './pages/NotFound.jsx'
import Services from './pages/Services.jsx'
import WorkPage from './pages/WorkPage.jsx'

export const routes = {
  '/': { Page: Home, title: 'Horn & Hooves | Brand, product and software studio', description: 'A founder-led Texas studio for brand, product design and software, for growing businesses.' },
  '/work/': { Page: WorkPage, title: 'Work | Horn & Hooves', description: 'Mari’s Balloon Bar, a completed client project, and Kinlo, our own venture in development.' },
  '/services/': { Page: Services, title: 'Services | Horn & Hooves', description: 'Brand, product and engineering in plain language. Hire us for one need or end to end.' },
  '/about/': { Page: About, title: 'About | Horn & Hooves', description: 'Meet Elena and Carlos, and the meaning behind the name Horn & Hooves.' },
  '/contact/': { Page: Contact, title: 'Start a project | Horn & Hooves', description: 'Tell us what you are working on.' },
}

export const notFound = { Page: NotFound, title: 'Page not found | Horn & Hooves', description: 'This page does not exist.' }

export default function App({ path }) {
  const { Page } = routes[path] ?? notFound
  return <Layout path={path}><Page /></Layout>
}
