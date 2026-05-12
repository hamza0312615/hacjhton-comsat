import { useState } from 'react';
import { Calendar, Clock, X, Video, UserRound } from 'lucide-react';

export default function BookingModal({ doctor, onClose, onBook }) {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [type, setType] = useState(doctor.consultationType === 'Online' || doctor.consultationType === 'Physical' ? doctor.consultationType : '');
  const [patientName, setPatientName] = useState('');

  const availableTimes = ['09:00 AM', '10:30 AM', '01:00 PM', '03:00 PM', '05:30 PM'];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!date || !time || !type || !patientName) return;

    onBook({
      doctorId: doctor.id,
      doctorName: doctor.name,
      patientName,
      date,
      time,
      type,
      status: 'Pending',
      id: Date.now().toString()
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-slide-up">

        <div className="bg-primary p-4 flex items-center justify-between text-white">
          <h2 className="font-bold text-lg">Book Appointment</h2>
          <button onClick={onClose} className="hover:bg-white/20 p-1 rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Patient Name</label>
            <input
              type="text"
              required
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              className="w-full rounded-lg border-slate-200 bg-slate-50 p-2.5 text-sm focus:ring-primary focus:border-primary"
              placeholder="Enter your full name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Consultation Type</label>
            <div className="grid grid-cols-2 gap-3">
              <label className={`flex items-center justify-center gap-2 border rounded-lg p-3 cursor-pointer transition-colors ${type === 'Online' ? 'border-primary bg-primary/5 text-primary font-medium' : 'border-slate-200 hover:border-primary/50 text-slate-600'}`}>
                <input type="radio" name="modal-type" value="Online" checked={type === 'Online'} onChange={() => setType('Online')} className="sr-only" />
                <Video className="w-4 h-4" /> Online
              </label>
              <label className={`flex items-center justify-center gap-2 border rounded-lg p-3 cursor-pointer transition-colors ${type === 'Physical' ? 'border-primary bg-primary/5 text-primary font-medium' : 'border-slate-200 hover:border-primary/50 text-slate-600'}`}>
                <input type="radio" name="modal-type" value="Physical" checked={type === 'Physical'} onChange={() => setType('Physical')} className="sr-only" />
                <UserRound className="w-4 h-4" /> Physical
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Date</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="w-full pl-10 rounded-lg border-slate-200 bg-slate-50 p-2.5 text-sm focus:ring-primary focus:border-primary"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Available Times</label>
            <div className="flex flex-wrap gap-2">
              {availableTimes.map(t => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTime(t)}
                  className={`px-3 py-2 rounded-lg border text-sm transition-colors ${time === t ? 'bg-primary text-white border-primary' : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-primary/50'}`}
                >
                  <Clock className="w-3 h-3 inline-block mr-1" />
                  {t}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={!date || !time || !type || !patientName}
            className="w-full bg-secondary hover:bg-secondary-light text-slate-900 font-bold py-3 rounded-xl mt-4 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Confirm Booking
          </button>
        </form>

      </div>
    </div>
  );
}
