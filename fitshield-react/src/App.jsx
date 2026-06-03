import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from './layout/AppLayout'
import AdminReviewPanel from './panels/admin/AdminReviewPanel'
import FinalReviewPanel from './panels/admin-final/FinalReviewPanel'
import OnboardingPanel from './panels/onboarding/OnboardingPanel'
import OwnerMenuPanel from './panels/owner/OwnerMenuPanel'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Routes>
          <Route path="/" element={<AppLayout />}>
            <Route index element={<Navigate to="onboarding" replace />} />
            <Route path="onboarding" element={<OnboardingPanel />} />
            <Route path="admin/review/:jobId" element={<AdminReviewPanel />} />
            <Route path="admin/final/:jobId" element={<FinalReviewPanel />} />
            <Route path="dashboard/menu" element={<OwnerMenuPanel />} />
          </Route>
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
