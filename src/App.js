import './App.css';
import { Routes, Route } from 'react-router-dom';
import AppNavbar from './components/Navbar';

import Home from './components/Home';
import AboutUs from './components/AboutUs';
import ContactUs from './components/ContactUs';
import Feedback from './components/Feedback';
import GuestFooter from './components/GuestFooter';

function App() {
  return (
    <>
      <AppNavbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contactus" element={<ContactUs />} />
        <Route path="/feedback" element={<Feedback />} />

      </Routes>

      <GuestFooter/>
    </>
  );
}

export default App;