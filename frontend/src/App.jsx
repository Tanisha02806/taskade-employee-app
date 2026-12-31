import { BrowserRouter, Routes, Route } from 'react-router'
import Splash from './pages/auth/Splash'
import Login from './pages/auth/Login'
import { Forgot, LinkSent, Verify, NewPassword, Updated } from './pages/auth/Recovery'
import Home from './routes/Home'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<Forgot />} />
        <Route path="/link-sent" element={<LinkSent />} />
        <Route path="/verify-code" element={<Verify />} />
        <Route path="/new-password" element={<NewPassword />} />
        <Route path="/password-updated" element={<Updated />} />
        <Route path="/home" element={<Home />} />
      </Routes>
    </BrowserRouter>
  )
}