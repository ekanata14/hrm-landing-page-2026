import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import Layout from "./components/layout/Layout";
import Home from "./pages/Home";
import ActivityDetail from "./pages/ActivityDetail";
import AllActivities from "./pages/AllActivities";
import AllGallery from "./pages/AllGallery";
import GalleryDetail from "./pages/GalleryDetail";
import NotFound from "./pages/NotFound";
import Preloader from "./components/common/Preloader";
import PageTransition from "./components/common/PageTransition";

function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <ThemeProvider>
      {isLoading && <Preloader onComplete={() => setIsLoading(false)} />}

      <div
        className={`transition-opacity duration-700 ${isLoading ? "opacity-0" : "opacity-100"}`}
      >
        <Router>
          <Layout>
            <PageTransition>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/kegiatan" element={<AllActivities />} />
                <Route path="/kegiatan/:slug" element={<ActivityDetail />} />
                <Route path="/galeri" element={<AllGallery />} />
                <Route path="/galeri/:slug" element={<GalleryDetail />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </PageTransition>
          </Layout>
        </Router>
      </div>
    </ThemeProvider>
  );
}

export default App;
