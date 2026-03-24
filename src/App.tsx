import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import TierList from './components/TierList'
import { Builder, StudyHall } from './pages/Placeholders'
import Items from './pages/Items'
import Augments from './pages/Augments'
import Admin from './admin/Admin'
import compData from './data/comps.json'
import './index.css'

function App() {
  const { patch, last_updated } = compData;

  return (
    <div className="App w-full h-full">
      <Routes>
        {/* Admin panel - has its own layout */}
        <Route path="/admin/*" element={<Admin />} />

        {/* Main site with shared layout */}
        <Route path="/*" element={
          <Layout patch={patch} lastUpdated={last_updated}>
            <Routes>
              <Route path="/" element={<TierList />} />
              <Route path="/builder" element={<Builder />} />
              <Route path="/items" element={<Items />} />
              <Route path="/augments" element={<Augments />} />
              <Route path="/study" element={<StudyHall />} />
            </Routes>
          </Layout>
        } />
      </Routes>
    </div>
  )
}

export default App
