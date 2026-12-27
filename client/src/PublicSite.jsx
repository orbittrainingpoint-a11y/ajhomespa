import { Routes, Route } from 'react-router-dom';
import { LinksProvider } from './components/LinksContext.jsx';
import { Header } from './components/Header.jsx';
import { Footer } from './components/Footer.jsx';
import { WhatsAppButton } from './components/WhatsAppButton.jsx';
import { BookingProvider } from './components/BookingContext.jsx';
import { ScrollToTop } from './components/ScrollToTop.jsx';
import { PageViewTracker } from './components/PageViewTracker.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Services from './pages/Services.jsx';
import ServiceDetail from './pages/ServiceDetail.jsx';
import RateList from './pages/RateList.jsx';
import Contact from './pages/Contact.jsx';
import Blog from './pages/Blog.jsx';
import BlogPost from './pages/BlogPost.jsx';
import LocationsHub from './pages/LocationsHub.jsx';
import LocationDetail from './pages/LocationDetail.jsx';
import CaseStudies from './pages/CaseStudies.jsx';
import CaseStudyDetail from './pages/CaseStudyDetail.jsx';

export default function PublicSite() {
  return (
    <LinksProvider>
      <BookingProvider>
        <ScrollToTop />
        <PageViewTracker />
        <div className="min-h-screen flex flex-col bg-linen text-ink">
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/services/:slug" element={<ServiceDetail />} />
              <Route path="/rate-list" element={<RateList />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="/areas" element={<LocationsHub />} />
              <Route path="/areas/:slug" element={<LocationDetail />} />
              <Route path="/case-studies" element={<CaseStudies />} />
              <Route path="/case-studies/:slug" element={<CaseStudyDetail />} />
            </Routes>
          </main>
          <Footer />
          <WhatsAppButton />
        </div>
      </BookingProvider>
    </LinksProvider>
  );
}
