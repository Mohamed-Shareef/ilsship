import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import OurTeam from './pages/OurTeam.jsx'
import Careers from './pages/Careers.jsx'
import ShipAgencyServices from './pages/services/ShipAgencyServices.jsx'
import CargoLogistics from './pages/services/CargoLogistics.jsx'
import MarineTechnicalServices from './pages/services/MarineTechnicalServices.jsx'
import MarineSupportServices from './pages/services/MarineSupportServices.jsx'
import SubServiceDetail from './pages/services/SubServiceDetail.jsx'
import Contact from './pages/Contact.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/company/team" element={<OurTeam />} />
        <Route path="/company/careers" element={<Careers />} />
        <Route path="/services/ship-agency-services" element={<ShipAgencyServices />} />
        <Route path="/services/cargo-logistics" element={<CargoLogistics />} />
        <Route path="/services/marine-technical-services" element={<MarineTechnicalServices />} />
        <Route path="/services/marine-support-services" element={<MarineSupportServices />} />
        <Route path="/services/:parentSlug/:slug" element={<SubServiceDetail />} />
        <Route path="/contact" element={<Contact />} />
      </Route>
    </Routes>
  )
}
