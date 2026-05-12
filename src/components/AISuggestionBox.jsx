import { useState, useEffect } from 'react';
import { Sparkles, AlertCircle } from 'lucide-react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { GEMINI_API_KEY, GEMINI_MODEL } from '../config';

export default function AISuggestionBox({ query, onSuggestionClick }) {
  const [suggestion, setSuggestion] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Basic heuristic: if query looks like symptoms (more than 1 word, or specific keywords)
    const isSymptomQuery = query && query.length > 3 && !['doctor', 'dr'].some(w => query.toLowerCase().includes(w));

    if (!isSymptomQuery) {
      setSuggestion(null);
      return;
    }

    const fetchSuggestion = async () => {
      setLoading(true);
      setError(null);
      try {
        const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
        const model = genAI.getGenerativeModel({ model: GEMINI_MODEL });

        const prompt = `Patient says: "${query}". What medical specialization should they see? Reply strictly in JSON format like this: {"specialization": "Specialization name", "reason": "One sentence reason", "urgency": "Low/Medium/High"}. Do not add any markdown formatting or extra text.`;

        const result = await model.generateContent(prompt);
        const responseText = result.response.text();

        // Clean up markdown block if API returns it despite instructions
        const cleanText = responseText.replace(/```json/gi, '').replace(/```/gi, '').trim();
        const parsed = JSON.parse(cleanText);
        setSuggestion(parsed);
      } catch (err) {
        console.error("AI Suggestion error:", err);
        setError("Could not generate AI suggestion.");
      } finally {
        setLoading(false);
      }
    };

    const timeoutId = setTimeout(() => {
      fetchSuggestion();
    }, 1000); // Debounce API calls

    return () => clearTimeout(timeoutId);
  }, [query]);

  if (!query || (!loading && !suggestion && !error)) return null;

  return (
    <div className="bg-gradient-to-r from-primary/5 to-secondary/10 rounded-xl p-6 border border-secondary/30 mb-6 animate-fade-in relative overflow-hidden">
      <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
        <Sparkles className="w-24 h-24 text-secondary" />
      </div>

      <div className="flex items-start gap-4">
        <div className="bg-secondary/20 p-3 rounded-lg text-secondary">
          <Sparkles className="w-6 h-6" />
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-lg text-primary flex items-center gap-2">
            AI Assistant Suggestion
          </h3>

          {loading ? (
            <div className="mt-2 flex items-center gap-2 text-slate-600">
              <div className="w-4 h-4 rounded-full border-2 border-secondary border-t-transparent animate-spin"></div>
              Analyzing your symptoms...
            </div>
          ) : error ? (
            <div className="mt-2 text-red-500 flex items-center gap-1 text-sm">
              <AlertCircle className="w-4 h-4" />
              {error}
            </div>
          ) : suggestion && (
            <div className="mt-2 space-y-3">
              <p className="text-slate-700">
                Based on your symptoms, we recommend seeing a <strong className="text-primary">{suggestion.specialization}</strong>.
              </p>
              <p className="text-sm text-slate-600 bg-white/50 p-3 rounded-lg border border-slate-200/50">
                <span className="font-semibold block mb-1">Reason:</span>
                {suggestion.reason}
              </p>
              <div className="flex items-center gap-4">
                <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                  suggestion.urgency === 'High' ? 'bg-red-100 text-red-700' :
                  suggestion.urgency === 'Medium' ? 'bg-amber-100 text-amber-700' :
                  'bg-green-100 text-green-700'
                }`}>
                  Urgency: {suggestion.urgency}
                </span>

                <button
                  onClick={() => onSuggestionClick(suggestion.specialization)}
                  className="text-sm text-secondary font-bold hover:underline"
                >
                  View {suggestion.specialization}s →
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
