import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search as SearchIcon, Filter, X } from 'lucide-react';
import DoctorCard from '../components/DoctorCard';
import AISuggestionBox from '../components/AISuggestionBox';

export default function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [doctors, setDoctors] = useState([]);
  const [filteredDoctors, setFilteredDoctors] = useState([]);

  // Filters
  const [specialization, setSpecialization] = useState('');
  const [city, setCity] = useState('');
  const [consultationType, setConsultationType] = useState('');
  const [minRating, setMinRating] = useState(0);

  useEffect(() => {
    const stored = localStorage.getItem('doctors');
    if (stored) {
      setDoctors(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    let result = [...doctors];

    // Search query filter (matches name, specialization, or symptoms/bio informally)
    if (query) {
      const q = query.toLowerCase();
      result = result.filter(d =>
        d.name.toLowerCase().includes(q) ||
        d.specialization.toLowerCase().includes(q) ||
        d.city.toLowerCase().includes(q)
      );
    }

    // Exact filters
    if (specialization) {
      result = result.filter(d => d.specialization === specialization);
    }
    if (city) {
      result = result.filter(d => d.city === city);
    }
    if (consultationType) {
      result = result.filter(d => d.consultationType === consultationType);
    }
    if (minRating > 0) {
      result = result.filter(d => d.rating >= minRating);
    }

    setFilteredDoctors(result);
  }, [doctors, query, specialization, city, consultationType, minRating]);

  // Derived options for dropdowns
  const specializations = [...new Set(doctors.map(d => d.specialization))];
  const cities = [...new Set(doctors.map(d => d.city))];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearchParams(query ? { q: query } : {});
  };

  const applyAISuggestion = (suggestedSpecialization) => {
    // Find closest match or exact match from available specializations
    const match = specializations.find(s => s.toLowerCase().includes(suggestedSpecialization.toLowerCase()) || suggestedSpecialization.toLowerCase().includes(s.toLowerCase()));
    if (match) {
      setSpecialization(match);
      setQuery(''); // clear query so it doesn't conflict with exact filter
      setSearchParams({});
    }
  };

  const clearFilters = () => {
    setSpecialization('');
    setCity('');
    setConsultationType('');
    setMinRating(0);
    setQuery('');
    setSearchParams({});
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <div className="flex flex-col lg:flex-row gap-8">

        {/* Sidebar Filters */}
        <div className="w-full lg:w-1/4 space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 sticky top-24">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-lg flex items-center gap-2">
                <Filter className="w-5 h-5" /> Filters
              </h2>
              <button onClick={clearFilters} className="text-sm text-slate-500 hover:text-primary">
                Clear All
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Specialization</label>
                <select
                  value={specialization}
                  onChange={(e) => setSpecialization(e.target.value)}
                  className="w-full rounded-lg border-slate-200 bg-slate-50 p-2 text-sm focus:ring-primary focus:border-primary"
                >
                  <option value="">All Specializations</option>
                  {specializations.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">City</label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full rounded-lg border-slate-200 bg-slate-50 p-2 text-sm focus:ring-primary focus:border-primary"
                >
                  <option value="">All Cities</option>
                  {cities.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Consultation Type</label>
                <div className="flex gap-4 mt-2">
                  <label className="flex items-center text-sm">
                    <input type="radio" name="type" value="" checked={consultationType === ''} onChange={() => setConsultationType('')} className="text-primary focus:ring-primary" />
                    <span className="ml-2">All</span>
                  </label>
                  <label className="flex items-center text-sm">
                    <input type="radio" name="type" value="Online" checked={consultationType === 'Online'} onChange={() => setConsultationType('Online')} className="text-primary focus:ring-primary" />
                    <span className="ml-2">Online</span>
                  </label>
                  <label className="flex items-center text-sm">
                    <input type="radio" name="type" value="Physical" checked={consultationType === 'Physical'} onChange={() => setConsultationType('Physical')} className="text-primary focus:ring-primary" />
                    <span className="ml-2">Physical</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Minimum Rating</label>
                <input
                  type="range"
                  min="0" max="5" step="0.5"
                  value={minRating}
                  onChange={(e) => setMinRating(parseFloat(e.target.value))}
                  className="w-full accent-primary"
                />
                <div className="text-xs text-slate-500 mt-1 flex justify-between">
                  <span>Any</span>
                  <span>{minRating > 0 ? `${minRating} Stars` : ''}</span>
                  <span>5 Stars</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="w-full lg:w-3/4">
          <form onSubmit={handleSearchSubmit} className="mb-6 relative">
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Describe your symptoms, search specialization, or city..."
              className="w-full pl-12 pr-4 py-4 rounded-xl shadow-sm border border-slate-200 focus:outline-none focus:ring-2 focus:ring-secondary text-lg"
            />
            {query && (
              <button
                type="button"
                onClick={() => { setQuery(''); setSearchParams({}); }}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </form>

          {/* AI Suggestion Box */}
          <AISuggestionBox query={query} onSuggestionClick={applyAISuggestion} />

          {/* Results Info */}
          <div className="mb-4 text-slate-600 font-medium">
            Found {filteredDoctors.length} doctor{filteredDoctors.length !== 1 && 's'}
          </div>

          {/* Doctor Grid */}
          {filteredDoctors.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredDoctors.map(doctor => (
                <DoctorCard key={doctor.id} doctor={doctor} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-12 text-center text-slate-500">
              <SearchIcon className="w-12 h-12 mx-auto mb-4 text-slate-300" />
              <h3 className="text-lg font-bold text-slate-700 mb-1">No doctors found</h3>
              <p>Try adjusting your search or filters to find what you're looking for.</p>
              <button
                onClick={clearFilters}
                className="mt-4 text-primary font-semibold hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
