import { useState } from 'react';
import { UserPlus, CheckCircle } from 'lucide-react';
import DoctorCard from '../components/DoctorCard';

export default function DoctorRegister() {
  const [formData, setFormData] = useState({
    name: '',
    specialization: 'General Physician',
    city: 'Karachi',
    consultationType: 'Online',
    experience: '',
    bio: ''
  });

  const [submittedDoctor, setSubmittedDoctor] = useState(null);

  const specializations = [
    'General Physician', 'Cardiologist', 'Dermatologist', 'Neurologist',
    'Orthopedic Specialist', 'Pediatrician', 'Psychiatrist', 'Dentist', 'Gynecologist'
  ];

  const cities = [
    'Karachi', 'Lahore', 'Islamabad', 'Rawalpindi', 'Peshawar',
    'Multan', 'Faisalabad', 'Quetta'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Create new doctor object
    const newDoctor = {
      ...formData,
      id: Date.now(),
      name: `Dr. ${formData.name.replace(/^Dr\.\s*/i, '')}`, // Ensure Dr. prefix
      experience: parseInt(formData.experience) || 0,
      rating: 5.0, // New doctors start with 5 stars
      available: true,
      avatar: formData.name.substring(0, 2).toUpperCase()
    };

    // Save to localStorage
    const existing = JSON.parse(localStorage.getItem('doctors') || '[]');
    localStorage.setItem('doctors', JSON.stringify([newDoctor, ...existing]));

    setSubmittedDoctor(newDoctor);
    // Reset form
    setFormData({
      name: '',
      specialization: 'General Physician',
      city: 'Karachi',
      consultationType: 'Online',
      experience: '',
      bio: ''
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 animate-fade-in">

      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-slate-900 mb-4">Join MediConnect AI</h1>
        <p className="text-lg text-slate-600">Register as a doctor and start connecting with patients across Pakistan.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">

        {submittedDoctor ? (
          <div className="text-center animate-slide-up space-y-6 py-8">
            <div className="mx-auto w-16 h-16 bg-green-100 text-green-500 rounded-full flex items-center justify-center">
              <CheckCircle className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Registration Successful!</h2>
              <p className="text-slate-600 mt-2">Welcome to the platform, {submittedDoctor.name}.</p>
            </div>

            <div className="max-w-md mx-auto text-left">
              <p className="text-sm font-semibold text-slate-500 mb-3 uppercase tracking-wider">Preview your profile card</p>
              <DoctorCard doctor={submittedDoctor} />
            </div>

            <button
              onClick={() => setSubmittedDoctor(null)}
              className="text-primary font-semibold hover:underline mt-4"
            >
              Register another doctor
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Ayesha Khan"
                  className="w-full rounded-lg border-slate-200 bg-slate-50 p-3 text-sm focus:ring-primary focus:border-primary"
                />
              </div>

              {/* Specialization */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Specialization</label>
                <select
                  name="specialization"
                  value={formData.specialization}
                  onChange={handleChange}
                  className="w-full rounded-lg border-slate-200 bg-slate-50 p-3 text-sm focus:ring-primary focus:border-primary"
                >
                  {specializations.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>

              {/* City */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">City</label>
                <select
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  className="w-full rounded-lg border-slate-200 bg-slate-50 p-3 text-sm focus:ring-primary focus:border-primary"
                >
                  {cities.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              {/* Consultation Type */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Consultation Type</label>
                <select
                  name="consultationType"
                  value={formData.consultationType}
                  onChange={handleChange}
                  className="w-full rounded-lg border-slate-200 bg-slate-50 p-3 text-sm focus:ring-primary focus:border-primary"
                >
                  <option value="Online">Online Only</option>
                  <option value="Physical">Physical Only</option>
                  <option value="Both">Both</option>
                </select>
              </div>

              {/* Experience */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Experience (Years)</label>
                <input
                  type="number"
                  name="experience"
                  required
                  min="0"
                  value={formData.experience}
                  onChange={handleChange}
                  placeholder="e.g. 5"
                  className="w-full rounded-lg border-slate-200 bg-slate-50 p-3 text-sm focus:ring-primary focus:border-primary"
                />
              </div>
            </div>

            {/* Bio */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Professional Bio</label>
              <textarea
                name="bio"
                required
                rows="4"
                value={formData.bio}
                onChange={handleChange}
                placeholder="Briefly describe your expertise, achievements, and approach to patient care..."
                className="w-full rounded-lg border-slate-200 bg-slate-50 p-3 text-sm focus:ring-primary focus:border-primary resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-primary hover:bg-primary-light text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-colors text-lg mt-8"
            >
              <UserPlus className="w-5 h-5" /> Register Profile
            </button>

          </form>
        )}

      </div>
    </div>
  );
}
