import { useState, useEffect } from 'react';
import { Calendar as CalendarIcon } from 'lucide-react';
import AppointmentCard from '../components/AppointmentCard';

export default function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    const loadAppointments = () => {
      const stored = localStorage.getItem('appointments');
      if (stored) {
        setAppointments(JSON.parse(stored));
      }
    };

    loadAppointments();

    // Add event listener to re-render if another tab updates localStorage (optional)
    window.addEventListener('storage', loadAppointments);
    return () => window.removeEventListener('storage', loadAppointments);
  }, []);

  const handleCancel = (id) => {
    if (window.confirm("Are you sure you want to cancel this appointment?")) {
      const updated = appointments.filter(app => app.id !== id);
      localStorage.setItem('appointments', JSON.stringify(updated));
      setAppointments(updated);

      setShowToast('Appointment cancelled successfully');
      setTimeout(() => setShowToast(false), 3000);
    }
  };

  const upcoming = appointments.filter(a => new Date(`${a.date}T${a.time.replace(/ AM| PM/, ':00')}`) >= new Date());
  const past = appointments.filter(a => new Date(`${a.date}T${a.time.replace(/ AM| PM/, ':00')}`) < new Date());

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 animate-fade-in pb-24">

      {showToast && (
        <div className="fixed top-20 right-4 bg-red-500 text-white px-6 py-3 rounded-xl shadow-lg z-50 animate-slide-up flex items-center gap-2">
          {showToast}
        </div>
      )}

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">My Appointments</h1>
        <p className="text-slate-600 mt-2">Manage your upcoming and past consultations.</p>
      </div>

      <div className="space-y-8">

        {/* Upcoming */}
        <section>
          <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
            <CalendarIcon className="w-5 h-5 text-primary" /> Upcoming Appointments
          </h2>

          {upcoming.length > 0 ? (
            <div className="space-y-4">
              {upcoming.map(app => (
                <AppointmentCard key={app.id} appointment={app} onCancel={handleCancel} />
              ))}
            </div>
          ) : (
            <div className="bg-slate-50 border border-slate-100 border-dashed rounded-xl p-8 text-center text-slate-500">
              No upcoming appointments found.
            </div>
          )}
        </section>

        {/* Past (Informational, read-only mostly, but re-using card) */}
        {past.length > 0 && (
          <section className="opacity-70">
            <h2 className="text-xl font-bold text-slate-800 mb-4">Past Appointments</h2>
            <div className="space-y-4">
              {past.map(app => (
                <div key={app.id} className="pointer-events-none filter grayscale">
                   <AppointmentCard appointment={{...app, status: 'Completed'}} onCancel={() => {}} />
                </div>
              ))}
            </div>
          </section>
        )}

      </div>
    </div>
  );
}
