import { Star, MapPin, Video, UserRound, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function DoctorCard({ doctor }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 hover:shadow-md transition-shadow duration-300 animate-fade-in group">
      <div className="flex items-start gap-4">
        {/* Avatar */}
        <div className="relative">
          <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xl font-bold">
            {doctor.avatar}
          </div>
          <span className={`absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-white ${doctor.available ? 'bg-green-500' : 'bg-red-500'}`} title={doctor.available ? 'Online' : 'Busy'}></span>
        </div>

        {/* Info */}
        <div className="flex-1">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-bold text-lg text-slate-900 group-hover:text-primary transition-colors">{doctor.name}</h3>
              <p className="text-secondary font-medium text-sm">{doctor.specialization}</p>
            </div>
            <div className="flex items-center gap-1 bg-amber-50 text-amber-600 px-2 py-1 rounded text-sm font-medium">
              <Star className="w-4 h-4 fill-current" />
              {doctor.rating}
            </div>
          </div>

          <div className="mt-3 space-y-2 text-sm text-slate-600">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              {doctor.city}
            </div>
            <div className="flex items-center gap-2">
              {doctor.consultationType === 'Online' ? <Video className="w-4 h-4" /> : <UserRound className="w-4 h-4" />}
              {doctor.consultationType} Consultation
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              {doctor.experience} Years Exp.
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 flex gap-3">
        <Link
          to={`/doctor/${doctor.id}`}
          className="flex-1 bg-primary text-white text-center py-2.5 rounded-lg font-medium hover:bg-primary-light transition-colors"
        >
          Book Now
        </Link>
        <Link
          to={`/doctor/${doctor.id}?chat=true`}
          className="flex-1 bg-white border border-primary text-primary text-center py-2.5 rounded-lg font-medium hover:bg-slate-50 transition-colors"
        >
          Chat
        </Link>
      </div>
    </div>
  );
}
