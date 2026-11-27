import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Placeholder from './pages/Placeholder'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/applications" element={<Placeholder title="My Applications" />} />
        <Route path="/kanban" element={<Placeholder title="Kanban Board" />} />
        <Route path="/calendar" element={<Placeholder title="Calendar" />} />
        <Route path="/interview-prep" element={<Placeholder title="Interview Prep" />} />
        <Route path="/resumes" element={<Placeholder title="Resume Vault" />} />
        <Route path="/analytics" element={<Placeholder title="Analytics" />} />
        <Route path="/settings" element={<Placeholder title="Settings" />} />
      </Route>
    </Routes>
  )
}