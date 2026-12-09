import { Route, Routes } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import Home from "./pages/Home.jsx";
import SalesCrm from "./pages/SalesCrm.jsx";
import Erp from "./pages/Erp.jsx";
import Pulse from "./pages/Pulse.jsx";
import SoftwareFeatures from "./pages/SoftwareFeatures.jsx";
import CustomerPortal from "./pages/CustomerPortal.jsx";
import DreamLeads from "./pages/DreamLeads.jsx";
import LeadNow from "./pages/LeadNow.jsx";
import CommercialSales from "./pages/CommercialSales.jsx";
import DoorToDoor from "./pages/DoorToDoor.jsx";
import TermiteInspection from "./pages/TermiteInspection.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import RoutePlanning from "./pages/RoutePlanning.jsx";
import Dispatching from "./pages/Dispatching.jsx";
import Blogs from "./pages/Blogs.jsx";
import BlogPost from "./pages/BlogPost.jsx";
import { blogPosts } from "./data/blogPosts.js";
import Testimonials from "./pages/Testimonials.jsx";
import PrivacyPolicy from "./pages/PrivacyPolicy.jsx";
import TermsOfService from "./pages/TermsOfService.jsx";
import Faq from "./pages/Faq.jsx";
import Graphing from "./pages/Graphing.jsx";
import PeachtreeCustomerStory from "./pages/PeachtreeCustomerStory.jsx";
import PestPacAlternative from "./pages/PestPacAlternative.jsx";
import EvolveAlternative from "./pages/EvolveAlternative.jsx";
import NotFound from "./pages/NotFound.jsx";
import PestControlSoftwareLandingPage from "./pages/PestControlSoftwareLandingPage.jsx";
import PestWorldEvent from "./pages/PestWorldEvent.jsx";
import LeadNowHelp from "./pages/LeadNowHelp.jsx";
import LeadNowSwitch from "./pages/LeadNowSwitch.jsx";
import LeadNowUseCases from "./pages/LeadNowUseCases.jsx";
import LeadNowLearnMore from "./pages/LeadNowLearnMore.jsx";

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <main id="content">
        <Routes>
          <Route path="/leadnow/help" element={<LeadNowHelp />} />
          <Route path="/leadnow-help" element={<LeadNowHelp />} />
          <Route path="/leadnow/switch" element={<LeadNowSwitch />} />
          <Route path="/leadnow/use-cases" element={<LeadNowUseCases />} />
          <Route path="/leadnow-learn-more" element={<LeadNowLearnMore />} />
          <Route path="/events/pestworld-2026" element={<PestWorldEvent />} />
          <Route path="/lp/pest-control-software" element={<PestControlSoftwareLandingPage />} />
          <Route path="/" element={<Home />} />
          <Route path="/sales-crm" element={<SalesCrm />} />
          <Route path="/erp" element={<Erp />} />
          <Route path="/pulse" element={<Pulse />} />
          <Route path="/software-features" element={<SoftwareFeatures />} />
          <Route path="/customer-portal" element={<CustomerPortal />} />
          <Route path="/dream-leads" element={<DreamLeads />} />
          <Route path="/leadnow" element={<LeadNow />} />
          <Route path="/commercial-sales" element={<CommercialSales />} />
          <Route path="/door-to-door" element={<DoorToDoor />} />
          <Route path="/termite-inspection-report-software" element={<TermiteInspection />} />
          <Route path="/route-planning-and-optimization-software" element={<RoutePlanning />} />
          <Route path="/dispatching-and-scheduling-software" element={<Dispatching />} />
          <Route path="/about-us" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/testimonial" element={<Testimonials />} />
          <Route path="/privacy-policy-dream-service-software" element={<PrivacyPolicy />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/graphing" element={<Graphing />} />
          <Route path="/dream-peachtree-customer-story" element={<PeachtreeCustomerStory />} />
          <Route path="/pestpac-alternative" element={<PestPacAlternative />} />
          <Route path="/evolve-alternative" element={<EvolveAlternative />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/blogs/page/:page" element={<Blogs />} />
          {blogPosts.map((post) => (
            <Route
              key={post.slug}
              path={`/${post.slug}`}
              element={<BlogPost slug={post.slug} />}
            />
          ))}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
