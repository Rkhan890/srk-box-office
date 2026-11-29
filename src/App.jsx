
import { useState } from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import MusicPlayer from "./components/MusicPlayer";
import Preloader from "./components/Preloader";

import Hero from "./sections/Hero";
import Filmography from "./sections/Filmography";
import Dashboard from "./sections/Dashboard";
import Analytics from "./sections/Analytics";
import Awards from "./sections/Awards";
import Records from "./sections/Records";
import Upcoming from "./sections/Upcoming";

import "./App.css";

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading && (
        <Preloader onComplete={() => setLoading(false)} />
      )}

      <div className="app">
        <Navbar />
        <MusicPlayer />

        <main>
          <Hero />
          <Filmography />
          <Dashboard />
          <Analytics />
          <Awards />
          <Records />
          <Upcoming />
        </main>

        <Footer />
      </div>
    </>
  );
}

export default App;
