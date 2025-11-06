
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Pages
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

// About Pages
import Mission from "./pages/about/Mission";
import Leadership from "./pages/about/Leadership";
import History from "./pages/about/History";

// Adventures Pages
import UpcomingTrips from "./pages/adventures/UpcomingTrips";
import PastGalleries from "./pages/adventures/PastGalleries";
import TrailGuides from "./pages/adventures/TrailGuides";
import Backpacking from "./pages/adventures/Backpacking";

// Learn Pages
import Skills from "./pages/learn/Skills";
import Safety from "./pages/learn/Safety";
import Conservation from "./pages/learn/Conservation";

// Join Pages
import Membership from "./pages/join/Membership";
import SignUp from "./pages/join/SignUp";
import ParentResources from "./pages/join/ParentResources";

// Resources Pages
import Advocacy from "./pages/Resources/Advocacy";
import Stories from "./pages/Resources/Stories";

// Contact Page
import Contact from "./pages/Contact";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          
          {/* About Routes */}
          <Route path="/about/mission" element={<Mission />} />
          <Route path="/about/leadership" element={<Leadership />} />
          <Route path="/about/history" element={<History />} />
          
          {/* Adventure Routes */}
          <Route path="/adventures/upcoming" element={<UpcomingTrips />} />
          <Route path="/adventures/past" element={<PastGalleries />} />
          <Route path="/adventures/trails" element={<TrailGuides />} />
          <Route path="/adventures/backpacking" element={<Backpacking />} />
          
          {/* Learn Routes */}
          <Route path="/learn/skills" element={<Skills />} />
          <Route path="/learn/safety" element={<Safety />} />
          <Route path="/learn/conservation" element={<Conservation />} />
          
          {/* Join Routes */}
          <Route path="/join/membership" element={<Membership />} />
          <Route path="/join/signup" element={<SignUp />} />
          <Route path="/join/ParentResources" element={<ParentResources />} />
          
          {/* Resources Routes */}
          <Route path="/blog/advocacy" element={<Advocacy />} />
          <Route path="/blog/stories" element={<Stories />} />
          
          {/* Contact Route */}
          <Route path="/contact" element={<Contact />} />
          
          {/* Catch-all route for 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
