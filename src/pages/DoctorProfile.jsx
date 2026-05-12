import { useState, useEffect } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { Star, MapPin, Video, UserRound, Clock, ArrowLeft } from 'lucide-react';
import BookingModal from '../components/BookingModal';
import ChatbotWidget from '../components/ChatbotWidget';

export default function DoctorProfile() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [doctor, setDoctor] = useState(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('doctors');
    if (stored) {
      const doctors = JSON.parse(stored);
      const doc = doctors.find(d => d.id.toString() === id);
      setDoctor(doc);
    }
  }, [id]);

  const handleBook = (appointmentData) => {
    const existing = JSON.parse(localStorage.getItem('appointments') || '[]');
    localStorage.setItem('appointments', JSON.stringify([...existing, appointmentData]));
    setIsBookingModalOpen(false);
    setShowToast('Appointment booked successfully!');
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleLeadSaved = (leadData) => {
    const leads = JSON.parse(localStorage.getItem('leads') || '[]');
    leads.push({
      doctorId: doctor.id,
      patientMessage: JSON.stringify(leadData),
      timestamp: new Date().toISOString()
    });
    localStorage.setItem('leads', JSON.stringify(leads));
  };

  if (!doctor) return <div className="text-center py-20">Loading...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in pb-24">

      {showToast && (
        <div className="fixed top-20 right-4 bg-green-500 text-white px-6 py-3 rounded-xl shadow-lg z-50 animate-slide-up flex items-center gap-2">
          <div className="w-2 h-2 bg-white rounded-full"></div>
          {showToast}
        </div>
      )}

      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-500 hover:text-primary mb-6">
        <ArrowLeft className="w-5 h-5" /> Back
      </button>

      <div className="flex flex-col lg:flex-row gap-8">

        {/* Profile details */}
        <div className="lg:w-1/3">
          <div className="glass rounded-2xl p-8 text-center border-t-4 border-t-primary">
            <div className="relative inline-block mb-4">
              <div className="w-32 h-32 rounded-full bg-primary/10 text-primary flex items-center justify-center text-4xl font-bold mx-auto border-4 border-white shadow-sm">
                {doctor.avatar}
              </div>
              <div className={`absolute bottom-2 right-2 w-6 h-6 rounded-full border-4 border-white ${doctor.available ? 'bg-green-500' : 'bg-red-500'}`} title={doctor.available ? 'Online' : 'Busy'}></div>
            </div>

            <h1 className="text-2xl font-bold text-slate-900 mb-1">{doctor.name}</h1>
            <p className="text-secondary font-medium text-lg mb-4">{doctor.specialization}</p>

            <div className="flex items-center justify-center gap-2 bg-amber-50 text-amber-600 px-3 py-1.5 rounded-full text-sm font-bold w-fit mx-auto mb-6">
              <Star className="w-4 h-4 fill-current" />
              {doctor.rating} Rating
            </div>

            <div className="space-y-4 text-left border-t border-slate-100 pt-6">
              <div className="flex items-center gap-3 text-slate-600">
                <div className="bg-slate-50 p-2 rounded-lg"><MapPin className="w-5 h-5 text-primary" /></div>
                <div><span className="block text-xs font-semibold text-slate-400">Location</span>{doctor.city}</div>
              </div>
              <div className="flex items-center gap-3 text-slate-600">
                <div className="bg-slate-50 p-2 rounded-lg"><Clock className="w-5 h-5 text-primary" /></div>
                <div><span className="block text-xs font-semibold text-slate-400">Experience</span>{doctor.experience} Years</div>
              </div>
              <div className="flex items-center gap-3 text-slate-600">
                <div className="bg-slate-50 p-2 rounded-lg">
                  {doctor.consultationType === 'Online' ? <Video className="w-5 h-5 text-primary" /> : <UserRound className="w-5 h-5 text-primary" />}
                </div>
                <div><span className="block text-xs font-semibold text-slate-400">Type</span>{doctor.consultationType}</div>
              </div>
            </div>

            <button
              onClick={() => setIsBookingModalOpen(true)}
              className="w-full bg-primary hover:bg-primary-light text-white font-bold py-3.5 rounded-xl mt-8 shadow-md transition-colors"
            >
              Book Appointment
            </button>
          </div>
        </div>

        {/* Bio & Chat */}
        <div className="lg:w-2/3 flex flex-col gap-8">

          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
            <h2 className="text-xl font-bold text-slate-900 mb-4">About Doctor</h2>
            <p className="text-slate-600 leading-relaxed text-lg">
              {doctor.bio}
            </p>
          </div>

          {/* Chat Interface */}
          <ChatbotWidget doctor={doctor} onLeadSaved={handleLeadSaved} />

        </div>
      </div>

      {isBookingModalOpen && (
        <BookingModal
          doctor={doctor}
          onClose={() => setIsBookingModalOpen(false)}
          onBook={handleBook}
        />
      )}
    </div>
  );
}
