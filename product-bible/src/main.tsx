import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import { MDXProvider } from '@mdx-js/react'
import App from './App'
import './index.css'
import { mdxComponents } from './components/mdx-components'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <HashRouter>
      <MDXProvider components={mdxComponents}>
        <App />
      </MDXProvider>
    </HashRouter>
  </React.StrictMode>,
)
