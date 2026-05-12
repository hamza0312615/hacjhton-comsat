import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Shield, Clock, Award } from 'lucide-react';
import DoctorCard from '../components/DoctorCard';

export default function Landing() {
  const [featuredDoctors, setFeaturedDoctors] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const stored = localStorage.getItem('doctors');
    if (stored) {
      const allDoctors = JSON.parse(stored);
      // Get top 3 rated doctors
      setFeaturedDoctors(allDoctors.sort((a, b) => b.rating - a.rating).slice(0, 3));
    }
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    } else {
      navigate('/search');
    }
  };

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="bg-primary text-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center space-y-8 animate-slide-up">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Find the Right Doctor,<br />
            <span className="text-secondary">Instantly</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto">
            Book appointments with top verified doctors across Pakistan. Powered by AI to help you find the best care.
          </p>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto relative mt-8">
            <div className="relative flex items-center">
              <Search className="absolute left-4 text-slate-400 w-6 h-6" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search symptoms, specialization, or city..."
                className="w-full pl-12 pr-32 py-4 rounded-full text-slate-900 focus:outline-none focus:ring-2 focus:ring-secondary text-lg shadow-xl"
              />
              <button
                type="submit"
                className="absolute right-2 bg-secondary hover:bg-secondary-light text-slate-900 font-semibold px-6 py-2 rounded-full transition-colors"
              >
                Search
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Stats Row */}
      <section className="bg-white py-8 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 text-center">
            <div className="space-y-2">
              <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full mx-auto text-primary">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">500+</h3>
              <p className="text-slate-500 font-medium">Verified Doctors</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full mx-auto text-primary">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">20+</h3>
              <p className="text-slate-500 font-medium">Cities in Pakistan</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-center w-12 h-12 bg-secondary/20 rounded-full mx-auto text-secondary">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">AI-Powered</h3>
              <p className="text-slate-500 font-medium">Smart Match</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Doctors */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-2">Top Rated Specialists</h2>
            <p className="text-slate-600">Highly recommended doctors based on patient reviews.</p>
          </div>
          <Link to="/search" className="text-primary font-semibold hover:underline hidden md:block">
            View All Doctors →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredDoctors.map(doctor => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </div>

        <div className="mt-8 text-center md:hidden">
          <Link to="/search" className="text-primary font-semibold hover:underline">
            View All Doctors →
          </Link>
        </div>
      </section>
    </div>
  );
}
