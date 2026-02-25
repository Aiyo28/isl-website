import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Design2 from './designs/Design2'
import Design3 from './designs/Design3'
import Design4 from './designs/Design4'
import Design5 from './designs/Design5'
import Design6 from './designs/Design6'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Design4 />} />
        <Route path="/1" element={<Design2 />} />
        <Route path="/2" element={<Design3 />} />
        <Route path="/3" element={<Design4 />} />
        <Route path="/4" element={<Design5 />} />
        <Route path="/5" element={<Design6 />} />
      </Routes>
    </BrowserRouter>
  )
}
