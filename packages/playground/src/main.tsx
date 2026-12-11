import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ThemeProvider } from '@napook/core'
import { ceibaTheme } from '@napook/theme'
import '@napook/core/styles.css'
import '@napook/theme/styles.css'
import { examples } from './examples'
import './styles.css'

function Playground() {
  const [example, setExample] = useState(examples[0])
  const [copyStatus, setCopyStatus] = useState('')
  const Demo = example.render

  async function copyExample() {
    try {
      await navigator.clipboard.writeText(example.code)
      setCopyStatus('Copied')
    } catch {
      setCopyStatus('Select the code to copy it.')
    }
  }

  return (
    <div className="playground">
      <aside className="playground-sidebar">
        <a className="playground-skip" href="#example">Skip to example</a>
        <header><strong>Zodiacs</strong><span>Component playground</span></header>
        <nav aria-label="Components">
          {examples.map((item) => (
            <button type="button" key={item.id} aria-current={item.id === example.id ? 'true' : undefined} onClick={() => {
              setExample(item)
              setCopyStatus('')
            }}>{item.title}</button>
          ))}
        </nav>
      </aside>
      <main id="example" tabIndex={-1}>
        <header className="playground-header">
          <h1>{example.title}</h1>
          <p>{example.description}</p>
        </header>
        <ThemeProvider themeConfig={ceibaTheme}>
          <div className="playground-sample">
            <section aria-labelledby="preview-heading" className="playground-preview">
              <h2 id="preview-heading">Live preview</h2>
              <Demo key={example.id} />
            </section>
            <section aria-labelledby="code-heading" className="playground-code">
              <div className="playground-code-heading">
                <h2 id="code-heading">Usage</h2>
                <button type="button" onClick={copyExample}>Copy code</button>
              </div>
              <pre><code>{example.code}</code></pre>
              <span role="status">{copyStatus}</span>
            </section>
          </div>
        </ThemeProvider>
      </main>
    </div>
  )
}

createRoot(document.getElementById('root')!).render(<Playground />)
