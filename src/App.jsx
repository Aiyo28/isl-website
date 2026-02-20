import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Design2 from './designs/Design2'
import Design3 from './designs/Design3'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/1" replace />} />
        <Route path="/1" element={<Design2 />} />
        <Route path="/2" element={<Design3 />} />
      </Routes>
    </BrowserRouter>
  )
}
