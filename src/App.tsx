/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Stethoscope, 
  User, 
  Globe, 
  Phone, 
  Activity, 
  CreditCard, 
  Video, 
  Calendar, 
  MessageSquare, 
  Mail, 
  CheckCircle,
  ChevronRight,
  ArrowLeft,
  Heart,
  ShieldCheck,
  LayoutDashboard,
  DollarSign,
  ExternalLink,
  Mic,
  MicOff,
  VideoOff,
  X,
  Maximize2
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Constants & Data ---

const COUNTRIES = [
  "Afghanistan", "Albania", "Algeria", "Andorra", "Angola", "Antigua and Barbuda", "Argentina", "Armenia", "Australia", "Austria", "Azerbaijan",
  "Bahamas", "Bahrain", "Bangladesh", "Barbados", "Belarus", "Belgium", "Belize", "Benin", "Bhutan", "Bolivia", "Bosnia and Herzegovina", "Botswana", "Brazil", "Brunei", "Bulgaria", "Burkina Faso", "Burundi",
  "Cabo Verde", "Cambodia", "Cameroon", "Canada", "Central African Republic", "Chad", "Chile", "China", "Colombia", "Comoros", "Congo", "Costa Rica", "Croatia", "Cuba", "Cyprus", "Czech Republic",
  "Denmark", "Djibouti", "Dominica", "Dominican Republic",
  "Ecuador", "Egypt", "El Salvador", "Equatorial Guinea", "Eritrea", "Estonia", "Eswatini", "Ethiopia",
  "Fiji", "Finland", "France",
  "Gabon", "Gambia", "Georgia", "Germany", "Ghana", "Greece", "Grenada", "Guatemala", "Guinea", "Guinea-Bissau", "Guyana",
  "Haiti", "Honduras", "Hungary",
  "Iceland", "India", "Indonesia", "Iran", "Iraq", "Ireland", "Israel", "Italy", "Ivory Coast",
  "Jamaica", "Japan", "Jordan",
  "Kazakhstan", "Kenya", "Kiribati", "Kuwait", "Kyrgyzstan",
  "Laos", "Latvia", "Lebanon", "Lesotho", "Liberia", "Libya", "Liechtenstein", "Lithuania", "Luxembourg",
  "Madagascar", "Malawi", "Malaysia", "Maldives", "Mali", "Malta", "Marshall Islands", "Mauritania", "Mauritius", "Mexico", "Micronesia", "Moldova", "Monaco", "Mongolia", "Montenegro", "Morocco", "Mozambique", "Myanmar",
  "Namibia", "Nauru", "Nepal", "Netherlands", "New Zealand", "Nicaragua", "Niger", "Nigeria", "North Korea", "North Macedonia", "Norway",
  "Oman",
  "Pakistan", "Palau", "Palestine", "Panama", "Papua New Guinea", "Paraguay", "Peru", "Philippines", "Poland", "Portugal",
  "Qatar",
  "Romania", "Russia", "Rwanda",
  "Saint Kitts and Nevis", "Saint Lucia", "Saint Vincent and the Grenadines", "Samoa", "San Marino", "Sao Tome and Principe", "Saudi Arabia", "Senegal", "Serbia", "Seychelles", "Sierra Leone", "Singapore", "Slovakia", "Slovenia", "Solomon Islands", "Somalia", "South Africa", "South Korea", "South Sudan", "Spain", "Sri Lanka", "Sudan", "Suriname", "Sweden", "Switzerland", "Syria",
  "Taiwan", "Tajikistan", "Tanzania", "Thailand", "Timor-Leste", "Togo", "Tonga", "Trinidad and Tobago", "Tunisia", "Turkey", "Turkmenistan", "Tuvalu",
  "Uganda", "Ukraine", "United Arab Emirates", "United Kingdom", "United States", "Uruguay", "Uzbekistan",
  "Vanuatu", "Vatican City", "Venezuela", "Vietnam",
  "Yemen",
  "Zambia", "Zimbabwe"
].sort();

const SYMPTOMS = [
  "Abdominal Pain", "Acid Reflux", "Anxiety", "Back Pain", "Bloating", "Blood in Stool", "Blood in Urine", "Blurred Vision", "Body Aches", "Breast Pain", "Bruising", 
  "Chest Pain", "Chills", "Chronic Pain", "Cold Sores", "Confusion", "Constipation", "Cough (Dry)", "Cough (Productive)", 
  "Depression", "Diarrhea", "Difficulty Swallowing", "Dizziness", "Double Vision", "Dry Eyes", "Dry Mouth", "Dry Skin", 
  "Earache", "Excessive Sweating", "Excessive Thirst", "Eye Redness", 
  "Fainting", "Fatigue", "Fever", "Frequent Urination", 
  "Hair Loss", "Hallucinations", "Headache", "Hearing Loss", "Heart Palpitations", "Heartburn", "Hives", "Hoarseness", 
  "Incontinence", "Indigestion", "Insomnia", "Irritability", "Itching", 
  "Joint Pain", "Joint Stiffness", "Joint Swelling", 
  "Knee Pain", 
  "Leg Cramps", "Leg Swelling", "Loss of Appetite", "Loss of Balance", "Loss of Consciousness", "Loss of Smell", "Loss of Taste", "Lower Back Pain", 
  "Memory Loss", "Menstrual Cramps", "Mood Swings", "Muscle Spasms", "Muscle Weakness", 
  "Nasal Congestion", "Nausea", "Neck Pain", "Night Sweats", "Nosebleed", "Numbness", 
  "Painful Urination", "Pelvic Pain", "Poor Circulation", "Post-nasal Drip", 
  "Rash", "Rectal Bleeding", "Ringing in Ears (Tinnitus)", "Runny Nose", 
  "Seizures", "Shortness of Breath", "Shoulder Pain", "Sinus Pressure", "Skin Discoloration", "Skin Lesions", "Sleep Apnea", "Sneezing", "Sore Throat", "Stiff Neck", "Stomach Cramps", "Suicidal Thoughts", 
  "Tremors", 
  "Urgent Urination", 
  "Vaginal Bleeding", "Vaginal Discharge", "Vaginal Itching", "Vertigo", "Vomiting", 
  "Weight Gain (Unexplained)", "Weight Loss (Unexplained)", "Wheezing", "Wrist Pain"
].sort();

const DOCTORS_BY_COUNTRY: Record<string, Array<{ name: string, specialty: string }>> = {
  "France": [
    { name: "Dr. Jean Dupont", specialty: "General Practitioner" },
    { name: "Dr. Marie Curie", specialty: "Pediatrician" },
    { name: "Dr. Luc Besson", specialty: "Cardiologist" }
  ],
  "Switzerland": [
    { name: "Dr. Hans Müller", specialty: "Cardiologist" },
    { name: "Dr. Heidi Weber", specialty: "Dermatologist" },
    { name: "Dr. Stefan Zweig", specialty: "Psychiatrist" }
  ],
  "United Kingdom": [
    { name: "Dr. James Smith", specialty: "Internal Medicine" },
    { name: "Dr. Sarah Jones", specialty: "Neurologist" },
    { name: "Dr. Emma Watson", specialty: "Endocrinologist" }
  ],
  "Senegal": [
    { name: "Dr. Amadou Diallo", specialty: "Infectious Diseases" },
    { name: "Dr. Fatou Sow", specialty: "Gynecologist" },
    { name: "Dr. Ousmane Sembène", specialty: "Oncologist" }
  ],
  "United States": [
    { name: "Dr. Robert Wilson", specialty: "Emergency Medicine" },
    { name: "Dr. Lisa Brown", specialty: "Psychiatrist" },
    { name: "Dr. Michael Jordan", specialty: "Orthopedic Surgeon" }
  ],
  "Canada": [
    { name: "Dr. David Suzuki", specialty: "Environmental Health" },
    { name: "Dr. Margaret Atwood", specialty: "Geriatrician" }
  ],
  "Germany": [
    { name: "Dr. Angela Merkel", specialty: "Public Health" },
    { name: "Dr. Albert Einstein", specialty: "Radiologist" }
  ],
  "Japan": [
    { name: "Dr. Akira Kurosawa", specialty: "Ophthalmologist" },
    { name: "Dr. Haruki Murakami", specialty: "Sleep Specialist" }
  ],
  "Brazil": [
    { name: "Dr. Paulo Coelho", specialty: "Holistic Medicine" },
    { name: "Dr. Gisele Bündchen", specialty: "Nutritionist" }
  ]
};

// Default doctors for countries not explicitly listed
const DEFAULT_DOCTORS = [
  { name: "Dr. Alex Global", specialty: "Telemedicine Specialist" },
  { name: "Dr. Sam World", specialty: "Family Medicine" }
];

// --- Components ---

const StepIndicator = ({ currentStep }: { currentStep: number }) => {
  return (
    <div className="flex justify-center space-x-2 mb-8">
      {[1, 2, 3, 4].map((step) => (
        <div 
          key={step}
          className={cn(
            "h-1.5 w-8 rounded-full transition-all duration-300",
            step <= currentStep ? "bg-emerald-600" : "bg-emerald-100"
          )}
        />
      ))}
    </div>
  );
};

const VideoCallModal = ({ isOpen, onClose, doctorName }: { isOpen: boolean, onClose: () => void, doctorName: string }) => {
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const [stream, setStream] = React.useState<MediaStream | null>(null);
  const [isMuted, setIsMuted] = React.useState(false);
  const [isVideoOff, setIsVideoOff] = React.useState(false);

  React.useEffect(() => {
    if (isOpen) {
      navigator.mediaDevices.getUserMedia({ video: true, audio: true })
        .then(s => {
          setStream(s);
          if (videoRef.current) {
            videoRef.current.srcObject = s;
          }
        })
        .catch(err => {
          console.error("Error accessing media devices:", err);
          alert("Could not access camera or microphone. Please check permissions.");
          onClose();
        });
    } else {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
        setStream(null);
      }
    }

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [isOpen]);

  const toggleMute = () => {
    if (stream) {
      stream.getAudioTracks().forEach(track => track.enabled = !track.enabled);
      setIsMuted(!isMuted);
    }
  };

  const toggleVideo = () => {
    if (stream) {
      stream.getVideoTracks().forEach(track => track.enabled = !track.enabled);
      setIsVideoOff(!isVideoOff);
    }
  };

  if (!isOpen) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-slate-900 flex flex-col items-center justify-center p-4"
    >
      <div className="relative w-full max-w-4xl aspect-video bg-slate-800 rounded-3xl overflow-hidden shadow-2xl border border-slate-700">
        {/* Doctor Placeholder (Simulated) */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500">
          <div className="w-32 h-32 bg-slate-700 rounded-full flex items-center justify-center mb-4">
            <User size={64} />
          </div>
          <p className="text-xl font-serif italic">{doctorName}</p>
          <p className="text-sm">Connecting to secure server...</p>
        </div>

        {/* Patient Video (Self View) */}
        <div className="absolute bottom-6 right-6 w-48 aspect-video bg-black rounded-2xl overflow-hidden border-2 border-emerald-500 shadow-xl z-10">
          {isVideoOff ? (
            <div className="w-full h-full flex items-center justify-center bg-slate-900 text-slate-500">
              <VideoOff size={24} />
            </div>
          ) : (
            <video 
              ref={videoRef} 
              autoPlay 
              playsInline 
              muted 
              className="w-full h-full object-cover mirror"
            />
          )}
        </div>

        {/* Controls Overlay */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 z-20">
          <button 
            onClick={toggleMute}
            className={cn(
              "w-14 h-14 rounded-full flex items-center justify-center transition-all",
              isMuted ? "bg-red-500 text-white" : "bg-white/10 text-white backdrop-blur-md hover:bg-white/20"
            )}
          >
            {isMuted ? <MicOff size={24} /> : <Mic size={24} />}
          </button>
          <button 
            onClick={toggleVideo}
            className={cn(
              "w-14 h-14 rounded-full flex items-center justify-center transition-all",
              isVideoOff ? "bg-red-500 text-white" : "bg-white/10 text-white backdrop-blur-md hover:bg-white/20"
            )}
          >
            {isVideoOff ? <VideoOff size={24} /> : <Video size={24} />}
          </button>
          <button 
            onClick={onClose}
            className="w-14 h-14 rounded-full bg-red-600 text-white flex items-center justify-center hover:bg-red-700 transition-all shadow-lg shadow-red-900/20"
          >
            <Phone size={24} className="rotate-[135deg]" />
          </button>
        </div>

        {/* Top Bar */}
        <div className="absolute top-8 left-8 right-8 flex justify-between items-center z-20">
          <div className="flex items-center gap-3 bg-black/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
            <span className="text-white text-xs font-bold uppercase tracking-widest">Live Consultation</span>
          </div>
          <button onClick={onClose} className="text-white/50 hover:text-white transition-colors">
            <Maximize2 size={24} />
          </button>
        </div>
      </div>
      
      <p className="mt-6 text-slate-400 text-sm flex items-center gap-2">
        <ShieldCheck size={16} className="text-emerald-500" />
        End-to-end encrypted secure connection
      </p>
    </motion.div>
  );
};

export default function App() {
  const [step, setStep] = useState(0); // 0: AI Responder Intro
  const [consultationId, setConsultationId] = useState<number | null>(null);
  const [showInfoForm, setShowInfoForm] = useState(false);
  const [showMotifForm, setShowMotifForm] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    age: '',
    country: '',
    phone: '',
    motif: '',
    symptoms: [] as string[]
  });
  const [selectedDoctorCountry, setSelectedDoctorCountry] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState<{ name: string, specialty: string } | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isVideoCallActive, setIsVideoCallActive] = useState(false);
  const [aiResponse, setAiResponse] = useState("Hello, I am your medical responder. How can I help you today?");
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [chatHistory, setChatHistory] = useState<Array<{ role: 'user' | 'ai', text: string }>>([
    { role: 'ai', text: "Hello, I am your medical responder. How can I help you today?" }
  ]);

  // --- Handlers ---

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = chatInput;
    setChatInput("");
    setChatHistory(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsAiLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg })
      });
      const data = await response.json();
      setChatHistory(prev => [...prev, { role: 'ai', text: data.reply }]);
    } catch (err) {
      console.error("Chat failed", err);
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleIntakeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/consultations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to submit intake');
      }
      const data = await response.json();
      setConsultationId(data.id);
      setStep(2);
    } catch (err: any) {
      console.error("Failed to submit intake:", err);
      alert(`Error: ${err.message}`);
    }
  };

  const handlePayment = async (method: string) => {
    // Simulate payment processing
    if (!consultationId) {
      alert("Consultation ID missing. Please restart.");
      return;
    }
    
    try {
      const response = await fetch(`/api/consultations/${consultationId}/payment`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'paid' })
      });
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Payment update failed');
      }
      setStep(3);
    } catch (err: any) {
      console.error("Payment failed:", err);
      alert(`Payment Error: ${err.message}`);
    }
  };

  const handleDoctorSelect = async (doctor: { name: string, specialty: string }) => {
    if (!consultationId) {
      alert("Consultation ID missing. Please restart.");
      return;
    }
    setSelectedDoctor(doctor);
    try {
      const response = await fetch(`/api/consultations/${consultationId}/doctor`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ doctorCountry: selectedDoctorCountry, doctorName: doctor.name })
      });
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to select doctor');
      }
      setStep(4);
    } catch (err: any) {
      console.error("Failed to select doctor:", err);
      alert(`Doctor Selection Error: ${err.message}`);
    }
  };

  const toggleSymptom = (symptom: string) => {
    setFormData(prev => ({
      ...prev,
      symptoms: prev.symptoms.includes(symptom) 
        ? prev.symptoms.filter(s => s !== symptom)
        : [...prev.symptoms, symptom]
    }));
  };

  // --- Views ---

  if (isAdmin) return <AdminDashboard onBack={() => setIsAdmin(false)} />;

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-slate-900 font-sans selection:bg-emerald-100">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md border-b border-emerald-100 z-50">
        <div className="max-w-5xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setStep(1)}>
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-200">
              <Stethoscope size={24} />
            </div>
            <h1 className="text-xl font-semibold tracking-tight text-emerald-950">Les Correspondants</h1>
          </div>
          <button 
            onClick={() => setIsAdmin(true)}
            className="text-sm font-medium text-emerald-700 hover:text-emerald-900 transition-colors flex items-center gap-2"
          >
            <LayoutDashboard size={18} />
            Admin
          </button>
        </div>
      </header>

      <main className="pt-32 pb-20 px-6 max-w-3xl mx-auto">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div 
              key="step0"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              <div className="bg-emerald-900 text-white p-8 rounded-[2.5rem] shadow-2xl shadow-emerald-200 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-800/50 rounded-full -mr-32 -mt-32 blur-3xl" />
                <div className="relative z-10 space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/20">
                      <MessageSquare size={24} className="text-emerald-300" />
                    </div>
                    <h2 className="text-2xl font-serif italic">Medical Responder</h2>
                  </div>
                  
                  <div className="bg-black/20 rounded-3xl p-6 h-64 overflow-y-auto space-y-4 custom-scrollbar">
                    {chatHistory.map((msg, i) => (
                      <div key={i} className={cn(
                        "flex",
                        msg.role === 'user' ? "justify-end" : "justify-start"
                      )}>
                        <div className={cn(
                          "max-w-[80%] p-4 rounded-2xl text-sm",
                          msg.role === 'user' ? "bg-emerald-600 text-white" : "bg-white/10 text-emerald-50 border border-white/10"
                        )}>
                          {msg.text}
                        </div>
                      </div>
                    ))}
                    {isAiLoading && (
                      <div className="flex justify-start">
                        <div className="bg-white/10 p-4 rounded-2xl text-xs text-emerald-200 animate-pulse">
                          Responder is typing...
                        </div>
                      </div>
                    )}
                  </div>

                  <form onSubmit={handleSendMessage} className="flex gap-2">
                    <input 
                      type="text"
                      className="flex-1 bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-sm focus:bg-white/20 outline-none placeholder:text-emerald-300"
                      placeholder="Type your health concern..."
                      value={chatInput}
                      onChange={e => setChatInput(e.target.value)}
                    />
                    <button className="p-3 bg-emerald-500 rounded-xl hover:bg-emerald-400 transition-all">
                      <ChevronRight size={20} />
                    </button>
                  </form>

                  <div className="flex flex-col sm:flex-row gap-4 pt-4">
                    <button 
                      onClick={() => { setShowInfoForm(true); setStep(1); }}
                      className="px-8 py-4 bg-white text-emerald-900 rounded-2xl font-bold hover:bg-emerald-50 transition-all flex items-center justify-center gap-3 shadow-lg"
                    >
                      <User size={20} />
                      1. Personal Info
                    </button>
                    <button 
                      onClick={() => { setShowMotifForm(true); setStep(1); }}
                      className="px-8 py-4 bg-emerald-700 text-white rounded-2xl font-bold hover:bg-emerald-800 transition-all flex items-center justify-center gap-3 border border-emerald-600 shadow-lg"
                    >
                      <Activity size={20} />
                      2. Motif & Symptoms
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-3xl border border-slate-100 flex flex-col items-center text-center space-y-3">
                  <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                    <Globe size={24} />
                  </div>
                  <h4 className="font-bold">Global Access</h4>
                  <p className="text-xs text-slate-400">Doctors from every corner of the world.</p>
                </div>
                <div className="bg-white p-6 rounded-3xl border border-slate-100 flex flex-col items-center text-center space-y-3">
                  <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center">
                    <ShieldCheck size={24} />
                  </div>
                  <h4 className="font-bold">Secure Data</h4>
                  <p className="text-xs text-slate-400">End-to-end encryption for your privacy.</p>
                </div>
                <div className="bg-white p-6 rounded-3xl border border-slate-100 flex flex-col items-center text-center space-y-3">
                  <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center">
                    <Activity size={24} />
                  </div>
                  <h4 className="font-bold">Device Sync</h4>
                  <p className="text-xs text-slate-400">Connect with your wearables and health apps.</p>
                </div>
              </div>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div 
              key="step1"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              <div className="text-center space-y-2">
                <h2 className="text-4xl font-serif italic text-emerald-950">Patient Intake</h2>
                <p className="text-slate-500">Complete both sections to proceed to consultation.</p>
              </div>

              <StepIndicator currentStep={1} />

              <div className="space-y-6">
                {/* Section 1: Personal Info */}
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-emerald-50 space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-emerald-900 flex items-center gap-2">
                      <User className="text-emerald-600" /> Personal Information
                    </h3>
                    {formData.firstName && formData.lastName && formData.age && (
                      <CheckCircle className="text-emerald-500" size={24} />
                    )}
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">First Name</label>
                      <input 
                        type="text"
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-emerald-200 outline-none"
                        value={formData.firstName}
                        onChange={e => setFormData({...formData, firstName: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">Last Name</label>
                      <input 
                        type="text"
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-emerald-200 outline-none"
                        value={formData.lastName}
                        onChange={e => setFormData({...formData, lastName: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">Age</label>
                      <input 
                        type="number"
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-emerald-200 outline-none"
                        value={formData.age}
                        onChange={e => setFormData({...formData, age: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">Country</label>
                      <select 
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-emerald-200 outline-none appearance-none"
                        value={formData.country}
                        onChange={e => setFormData({...formData, country: e.target.value})}
                      >
                        <option value="">Select Country</option>
                        {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">Phone</label>
                    <input 
                      type="tel"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-emerald-200 outline-none"
                      value={formData.phone}
                      onChange={e => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                </div>

                {/* Section 2: Medical Motif & Symptoms */}
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-emerald-50 space-y-6">
                  <h3 className="text-xl font-bold text-emerald-900 flex items-center gap-2">
                    <Activity className="text-emerald-600" /> Medical Details
                  </h3>
                  
                  <div className="space-y-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">Motif of Consultation</label>
                    <textarea 
                      rows={3}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-emerald-200 outline-none resize-none"
                      placeholder="Why are you seeking medical advice today?"
                      value={formData.motif}
                      onChange={e => setFormData({...formData, motif: e.target.value})}
                    />
                  </div>

                  <div className="space-y-4">
                    <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">Select Symptoms (Large List)</label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-64 overflow-y-auto p-2 border border-slate-100 rounded-2xl bg-slate-50/50">
                      {SYMPTOMS.map(symptom => (
                        <button
                          key={symptom}
                          type="button"
                          onClick={() => toggleSymptom(symptom)}
                          className={cn(
                            "px-3 py-2 rounded-xl text-xs font-medium transition-all border text-left",
                            formData.symptoms.includes(symptom)
                              ? "bg-emerald-600 text-white border-emerald-600 shadow-sm"
                              : "bg-white text-slate-600 border-slate-200 hover:border-emerald-300"
                          )}
                        >
                          {symptom}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <button 
                  onClick={handleIntakeSubmit}
                  disabled={!formData.firstName || !formData.motif}
                  className="w-full py-5 bg-emerald-600 text-white rounded-[2rem] font-bold text-xl hover:bg-emerald-700 transition-all shadow-2xl shadow-emerald-100 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Proceed to Payment
                  <ChevronRight size={24} />
                </button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div 
              key="step2"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="space-y-8"
            >
              <div className="text-center space-y-2">
                <h2 className="text-4xl font-serif italic text-emerald-950">Secure Payment</h2>
                <p className="text-slate-500">Choose your preferred payment method to proceed.</p>
              </div>

              <StepIndicator currentStep={2} />

              <div className="bg-white p-8 rounded-3xl shadow-sm border border-emerald-50 space-y-8">
                <div className="flex justify-between items-center p-6 bg-emerald-50 rounded-2xl border border-emerald-100">
                  <div>
                    <p className="text-sm text-emerald-700 font-medium">Consultation Fee</p>
                    <p className="text-3xl font-bold text-emerald-950">$50.00</p>
                  </div>
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-emerald-600 shadow-sm">
                    <ShieldCheck size={24} />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  {[
                    { id: 'card', name: 'Credit / Debit Card (Stripe)', icon: <CreditCard size={20} /> },
                    { id: 'paypal', name: 'PayPal', icon: <Globe size={20} /> },
                    { id: 'apple', name: 'Apple Pay', icon: <Phone size={20} /> },
                    { id: 'google', name: 'Google Pay', icon: <Globe size={20} /> },
                    { id: 'momo', name: 'Mobile Money (Orange/MTN)', icon: <Phone size={20} /> },
                    { id: 'crypto', name: 'Cryptocurrency (BTC/ETH)', icon: <Activity size={20} /> }
                  ].map(method => (
                    <button
                      key={method.id}
                      onClick={() => handlePayment(method.id)}
                      className="flex items-center justify-between p-5 rounded-2xl border border-slate-100 hover:border-emerald-300 hover:bg-emerald-50/30 transition-all group"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 group-hover:text-emerald-600 group-hover:bg-white transition-colors">
                          {method.icon}
                        </div>
                        <span className="font-medium text-slate-700">{method.name}</span>
                      </div>
                      <ChevronRight size={18} className="text-slate-300 group-hover:text-emerald-500 group-hover:translate-x-1 transition-all" />
                    </button>
                  ))}
                </div>

                <p className="text-center text-xs text-slate-400">
                  Payments are processed securely via our partner network. 
                  <br />By proceeding, you agree to our <span className="underline cursor-pointer">Terms of Service</span>.
                </p>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div 
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              <div className="text-center space-y-2">
                <h2 className="text-4xl font-serif italic text-emerald-950">Select Your Specialist</h2>
                <p className="text-slate-500">Choose the country of the doctor you wish to consult.</p>
              </div>

              <StepIndicator currentStep={3} />

              <div className="bg-white p-8 rounded-3xl shadow-sm border border-emerald-50 space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">Doctor's Country</label>
                  <select 
                    className="w-full px-4 py-4 rounded-2xl bg-slate-50 border-transparent focus:bg-white focus:border-emerald-200 focus:ring-4 focus:ring-emerald-50 transition-all outline-none appearance-none text-lg"
                    value={selectedDoctorCountry}
                    onChange={e => setSelectedDoctorCountry(e.target.value)}
                  >
                    <option value="">Select Country</option>
                    {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>

                {selectedDoctorCountry && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="space-y-4 pt-4"
                  >
                    <p className="text-sm font-medium text-slate-500">Available Doctors in {selectedDoctorCountry}:</p>
                    <div className="grid grid-cols-1 gap-4">
                      {(DOCTORS_BY_COUNTRY[selectedDoctorCountry] || DEFAULT_DOCTORS).map((doc, i) => (
                        <button
                          key={i}
                          onClick={() => handleDoctorSelect(doc)}
                          className="flex items-center justify-between p-5 rounded-2xl border border-slate-100 hover:border-emerald-300 hover:bg-emerald-50/30 transition-all group text-left"
                        >
                          <div className="flex items-center gap-4">
                            <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-700">
                              <User size={28} />
                            </div>
                            <div>
                              <p className="font-bold text-slate-800 text-lg">{doc.name}</p>
                              <p className="text-sm text-emerald-600 font-medium">{doc.specialty}</p>
                            </div>
                          </div>
                          <div className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-full text-xs font-bold uppercase tracking-widest group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                            Consult
                          </div>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div 
              key="step4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              <div className="text-center space-y-4">
                <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle size={40} />
                </div>
                <h2 className="text-4xl font-serif italic text-emerald-950">Consultation Ready</h2>
                <p className="text-slate-500">You are now connected with {selectedDoctor?.name}. Choose how you'd like to proceed.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button 
                  onClick={() => setIsVideoCallActive(true)}
                  className="flex flex-col items-center justify-center p-8 bg-white rounded-3xl border border-emerald-100 hover:border-emerald-400 hover:shadow-xl hover:shadow-emerald-50 transition-all group"
                >
                  <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Video size={32} />
                  </div>
                  <span className="font-bold text-slate-800">Video Call</span>
                  <span className="text-xs text-slate-400 mt-1">Start now</span>
                </button>
                <button className="flex flex-col items-center justify-center p-8 bg-white rounded-3xl border border-emerald-100 hover:border-emerald-400 hover:shadow-xl hover:shadow-emerald-50 transition-all group">
                  <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Calendar size={32} />
                  </div>
                  <span className="font-bold text-slate-800">Appointment</span>
                  <span className="text-xs text-slate-400 mt-1">Schedule later</span>
                </button>
                <button className="flex flex-col items-center justify-center p-8 bg-white rounded-3xl border border-emerald-100 hover:border-emerald-400 hover:shadow-xl hover:shadow-emerald-50 transition-all group">
                  <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <MessageSquare size={32} />
                  </div>
                  <span className="font-bold text-slate-800">Live Chat</span>
                  <span className="text-xs text-slate-400 mt-1">Instant messaging</span>
                </button>
                <button className="flex flex-col items-center justify-center p-8 bg-white rounded-3xl border border-emerald-100 hover:border-emerald-400 hover:shadow-xl hover:shadow-emerald-50 transition-all group">
                  <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Mail size={32} />
                  </div>
                  <span className="font-bold text-slate-800">Email Doctor</span>
                  <span className="text-xs text-slate-400 mt-1">Send documents</span>
                </button>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-slate-100 space-y-4">
                <p className="text-center text-sm font-medium text-slate-500">Connect on Social Media & Devices</p>
                <div className="flex flex-wrap justify-center gap-4">
                  {['WhatsApp', 'Telegram', 'Messenger', 'Google Calendar', 'Apple Health', 'Fitbit'].map(platform => (
                    <button key={platform} className="px-6 py-3 bg-slate-50 rounded-xl text-sm font-bold text-slate-600 hover:bg-emerald-50 hover:text-emerald-700 transition-all">
                      {platform}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-emerald-900 text-white p-8 rounded-3xl space-y-6 shadow-2xl shadow-emerald-200">
                <div className="flex items-center gap-3">
                  <Heart className="text-emerald-400" />
                  <h3 className="text-xl font-bold">Post-Consultation Resources</h3>
                </div>
                <div className="space-y-4">
                  <div className="p-4 bg-white/10 rounded-2xl border border-white/10">
                    <p className="text-xs font-bold uppercase tracking-widest text-emerald-300 mb-1">Prescription</p>
                    <p className="text-sm">Your medications will appear here after the call.</p>
                  </div>
                  <div className="p-4 bg-white/10 rounded-2xl border border-white/10">
                    <p className="text-xs font-bold uppercase tracking-widest text-emerald-300 mb-1">Health Advice</p>
                    <p className="text-sm">Personalized wellness tips from {selectedDoctor?.name}.</p>
                  </div>
                </div>
                <div className="pt-4 border-t border-white/10 text-center">
                  <p className="text-emerald-200 text-sm italic">"Your health is our priority. Thank you for choosing Les Correspondants."</p>
                  <button 
                    onClick={() => window.location.reload()}
                    className="mt-6 px-8 py-3 bg-white text-emerald-900 rounded-xl font-bold hover:bg-emerald-50 transition-all"
                  >
                    Finish & Log Out
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <AnimatePresence>
        {isVideoCallActive && (
          <VideoCallModal 
            isOpen={isVideoCallActive} 
            onClose={() => setIsVideoCallActive(false)} 
            doctorName={selectedDoctor?.name || "Dr. Specialist"} 
          />
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-100 bg-white">
        <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center space-x-3 opacity-50">
            <Stethoscope size={20} />
            <span className="font-semibold tracking-tight">Les Correspondants</span>
          </div>
          <div className="flex gap-8 text-sm font-medium text-slate-400">
            <a href="#" className="hover:text-emerald-600 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-emerald-600 transition-colors">Contact Support</a>
            <a href="#" className="hover:text-emerald-600 transition-colors">Doctor Portal</a>
          </div>
          <p className="text-xs text-slate-300">© 2024 Les Correspondants. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

// --- Admin Dashboard ---

function AdminDashboard({ onBack }: { onBack: () => void }) {
  const [data, setData] = useState<{ consultations: any[], totalRevenue: number, doctorPayout: number } | null>(null);

  useEffect(() => {
    fetch('/api/admin/summary')
      .then(res => res.json())
      .then(setData);
  }, []);

  if (!data) return <div className="min-h-screen flex items-center justify-center">Loading Admin Panel...</div>;

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="p-2 hover:bg-white rounded-full transition-all">
              <ArrowLeft size={24} />
            </button>
            <h1 className="text-3xl font-bold text-slate-900">Organization Overview</h1>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-sm font-bold">
            <Activity size={16} />
            Live System
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 space-y-2">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-4">
              <User size={24} />
            </div>
            <p className="text-sm font-medium text-slate-400">Total Consultations</p>
            <p className="text-4xl font-bold text-slate-900">{data.consultations.length}</p>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 space-y-2">
            <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-4">
              <DollarSign size={24} />
            </div>
            <p className="text-sm font-medium text-slate-400">Total Revenue</p>
            <p className="text-4xl font-bold text-slate-900">${data.totalRevenue.toFixed(2)}</p>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 space-y-2">
            <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mb-4">
              <Heart size={24} />
            </div>
            <p className="text-sm font-medium text-slate-400">Doctor Payouts (70%)</p>
            <p className="text-4xl font-bold text-slate-900">${data.doctorPayout.toFixed(2)}</p>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-6 border-b border-slate-50 flex justify-between items-center">
            <h3 className="font-bold text-slate-800">Recent Consultations</h3>
            <button className="text-xs font-bold text-emerald-600 uppercase tracking-widest hover:underline flex items-center gap-1">
              Export to Google Sheets <ExternalLink size={14} />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50">
                  <th className="p-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Patient</th>
                  <th className="p-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Country</th>
                  <th className="p-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Motif</th>
                  <th className="p-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Status</th>
                  <th className="p-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Doctor</th>
                  <th className="p-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {data.consultations.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50/30 transition-colors">
                    <td className="p-4">
                      <p className="font-bold text-slate-800">{c.firstName} {c.lastName}</p>
                      <p className="text-xs text-slate-400">Age: {c.age}</p>
                    </td>
                    <td className="p-4 text-sm text-slate-600">{c.country}</td>
                    <td className="p-4 text-sm text-slate-600 max-w-xs truncate">{c.motif}</td>
                    <td className="p-4">
                      <span className={cn(
                        "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest",
                        c.paymentStatus === 'paid' ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
                      )}>
                        {c.paymentStatus}
                      </span>
                    </td>
                    <td className="p-4">
                      <p className="text-sm font-medium text-slate-800">{c.doctorName || 'Unassigned'}</p>
                      <p className="text-xs text-slate-400">{c.doctorCountry}</p>
                    </td>
                    <td className="p-4 text-xs text-slate-400">
                      {new Date(c.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
