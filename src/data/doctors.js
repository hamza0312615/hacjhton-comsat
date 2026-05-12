export const initialDoctors = [
  {
    id: 1,
    name: "Dr. Ayesha Khan",
    specialization: "Dermatologist",
    city: "Karachi",
    consultationType: "Online",
    experience: 8,
    rating: 4.8,
    available: true,
    bio: "Specialist in skin conditions, acne, and anti-aging treatments with 8 years of experience.",
    avatar: "AK"
  },
  {
    id: 2,
    name: "Dr. Salman Ahmed",
    specialization: "Cardiologist",
    city: "Lahore",
    consultationType: "Physical",
    experience: 15,
    rating: 4.9,
    available: false,
    bio: "Experienced cardiologist specializing in heart failure and preventive cardiology.",
    avatar: "SA"
  },
  {
    id: 3,
    name: "Dr. Fatima Jinnah",
    specialization: "Pediatrician",
    city: "Islamabad",
    consultationType: "Online",
    experience: 12,
    rating: 4.7,
    available: true,
    bio: "Dedicated to providing compassionate care for infants, children, and adolescents.",
    avatar: "FJ"
  },
  {
    id: 4,
    name: "Dr. Omar Farooq",
    specialization: "Neurologist",
    city: "Rawalpindi",
    consultationType: "Physical",
    experience: 20,
    rating: 5.0,
    available: true,
    bio: "Expert in treating complex neurological disorders including epilepsy and migraines.",
    avatar: "OF"
  },
  {
    id: 5,
    name: "Dr. Zainab Tariq",
    specialization: "Orthopedic Specialist",
    city: "Peshawar",
    consultationType: "Physical",
    experience: 10,
    rating: 4.6,
    available: false,
    bio: "Specializes in joint replacements, sports injuries, and complex fractures.",
    avatar: "ZT"
  },
  {
    id: 6,
    name: "Dr. Bilal Qureshi",
    specialization: "General Physician",
    city: "Multan",
    consultationType: "Online",
    experience: 5,
    rating: 4.5,
    available: true,
    bio: "Provides comprehensive primary care and management of chronic diseases.",
    avatar: "BQ"
  },
  {
    id: 7,
    name: "Dr. Sana Mehmood",
    specialization: "Psychiatrist",
    city: "Karachi",
    consultationType: "Online",
    experience: 14,
    rating: 4.9,
    available: true,
    bio: "Compassionate mental health professional specializing in anxiety, depression, and trauma.",
    avatar: "SM"
  },
  {
    id: 8,
    name: "Dr. Imran Ali",
    specialization: "Cardiologist",
    city: "Islamabad",
    consultationType: "Physical",
    experience: 22,
    rating: 4.8,
    available: true,
    bio: "Interventional cardiologist with expertise in angioplasty and stenting.",
    avatar: "IA"
  },
  {
    id: 9,
    name: "Dr. Nida Raza",
    specialization: "Dermatologist",
    city: "Lahore",
    consultationType: "Physical",
    experience: 6,
    rating: 4.4,
    available: false,
    bio: "Focuses on cosmetic dermatology and laser treatments.",
    avatar: "NR"
  },
  {
    id: 10,
    name: "Dr. Kamran Shah",
    specialization: "Orthopedic Specialist",
    city: "Karachi",
    consultationType: "Online",
    experience: 18,
    rating: 4.7,
    available: true,
    bio: "Renowned expert in spine surgery and back pain management.",
    avatar: "KS"
  },
  {
    id: 11,
    name: "Dr. Hira Naveed",
    specialization: "Pediatrician",
    city: "Peshawar",
    consultationType: "Physical",
    experience: 9,
    rating: 4.8,
    available: true,
    bio: "Special interest in pediatric allergies and asthma management.",
    avatar: "HN"
  },
  {
    id: 12,
    name: "Dr. Usman Beg",
    specialization: "Neurologist",
    city: "Lahore",
    consultationType: "Online",
    experience: 11,
    rating: 4.6,
    available: false,
    bio: "Specializes in stroke rehabilitation and movement disorders like Parkinson's.",
    avatar: "UB"
  },
  {
    id: 13,
    name: "Dr. Maria Hassan",
    specialization: "General Physician",
    city: "Islamabad",
    consultationType: "Physical",
    experience: 7,
    rating: 4.5,
    available: true,
    bio: "Family medicine practitioner focusing on holistic health and wellness.",
    avatar: "MH"
  },
  {
    id: 14,
    name: "Dr. Tariq Jamil",
    specialization: "Cardiologist",
    city: "Multan",
    consultationType: "Online",
    experience: 25,
    rating: 4.9,
    available: true,
    bio: "Senior consultant with decades of experience in complex cardiovascular cases.",
    avatar: "TJ"
  },
  {
    id: 15,
    name: "Dr. Zoya Malik",
    specialization: "Dermatologist",
    city: "Rawalpindi",
    consultationType: "Physical",
    experience: 4,
    rating: 4.3,
    available: true,
    bio: "Passionate about pediatric dermatology and treating rare skin conditions.",
    avatar: "ZM"
  }
];

// Initialize localStorage if empty
export const initializeData = () => {
  if (!localStorage.getItem('doctors')) {
    localStorage.setItem('doctors', JSON.stringify(initialDoctors));
  }
  if (!localStorage.getItem('appointments')) {
    localStorage.setItem('appointments', JSON.stringify([]));
  }
  if (!localStorage.getItem('leads')) {
    localStorage.setItem('leads', JSON.stringify([]));
  }
};
