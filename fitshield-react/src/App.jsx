import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import OnboardingPanel from './panels/onboarding/OnboardingPanel'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Routes>
          <Route path="/" element={<Navigate to="/onboarding" replace />} />
          <Route path="/onboarding" element={<OnboardingPanel />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
