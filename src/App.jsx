import { Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import Search from './pages/Search';
import DoctorProfile from './pages/DoctorProfile';
import DoctorRegister from './pages/DoctorRegister';
import Appointments from './pages/Appointments';
import ChatWidget from './components/ChatWidget';
import { initializeData } from './data/doctors';

function App() {
  useEffect(() => {
    initializeData();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Navbar />
      <main className="flex-grow pt-16">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/search" element={<Search />} />
          <Route path="/doctor/:id" element={<DoctorProfile />} />
          <Route path="/doctor-register" element={<DoctorRegister />} />
          <Route path="/appointments" element={<Appointments />} />
        </Routes>
      </main>
      <ChatWidget />
    </div>
  );
}

export default App;
