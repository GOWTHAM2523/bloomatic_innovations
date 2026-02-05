import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import Home from './components/Pages/Home';
import Services from './components/Pages/Services';
import Preloader from './components/Layout/Preloader';

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="App">
      <Preloader onFinish={() => setLoading(false)} />
      <>
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
          </Routes>
        </main>
        <Footer />
      </>
    </div>
  );
}

export default App;
