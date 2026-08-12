import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CustomCursor from './components/common/CustomCursor';
import PageTransition from './components/PageTransition';

// Lazy-loaded page components for optimal code splitting
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Skills = lazy(() => import('./pages/Skills'));
const Projects = lazy(() => import('./pages/Projects'));
const Articles = lazy(() => import('./pages/Articles'));
const CodingProfiles = lazy(() => import('./pages/CodingProfiles'));
const Contact = lazy(() => import('./pages/Contact'));

// Fallback Loading Spinner Component
const PageLoadingFallback = () => (
  <div className="loading-fallback" aria-label="Loading content">
    <div className="loading-spinner" />
  </div>
);

// Inner Animated Routes component to access useLocation hook
function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Suspense fallback={<PageLoadingFallback />}>
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={
              <PageTransition>
                <Home />
              </PageTransition>
            }
          />
          <Route
            path="/about"
            element={
              <PageTransition>
                <About />
              </PageTransition>
            }
          />
          <Route
            path="/skills"
            element={
              <PageTransition>
                <Skills />
              </PageTransition>
            }
          />
          <Route
            path="/projects"
            element={
              <PageTransition>
                <Projects />
              </PageTransition>
            }
          />
          <Route
            path="/articles"
            element={
              <PageTransition>
                <Articles />
              </PageTransition>
            }
          />
          <Route
            path="/coding-profiles"
            element={
              <PageTransition>
                <CodingProfiles />
              </PageTransition>
            }
          />
          <Route
            path="/contact"
            element={
              <PageTransition>
                <Contact />
              </PageTransition>
            }
          />
        </Routes>
      </Suspense>
    </AnimatePresence>
  );
}

function App() {
  return (
    <Router>
      <div className="app-container bg-grid" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <CustomCursor />
        <Navbar />
        <main style={{ flex: 1, paddingTop: '80px' }} role="main">
          <AnimatedRoutes />
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
