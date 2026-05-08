import { AppProvider } from './context/AppContext'
import { ThemeProvider } from './context/ThemeContext'
import { Terminal } from './components/Terminal'

function AppContent() {
  return (
    <div className="app">
      <Terminal />
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </ThemeProvider>
  )
}
