import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Homepage from '../pages/Homepage'
import Searchpage from '../pages/Searchpage'
import Subpage from '../pages/Subpage'
import CommunityPage from '../pages/communitypage'
import Blogpage from '../pages/Blogpage'
import TermsPage from '../pages/terms'

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/search" element={<Searchpage />} />
        <Route path="/subpage" element={<Subpage />} />
        <Route path="/community" element={<CommunityPage />} />
        <Route path="/blog" element={<Blogpage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/terms/:section" element={<TermsPage />} />
      </Routes>
    </Router>
  )
}
