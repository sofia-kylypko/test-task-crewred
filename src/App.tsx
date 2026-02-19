import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import { Input } from './components/Input/Input'
import { ToastContainer } from './components/Toast/ToastContainer'
import type { ToastConfig } from './components/Toast/ToastContainer'
import { SidebarMenu } from './components/SidebarMenu/SidebarMenu'
import type { SidebarMenuItem } from './components/SidebarMenu/SidebarMenu'
import './App.css'

const sidebarItems: SidebarMenuItem[] = [
  { id: '1', label: 'Dashboard' },
  {
    id: '2',
    label: 'Products',
    children: [
      { id: '2-1', label: 'All Products' },
      { id: '2-2', label: 'Categories' },
      { id: '2-3', label: 'Inventory' },
    ],
  },
  {
    id: '3',
    label: 'Settings',
    children: [
      { id: '3-1', label: 'General' },
      {
        id: '3-2',
        label: 'Security',
        children: [
          { id: '3-2-1', label: 'Password' },
          { id: '3-2-2', label: 'Two-Factor Auth' },
        ],
      },
      { id: '3-3', label: 'Notifications' },
    ],
  },
  { id: '4', label: 'Help' },
]

let toastId = 0
function useToasts() {
  const [toasts, setToasts] = useState<ToastConfig[]>([])

  const addToast = (config: Omit<ToastConfig, 'id'>) => {
    const id = String(++toastId)
    setToasts((prev) => [...prev, { ...config, id }])
  }

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }

  return { toasts, addToast, removeToast }
}

function App() {
  // const [count, setCount] = useState(0)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { toasts, addToast, removeToast } = useToasts()

  return (
    <>
      <section className="app-components">
        <h2>UI Components</h2>

        <div className="app-component-block">
          <h3>Input</h3>
          <div className="app-inputs">
            <Input type="text" placeholder="Text input..." clearable />
            <Input type="password" placeholder="Password" clearable />
            <Input type="number" placeholder="Number" />
          </div>
        </div>

        <div className="app-component-block">
          <h3>Toast</h3>
          <div className="app-toast-buttons">
            <button onClick={() => addToast({ message: 'Success!', type: 'success' })}>
              Success
            </button>
            <button onClick={() => addToast({ message: 'Error occurred.', type: 'error' })}>
              Error
            </button>
            <button onClick={() => addToast({ message: 'Warning message.', type: 'warning' })}>
              Warning
            </button>
            <button onClick={() => addToast({ message: 'Info notification.', type: 'info' })}>
              Info
            </button>
          </div>
        </div>

        <div className="app-component-block">
          <h3>Sidebar Menu</h3>
          <button className="app-menu-button" onClick={() => setSidebarOpen(true)}>
            Open Menu
          </button>
        </div>
      </section>

      <ToastContainer toasts={toasts} onClose={removeToast} />

      <SidebarMenu
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        items={sidebarItems}
        title="Navigation"
      />
    </>
  )
}

export default App
