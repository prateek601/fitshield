import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import AdminReviewPanel from './panels/admin/AdminReviewPanel'
import OnboardingPanel from './panels/onboarding/OnboardingPanel'
import OwnerMenuPanel from './panels/owner/OwnerMenuPanel'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Routes>
          <Route path="/" element={<Navigate to="/onboarding" replace />} />
          <Route path="/onboarding" element={<OnboardingPanel />} />
          <Route path="/admin/review/:jobId" element={<AdminReviewPanel />} />
          <Route path="/dashboard/menu" element={<OwnerMenuPanel />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
