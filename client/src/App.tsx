import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { usePWAInstall, usePWAUpdate } from './hooks/usePWA'

function App() {
  const [count, setCount] = useState(0)
  const { installPrompt, isInstallable } = usePWAInstall()
  const { needRefresh, updateServiceWorker } = usePWAUpdate()

  return (
    <>
      {/* PWA Update Banner */}
      {needRefresh && (
        <div className="update-banner">
          <p>New version available!</p>
          <button onClick={updateServiceWorker}>Update</button>
        </div>
      )}

      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>

      <h1>.NET + React PWA</h1>

      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>

      {/* PWA Install Button */}
      {isInstallable && (
        <div className="card">
          <button onClick={installPrompt} className="install-button">
            📱 Install App
          </button>
        </div>
      )}

      <div className="info-section">
        <h2>PWA Features</h2>
        <ul style={{ textAlign: 'left', maxWidth: '400px', margin: '0 auto' }}>
          <li>✅ Service Worker with offline support</li>
          <li>✅ Installable as a native app</li>
          <li>✅ Auto-update notifications</li>
          <li>✅ API caching for better performance</li>
          <li>✅ Ready for .NET backend integration</li>
        </ul>
      </div>

      <div className="info-section">
        <h2>.NET Backend</h2>
        <p>
          The frontend is configured to proxy API requests to <code>http://localhost:5000/api</code>
        </p>
        <p>
          Follow the instructions in the <code>README.md</code> to set up the .NET backend.
        </p>
      </div>

      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
