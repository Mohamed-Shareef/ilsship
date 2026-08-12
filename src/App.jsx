import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import OurTeam from './pages/OurTeam.jsx'
import Careers from './pages/Careers.jsx'
import ShipAgencyLogistics from './pages/services/ShipAgencyLogistics.jsx'
import OperationalWorkflow from './pages/services/OperationalWorkflow.jsx'
import SubServiceDetail from './pages/services/SubServiceDetail.jsx'
import Contact from './pages/Contact.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/company/team" element={<OurTeam />} />
        <Route path="/company/careers" element={<Careers />} />
        <Route path="/services/ship-agency-logistics" element={<ShipAgencyLogistics />} />
        <Route path="/services/operational-workflow" element={<OperationalWorkflow />} />
        <Route path="/services/:parentSlug/:slug" element={<SubServiceDetail />} />
        <Route path="/contact" element={<Contact />} />
      </Route>
    </Routes>
  )
}
