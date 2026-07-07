import { ThemeProvider } from "@/components/theme-provider"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import { SidebarLayout } from "@/components/navigation/SidebarLayout"
import { QuickExit } from "@/components/navigation/QuickExit"
import { DashboardPage } from "./pages/DashboardPage"
import { DetectPage } from "./pages/DetectPage"
import { EvidencePage } from "./pages/EvidencePage"
import { ChatPage } from "./pages/ChatPage"
import { SupportPage } from "./pages/SupportPage"

// Pages

export function App() {
  return (
    <ThemeProvider defaultTheme="light" storageKey="safenest-theme">
      <BrowserRouter>
        <SidebarLayout>
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/detect" element={<DetectPage />} />
            <Route path="/evidence" element={<EvidencePage />} />
            <Route path="/chat" element={<ChatPage />} />
            <Route path="/support" element={<SupportPage />} />
          </Routes>
        </SidebarLayout>
        {/* <QuickExit /> */}
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App
