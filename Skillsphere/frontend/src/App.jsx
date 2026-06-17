import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Homepage from '../pages/Homepage'
import Searchpage from '../pages/Searchpage'
import Subpage from '../pages/Subpage'
import CommunityPage from '../pages/communitypage'
import Blogpage from '../pages/Blogpage'
import TermsPage from '../pages/terms'
import EventsPage from '../pages/events'
import SignupPage from '../pages/signup'
import SigninPage from '../pages/signin'
import Profile from '../pages/profile'
import PublicProfile from '../pages/PublicProfile'
import UserPage from '../pages/User_page'




export default function App() {
  return (
    <Router>

      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/search" element={<Searchpage />} />
        <Route path="/subpage" element={<Subpage />} />
        <Route path="/community" element={<CommunityPage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/signin" element={<SigninPage />} />
        <Route path="/profile/:username" element={<PublicProfile />} />
        <Route path="/profile" element={<Profile />} />
        
        <Route path="/blog" element={<Blogpage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/terms/:section" element={<TermsPage />} />
        <Route path="/test-users" element={<UserPage />} />
      </Routes>
    </Router>
  )
}
