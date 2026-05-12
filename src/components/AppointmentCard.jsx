import { Calendar, Clock, User, X } from 'lucide-react';

export default function AppointmentCard({ appointment, onCancel }) {
  const isPending = appointment.status === 'Pending';

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-5 animate-fade-in flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
      <div className="flex-1 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-lg text-slate-900">Dr. {appointment.doctorName}</h3>
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${isPending ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'}`}>
            {appointment.status}
          </span>
        </div>

        <div className="flex flex-wrap gap-4 text-sm text-slate-600">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-primary" />
            {appointment.date}
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-primary" />
            {appointment.time}
          </div>
          <div className="flex items-center gap-1.5">
            <User className="w-4 h-4 text-primary" />
            {appointment.patientName}
          </div>
          <div className="flex items-center gap-1.5 bg-slate-100 px-2 py-0.5 rounded text-xs">
            {appointment.type}
          </div>
        </div>
      </div>

      <button
        onClick={() => onCancel(appointment.id)}
        className="flex items-center gap-1 text-red-500 hover:bg-red-50 px-3 py-2 rounded-lg transition-colors text-sm font-medium w-full md:w-auto justify-center"
      >
        <X className="w-4 h-4" />
        Cancel
      </button>
    </div>
  );
}
