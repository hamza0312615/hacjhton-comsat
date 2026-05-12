import { useState, useEffect, useRef } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { Star, MapPin, Video, UserRound, Clock, ArrowLeft, Send, Sparkles } from 'lucide-react';
import BookingModal from '../components/BookingModal';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { GEMINI_API_KEY, GEMINI_MODEL } from '../config';

export default function DoctorProfile() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [doctor, setDoctor] = useState(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [showToast, setShowToast] = useState(false);

  // Chat state
  const [isChatOpen, setIsChatOpen] = useState(searchParams.get('chat') === 'true');
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isAiTyping, setIsAiTyping] = useState(false);

  const chatEndRef = useRef(null);

  useEffect(() => {
    const stored = localStorage.getItem('doctors');
    if (stored) {
      const doctors = JSON.parse(stored);
      const doc = doctors.find(d => d.id.toString() === id);
      setDoctor(doc);

      if (doc && !doc.available && isChatOpen && messages.length === 0) {
        setMessages([{
          id: 1,
          sender: 'ai',
          text: `Dr. ${doc.name} is currently unavailable. I'm their AI assistant. May I have your name, contact number, and briefly describe your concern? Dr. ${doc.name} will follow up shortly.`
        }]);
      }
    }
  }, [id, isChatOpen]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleBook = (appointmentData) => {
    const existing = JSON.parse(localStorage.getItem('appointments') || '[]');
    localStorage.setItem('appointments', JSON.stringify([...existing, appointmentData]));
    setIsBookingModalOpen(false);
    setShowToast('Appointment booked successfully!');
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const userMsg = { id: Date.now(), sender: 'user', text: inputMessage };
    setMessages(prev => [...prev, userMsg]);
    setInputMessage('');

    if (!doctor.available) {
      setIsAiTyping(true);

      // Check if user provided info (basic heuristic)
      const hasNumbers = /\d/.test(userMsg.text);
      if (hasNumbers && userMsg.text.length > 15) {
        // Save lead
        const leads = JSON.parse(localStorage.getItem('leads') || '[]');
        leads.push({
          doctorId: doctor.id,
          patientMessage: userMsg.text,
          timestamp: new Date().toISOString()
        });
        localStorage.setItem('leads', JSON.stringify(leads));

        setTimeout(() => {
          setMessages(prev => [...prev, {
            id: Date.now(),
            sender: 'ai',
            text: "Thank you. I've recorded your information and sent it to the clinic. They will contact you soon."
          }]);
          setIsAiTyping(false);
          setShowToast('Information sent to clinic');
          setTimeout(() => setShowToast(false), 3000);
        }, 1000);
      } else {
        setTimeout(() => {
          setMessages(prev => [...prev, {
            id: Date.now(),
            sender: 'ai',
            text: "Could you please provide your contact number and a brief description of your problem so I can pass it to the doctor?"
          }]);
          setIsAiTyping(false);
        }, 1000);
      }
    } else {
      // Simulate doctor response if online
      setIsAiTyping(true);
      setTimeout(() => {
        setMessages(prev => [...prev, {
          id: Date.now(),
          sender: 'doctor',
          text: "Hello! I am currently online. How can I assist you today?"
        }]);
        setIsAiTyping(false);
      }, 1500);
    }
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
          <div id="chat-section" className="bg-white rounded-2xl shadow-sm border border-slate-100 flex flex-col flex-grow min-h-[400px] overflow-hidden">
            <div className="bg-slate-50 border-b border-slate-100 p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${doctor.available ? 'bg-green-500' : 'bg-red-500'}`}></div>
                <h3 className="font-bold text-slate-800">
                  Chat with {doctor.available ? doctor.name : 'AI Assistant'}
                </h3>
              </div>
              {!doctor.available && (
                <div className="flex items-center gap-1 text-xs bg-primary/10 text-primary px-2 py-1 rounded-full font-medium">
                  <Sparkles className="w-3 h-3" /> AI Active
                </div>
              )}
            </div>

            <div className="flex-grow p-4 overflow-y-auto space-y-4 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-slate-50/50">
              {messages.length === 0 ? (
                <div className="h-full flex items-center justify-center text-slate-400 flex-col gap-2">
                  <Send className="w-8 h-8 opacity-50" />
                  <p>Send a message to start chatting</p>
                </div>
              ) : (
                messages.map((msg) => (
                  <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] rounded-2xl px-4 py-2 shadow-sm ${
                      msg.sender === 'user'
                        ? 'bg-primary text-white rounded-tr-none'
                        : msg.sender === 'ai'
                        ? 'bg-gradient-to-r from-secondary/20 to-secondary/10 border border-secondary/30 text-slate-800 rounded-tl-none'
                        : 'bg-white border border-slate-100 text-slate-800 rounded-tl-none'
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                ))
              )}
              {isAiTyping && (
                <div className="flex justify-start">
                  <div className="bg-white border border-slate-100 rounded-2xl rounded-tl-none px-4 py-3 shadow-sm flex gap-1">
                    <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            <form onSubmit={handleSendMessage} className="p-4 bg-white border-t border-slate-100 flex gap-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Type your message..."
                className="flex-grow rounded-full border-slate-200 bg-slate-50 px-4 py-2 focus:ring-primary focus:border-primary"
              />
              <button
                type="submit"
                disabled={!inputMessage.trim()}
                className="bg-secondary hover:bg-secondary-light text-slate-900 w-10 h-10 rounded-full flex items-center justify-center transition-colors disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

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
