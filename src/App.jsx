import { BrowserRouter, Routes, Route } from "react-router-dom"
import { InvitationProvider } from "./context/InvitationContext"
import LandingPage from "./pages/LandingPage"
import SetupPage from "./pages/SetupPage"
import InvitePage from "./pages/InvitePage"
import RSVPReportPage from "./pages/RSVPReportPage"

export default function App() {
  return (
    <InvitationProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/setup" element={<SetupPage />} />
          <Route path="/invite" element={<InvitePage />} />
          <Route path="/rsvp-report" element={<RSVPReportPage />} />
        </Routes>
      </BrowserRouter>
    </InvitationProvider>
  )
}
