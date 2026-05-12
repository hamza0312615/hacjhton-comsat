# MediConnect AI

MediConnect AI is a Smart Doctor Connect platform for Pakistan. It helps patients find the right doctor instantly using Google Gemini AI, offering a modern, responsive, and seamless experience.

## Features

- **AI-Powered Symptom Matcher**: Type your symptoms and let AI suggest the right medical specialization.
- **Smart Search & Filters**: Search doctors by name, specialization, city, and filter by rating or consultation type.
- **Doctor Profiles & Booking**: View detailed doctor profiles and book appointments seamlessly.
- **AI Auto-Responder**: If a doctor is busy, the AI assistant takes over to collect patient information.
- **Floating Chat Assistant**: A globally available medical assistant powered by Gemini AI.
- **Doctor Registration**: An easy form for new doctors to join the platform.
- **Appointments Management**: View and cancel your upcoming or past appointments.

## Tech Stack

- React
- Tailwind CSS
- React Router DOM
- Google Generative AI (Gemini)
- Lucide React (Icons)
- Vite

## How to Run Locally

1. **Clone the repository** (or download the source).
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Add your Gemini API Key**:
   The app uses a `config.js` file for the API key. Open `src/config.js` and add your Gemini API key:
   ```javascript
   export const GEMINI_API_KEY = "YOUR_GEMINI_API_KEY_HERE";
   export const GEMINI_MODEL = "gemini-1.5-flash"; // Or gemini-pro
   ```
4. **Start the development server**:
   ```bash
   npm run dev
   ```
5. Open your browser and navigate to `http://localhost:5173`.

## Deployment

This app is designed to be easily deployable on Vercel with one click. Since it uses `localStorage` for data persistence, no backend is required for the MVP.

1. Push your code to a GitHub repository.
2. Go to [Vercel.com](https://vercel.com) and log in.
3. Click "Add New Project" and import your GitHub repository.
4. Ensure the framework preset is "Vite".
5. Click **Deploy**.

*Note: For a production build, it's recommended to move the Gemini API key to environment variables (`.env`) and access it via `import.meta.env.VITE_GEMINI_API_KEY`.*
