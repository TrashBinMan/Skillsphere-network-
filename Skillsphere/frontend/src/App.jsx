import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Homepage from '../pages/Homepage'
import Searchpage from '../pages/Searchpage'
import Subpage from '../pages/Subpage'

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/search" element={<Searchpage />} />
        <Route path="/subpage" element={<Subpage />} />
      </Routes>
    </Router>
  )
}
