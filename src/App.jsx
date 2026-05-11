import { BrowserRouter, Routes, Route, useParams } from "react-router-dom"
import { InvitationProvider } from "./context/InvitationContext"
import LandingPage from "./pages/LandingPage"
import SetupPage from "./pages/SetupPage"
import InvitePage from "./pages/InvitePage"
import RSVPReportPage from "./pages/RSVPReportPage"

function InvitePageWrapper() {
  const { clientId } = useParams()
  return (
    <InvitationProvider clientId={clientId}>
      <InvitePage />
    </InvitationProvider>
  )
}

function RSVPReportWrapper() {
  const { clientId } = useParams()
  return (
    <InvitationProvider clientId={clientId}>
      <RSVPReportPage />
    </InvitationProvider>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/setup" element={<SetupPage />} />
        <Route path="/invite/:clientId" element={<InvitePageWrapper />} />
        <Route path="/rsvp-report/:clientId" element={<RSVPReportWrapper />} />
      </Routes>
    </BrowserRouter>
  )
}
