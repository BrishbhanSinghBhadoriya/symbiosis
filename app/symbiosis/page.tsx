'use client';
import TestimonialsSection from "@/components/TestimonialsSection";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  ChevronDown, 
  Send,
  Download,
} from 'lucide-react';
import FaqSection from "@/components/FaqSection";
import Footer from "@/components/Footer";
import EnquiryModal from "@/components/EnquiryModal";
import { submitEnquiry } from "@/app/actions/enquiry";

interface Specialization {
  id: number;
  name: string;
}

interface Testimonial {
  id: number;
  name: string;
  title: string;
  image: string;
  rating: number;
  text: string;
}

export default function MBALandingPage() {
  const router = useRouter();
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [heroFormData, setHeroFormData] = useState({
    name: '',
    email: '',
    phone: '',
    state: '',
    course: 'Online MBA',
  });

  const [heroFormStatus, setHeroFormStatus] = useState<{ type: 'success' | 'error' | null, message: string }>({ type: null, message: '' });

  const handleHeroSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setHeroFormStatus({ type: null, message: '' });

    // Phone validation
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(heroFormData.phone)) {
      setHeroFormStatus({ type: 'error', message: 'Enter a valid 10-digit number starting with 6-9' });
      setIsSubmitting(false);
      return;
    }

    const result = await submitEnquiry({
      ...heroFormData,
      university: 'Symbiosys',
      campaign: 'Meta_Search'
    });
    
    if (result.success) {
      router.push('/thank-you');
      setHeroFormData({ name: '', email: '', phone: '', state: '', course: '' });
    } else {
      setHeroFormStatus({ type: 'error', message: result.message });
    }
    setIsSubmitting(false);
  };

  const openModal = () => setIsModalOpen(true);
   const closeModal = () => setIsModalOpen(false);
 
   const indianStates = [
      "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Delhi", "Goa", 
      "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", 
      "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", 
      "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", 
      "Uttar Pradesh", "Uttarakhand", "West Bengal",
      "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu", 
      "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry"
    ];

   const courses = ["MBA", "MCA", "MCom", "MSc", "MA", "BBA", "BCA", "BCom", "BA"];

   const specializations: Specialization[] = [
    { id: 1, name: 'Marketing Management' },
    { id: 2, name: 'Human Resource Management' },
    { id: 3, name: 'Finance Management' },
    { id: 4, name: 'Operations Management' },
    { id: 5, name: 'Logistics & Supply Chain' },
    { id: 6, name: 'Agri Operations Management' },
    { id: 7, name: 'International Business' },
    { id: 8, name: 'Business Analytics' },
    { id: 9, name: 'Hospital and Health Care Management' },
  ];

  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: 'Rajesh Kumarswami',
      title: 'Business Professional',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
      rating: 5,
      text: 'The SSODL Online MBA programme transformed my career. The flexible schedule allowed me to work and study simultaneously.',
    },
    {
      id: 2,
      name: 'Priya Singh',
      title: 'Marketing Manager',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
      rating: 5,
      text: 'Exceptional quality of education. The faculty is world-class and the curriculum is industry-relevant.',
    },
    {
      id: 3,
      name: 'Vikram Patel',
      title: 'Operations Lead',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
      rating: 5,
      text: 'Best investment I made in my career. The certification holds significant value in the industry.',
    },
  ];

  const faqs = [
    {
      id: 1,
      question: 'Who is eligible for the Online MBA SSODL?',
      answer: 'Candidates must have a Bachelor\'s degree from a recognized university. Any discipline is eligible to apply.',
    },
    {
      id: 2,
      question: 'Can I pursue an Online MBA SSODL while working full-time?',
      answer: 'Yes, the programme is designed for working professionals with flexible schedules and online delivery.',
    },
    {
      id: 3,
      question: 'How long does it take to complete the Online MBA SSODL?',
      answer: 'The programme typically takes 2 years to complete, providing ample time for deep learning and practical application.',
    },
    {
      id: 4,
      question: 'What is the fee for an Online MBA SSODL?',
      answer: 'Our fee structure is competitive and designed to be accessible. Please contact our admissions team for the latest fee details and available scholarships.',
    },
    {
      id: 5,
      question: 'Are specializations available in the Online MBA SSODL?',
      answer: 'Yes, we offer 9 industry-relevant specializations including Marketing, Finance, HR, Operations, and Business Analytics.',
    },
  ];

  const whyChooseFeatures = [
    { img: '/1.png', title: '100% Online Programme' },
    { img: '/2.png', title: 'Online assessments as per UGC Guidelines' },
    { img: '/3.png', title: 'Live Online Interactive Sessions' },
    { img: '/4.png', title: '24*7 Access to World-Class Advanced Learning Management System' },
    { img: '/5.png', title: 'Peer-to-Peer Doubt Sharing & Solving Sessions' },
    { img: '/6.png', title: 'Access to Recorded Sessions to Learn at Your Own Pace' },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-red-100 selection:text-red-900">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Merriweather:wght@300;400;700;900&family=Inter:wght@300;400;500;600;700;800&display=swap');
        
        body {
          font-family: 'Inter', sans-serif;
          scroll-behavior: smooth;
        }

        .hero-serif {
          font-family: 'Merriweather', serif;
        }

        .professional-gradient {
          background: linear-gradient(135deg, #002147 0%, #00152e 100%);
        }

        .glass-card {
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }

        .arch-image {
          border-radius: 999px;
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .arch-image:hover {
          transform: translateY(-10px);
        }
      `}</style>

      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-white backdrop-blur-lg border-b-4 border-orange-500">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-20 lg:h-24">
            <div className="flex-shrink-0">
              <img src="/headerImg.png" alt="Symbiosis" className="h-10 lg:h-14 w-auto object-contain" />
            </div>
            
            <div className="flex items-center gap-6 lg:gap-10">
              <div className="hidden md:flex items-center gap-6 border-r border-slate-200 pr-8">
                <img src="/ugc-logo.png" alt="UGC" className="h-20 lg:h-20 w-auto" />
                <img src="/naac-logo.png" alt="NAAC" className="h-20 lg:h-20 w-auto" />
                <img src="/Aicte-logo.png" alt="AICTE" className="h-20 lg:h-20 w-auto" />
              </div>
             
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-48 lg:pt-40 pb-32 lg:pb-36 min-h-[95vh] flex items-center bg-cover bg-center bg-no-repeat hero-serif"
        style={{ backgroundImage: "url('/symbiosis.png')" }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>
        
        <div className="max-w-7xl mx-auto px-4 lg:px-8 relative z-10 w-full">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* LEFT CONTENT */}
            <div className="lg:col-span-7 text-white space-y-4 lg:space-y-6">
              <div className="space-y-2 lg:space-y-3">
               <div className="relative inline-block px-6 py-3 rounded-xl overflow-hidden">
  
                  <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 via-white/80 to-transparent"></div>

                  <h1 className="relative text-2xl md:text-4xl lg:text-5xl font-extrabold text-[#c52f33] tracking-wide">
                    An Online MBA Degree
                    </h1>

                    </div>
                <h2 className="text-xl md:text-2xl lg:text-3xl font-bold leading-tight">
                  is as Credible as an On-Campus Degree
                </h2>
                <h3 className="text-lg md:text-xl lg:text-2xl font-medium">
                  by Symbiosis School for Online and Digital Learning
                </h3>
              </div>

              {/* Divider Line */}
              <div className="w-full h-[1px] bg-white opacity-40" />

              {/* Points */}
              <ul className="space-y-2 lg:space-y-3">
                {[
                  "100% Online & Flexible Learning",
                  "Industry-Relevant Curriculum Designed by Experts",
                  "Scholarship Opportunities Available",
                  "Easy EMI & Payment Options Available",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-base lg:text-lg font-medium">
                    <span className="text-white text-xl leading-none">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2 lg:pt-4">
                <button 
                  onClick={openModal}
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#c52f33] hover:bg-red-700 text-white rounded-lg font-bold text-base shadow-lg transition-all border-2 border-[#c52f33]"
                >
                  Download Brochure
                  <Download className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* RIGHT FORM */}
            <div className="lg:col-span-5 relative lg:-mt-8">
              <div className="bg-white rounded-[1.2rem] lg:rounded-[1.5rem] shadow-2xl p-5 lg:p-6 text-slate-900 w-full max-w-[420px] ml-auto">
                <div className="text-center mb-4">
                  <h3 className="text-xl font-bold text-[#002147]">Apply for Online MBA</h3>
                  <p className="text-slate-500 text-[10px] mt-0.5">Get information about programs and admissions</p>
                </div>

                <form onSubmit={handleHeroSubmit} className="space-y-2.5 lg:space-y-3">
                  <div className="space-y-0.5">
                    <label className="text-[15px] font-medium text-slate-700">Full Name</label>
                    <input 
                      required
                      type="text" 
                      placeholder="Full Name*" 
                      value={heroFormData.name}
                      onChange={(e) => setHeroFormData({ ...heroFormData, name: e.target.value })}
                      className="w-full border border-slate-200 px-3 py-1.5 rounded-md text-xs focus:ring-2 focus:ring-red-500/10 focus:border-[#c52f33] outline-none transition-all placeholder-slate-300" 
                    />
                  </div>

                  <div className="space-y-0.5">
                    <label className="text-[15px] font-medium text-slate-700">Email ID</label>
                    <input 
                      required
                      type="email" 
                      placeholder="Email ID*" 
                      value={heroFormData.email}
                      onChange={(e) => setHeroFormData({ ...heroFormData, email: e.target.value })}
                      className="w-full border border-slate-200 px-3 py-1.5 rounded-md text-xs focus:ring-2 focus:ring-red-500/10 focus:border-[#c52f33] outline-none transition-all placeholder-slate-300" 
                    />
                  </div>

                  <div className="space-y-0.5">
                    <label className="text-[15px] font-medium text-slate-700">Mobile Number</label>
                    <input 
                      required
                      type="tel" 
                      placeholder="Mobile Number*" 
                      value={heroFormData.phone}
                      onChange={(e) => setHeroFormData({ ...heroFormData, phone: e.target.value })}
                      className="w-full border border-slate-200 px-3 py-1.5 rounded-md text-xs focus:ring-2 focus:ring-red-500/10 focus:border-[#c52f33] outline-none transition-all placeholder-slate-300" 
                    />
                  </div>

                  <div className="space-y-0.5">
                    <label className="text-[15px] font-medium text-slate-700">State</label>
                    <div className="relative">
                      <select 
                        required
                        value={heroFormData.state}
                        onChange={(e) => setHeroFormData({ ...heroFormData, state: e.target.value })}
                        className="w-full border border-slate-200 px-3 py-1.5 rounded-md text-xs text-slate-500 focus:ring-2 focus:ring-red-500/10 focus:border-[#c52f33] outline-none bg-white appearance-none transition-all"
                      >
                        <option value="">Select Your State</option>
                        {indianStates.map((state) => (
                          <option key={state} value={state}>{state}</option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3 h-3 text-slate-400 pointer-events-none" />
                    </div>
                  </div>

                  <div className="space-y-0.5">
                    <label className="text-[15px] font-medium text-slate-700">Select Course</label>
                    <div className="relative">
                      <select 
                        required
                        value={heroFormData.course}
                        onChange={(e) => setHeroFormData({ ...heroFormData, course: e.target.value })}
                        className="w-full border border-slate-200 px-3 py-1.5 rounded-md text-xs text-slate-500 focus:ring-2 focus:ring-red-500/10 focus:border-[#c52f33] outline-none bg-white appearance-none transition-all"
                      >
                        <option value="">Select Course</option>
                        {courses.map((course) => (
                          <option key={course} value={course}>{course}</option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3 h-3 text-slate-400 pointer-events-none" />
                    </div>
                  </div>

                  <div className="flex items-start gap-2 py-0">
                    <input required type="checkbox" className="mt-0.5 w-3.5 h-3.5 accent-red-600 cursor-pointer" />
                    <span className="text-[10px] text-slate-600 leading-tight font-medium">I am a graduate with min. 50% marks*</span>
                  </div>

                  {heroFormStatus.type && (
                    <p className={`text-[10px] text-center font-bold py-1.5 rounded ${
                      heroFormStatus.type === 'success' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
                    }`}>
                      {heroFormStatus.message}
                    </p>
                  )}

                  <button 
                    disabled={isSubmitting}
                    className="w-full bg-[#c52f33] hover:bg-red-700 text-white py-2 rounded-lg font-bold text-sm shadow-lg shadow-red-500/20 transition-all flex items-center justify-center gap-2 disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send className="w-4 h-4 rotate-[320deg] fill-white" />
                        Submit
                      </>
                    )}
                  </button>

                  
                  <p className="text-center text-[9px] text-slate-400 font-medium">
                    Your personal information is secure with us
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
  

      {/* Milestones Section (Arch Images & Stats) */}
      <section className="bg-[#eeeeee] py-20 lg:py-16 overflow-visible -mt-24 lg:-mt-32 relative z-20">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          {/* Arch Images Row */}
          <div className="hidden md:flex justify-center items-center gap-4 lg:gap-12 mb-32 relative">
            {/* Left Image */}
            <div className="w-1/4 max-w-[280px] aspect-[2/3] rounded-full overflow-hidden border-[8px] lg:border-[12px] border-[#f5a623] shadow-2xl bg-[#f5a623]">
              <img
                src="student (1).webp"
                alt="Student 1"
                className="w-half h-full object-cover"
              />
            </div>

            {/* Center Image (Higher) */}
            <div className="w-1/4 max-w-[300px] aspect-[2/3] rounded-full overflow-hidden border-[8px] lg:border-[12px] border-[#49d5b0] shadow-2xl bg-[#49d5b0] -translate-y-12 lg:-translate-y-20 scale-110">
              <img
                src="student (3).webp"
                alt="Student 2"
                className="w-half h-full object-cover"
              />
            </div>

            {/* Right Image */}
            <div className="w-1/4 max-w-[280px] aspect-[2/3] rounded-full overflow-hidden border-[8px] lg:border-[12px] border-[#c1946a] shadow-2xl bg-[#c1946a]">
              <img
                src="student (2).webp"
                alt="Student 3"
                className="w-half h-full object-cover"
              />
            </div>
          </div>

          {/* Stats Section */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-start">
            {/* Left: Heading */}
            <div className="max-w-md">
              <h2 className="text-2xl lg:text-3xl font-bold text-[#002147] leading-tight">
                Milestones Achieved by SSODL – <br />
                <span className="text-[#c52f33]">The #SymbiEdge</span>
              </h2>
              <div className="w-full h-1 bg-[#c52f33] mt-8"></div>
            </div>

            {/* Right: Stats Grid */}
            <div className="grid grid-cols-2 gap-y-12 gap-x-8">
              <div className="flex flex-col items-center lg:items-start">
                <p className="text-4xl lg:text-6xl font-extrabold text-[#c52f33]">25+</p>
                <p className="text-[10px] lg:text-xs text-slate-500 font-semibold uppercase tracking-wider mt-2 text-center lg:text-left">Real Teaching Faculties</p>
              </div>
              <div className="flex flex-col items-center lg:items-start">
                <p className="text-4xl lg:text-6xl font-extrabold text-[#c52f33]">80000+</p>
                <p className="text-[10px] lg:text-xs text-slate-500 font-semibold uppercase tracking-wider mt-2 text-center lg:text-left">Active Students</p>
              </div>
              <div className="flex flex-col items-center lg:items-start">
                <p className="text-4xl lg:text-6xl font-extrabold text-[#c52f33]">12 lac+</p>
                <p className="text-[10px] lg:text-xs text-slate-500 font-semibold uppercase tracking-wider mt-2 text-center lg:text-left">Strong Alumni Network</p>
              </div>
              <div className="flex flex-col items-center lg:items-start">
                <p className="text-4xl lg:text-6xl font-extrabold text-[#c52f33]">51+</p>
                <p className="text-[10px] lg:text-xs text-slate-500 font-semibold uppercase tracking-wider mt-2 text-center lg:text-left">Years of Legacy</p>
              </div>
            </div>
          </div>
        </div>

        
      </section>

     {/* Programme Overview */}
<section className="py-24 lg:py-32 bg-[#f8f9fa]">
  <div className="max-w-7xl mx-auto px-4 lg:px-8">
    
    {/* Heading */}
    <h2 className="text-3xl lg:text-4xl font-extrabold text-[#002147] text-center mb-16 lg:mb-24">
      Programme Overview
    </h2>

    <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center mb-20">
      
      {/* Left: Text */}
      <div className="space-y-6">
        <p className="text-base lg:text-lg text-slate-600 leading-relaxed text-justify">
          Take the next big step in your career with the Online MBA SSODL from the Symbiosis School for Online and Digital Learning (SSODL). Designed for ambitious professionals, allowing you to upskill without pausing your work or personal commitments. The programme offers a choice of specialisations—Finance, Marketing, HR, Operations, Business Analytics, and more—so you can align your MBA with your career goals. Through real-world case studies, projects, and interactive sessions, you gain not just knowledge but practical insights that prepare you to lead in today&apos;s competitive business world. With expert faculty, an industry-driven curriculum, and the credibility of SSODL, the Online MBA SSODL is more than a degree—it&apos;s your pathway to leadership, growth, and global opportunities.
        </p>
      </div>

      {/* Right: Image */}
      <div className="relative flex justify-center lg:justify-end">
        {/* Student Image placeholder */}
        <img 
          src="/student1.webp" 
          alt="Student with Laptop" 
          className="relative z-10 w-full max-w-[400px] drop-shadow-2xl scale-x-[-1]"
        />
      </div>
    </div>

    {/* Bottom Cards */}
    <div className="flex flex-col md:flex-row justify-center gap-8">
      
      <div className="bg-white px-12 py-8 rounded-2xl shadow-lg border border-slate-100 min-w-[260px] text-center hover:shadow-xl transition">
        <h4 className="text-xl font-bold text-slate-900 mb-2">Duration</h4>
        <p className="text-lg font-bold text-[#c52f33]">2 years</p>
      </div>

      <div className="bg-white px-12 py-8 rounded-2xl shadow-lg border border-slate-100 min-w-[260px] text-center hover:shadow-xl transition">
        <h4 className="text-xl font-bold text-slate-900 mb-2">Eligibility</h4>
        <p className="text-lg font-bold text-[#c52f33]">
          Any Graduate with 50% marks
        </p>
      </div>

    </div>
  </div>
</section>

      {/* Why Choose Section (Same as Image) */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="text-center mb-16 lg:mb-20">
            <h2 className="text-3xl lg:text-4xl font-extrabold text-[#002147]">
              Why Choose SSODL for Your Online MBA
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseFeatures.map((f, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 p-8 lg:p-10 flex flex-col items-center text-center transition-all hover:shadow-xl">
                <div className="w-16 h-16 rounded-full bg-[#c52f33] flex items-center justify-center mb-6 overflow-hidden">
                  <img src={f.img} alt={f.title} className="w-8 h-8 object-contain" />
                </div>
                <h4 className="text-lg lg:text-xl font-bold text-[#002147] leading-tight max-w-[280px]">
                  {f.title}
                </h4>
              </div>
            ))}
          </div>
        </div>
      </section>
     <section className="py-20 bg-[#f8fafc]">
  <div className="max-w-6xl mx-auto px-4">
    
    <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
      Specializations Offered
    </h2>

    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      
      <div className="bg-white border border-red-200 rounded-2xl py-6 text-center font-bold text-gray-800 hover:bg-red-800 hover:text-white hover:shadow-md transition duration-300">
        Marketing
      </div>

      <div className="bg-white border border-red-200 rounded-2xl py-6 text-center font-bold text-gray-800 hover:bg-red-800 hover:text-white hover:shadow-md transition duration-300">
        Human Resource Management
      </div>

      <div className="bg-white border border-red-200 rounded-2xl py-6 text-center font-bold text-gray-800 hover:bg-red-800 hover:text-white hover:shadow-md transition duration-300">
        Finance
      </div>

      <div className="bg-white border border-red-200 rounded-2xl py-6 text-center font-bold text-gray-800 hover:bg-red-800 hover:text-white hover:shadow-md transition duration-300">
        Operations
      </div>

      <div className="bg-white border border-red-200 rounded-2xl py-6 text-center font-bold text-gray-800 hover:bg-red-800 hover:text-white hover:shadow-md transition duration-300">
        Logistics & Supply Chain Management
      </div>

      <div className="bg-white border border-red-200 rounded-2xl py-6 text-center font-bold text-gray-800 hover:bg-red-800 hover:text-white hover:shadow-md transition duration-300">
        Agri Operations Management
      </div>

      <div className="bg-white border border-red-200 rounded-2xl py-6 text-center font-bold text-gray-800 hover:bg-red-800 hover:text-white hover:shadow-md transition duration-300">
        International Business
      </div>

      <div className="bg-white border border-red-200 rounded-2xl py-6 text-center font-bold text-gray-800 hover:bg-red-800 hover:text-white hover:shadow-md transition duration-300">
        Business Analytics
      </div>

      <div className="bg-white border border-red-200 rounded-2xl py-6 text-center font-bold text-gray-800 hover:bg-red-800 hover:text-white hover:shadow-md transition duration-300">
        Hospital and Health Care Management
      </div>

    </div>

  </div>
</section>
  



<section className="py-20 bg-[#f5f7fa]">
  <div className="max-w-7xl mx-auto px-4">
    
    {/* Heading */}
    <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
      How To <span className="text-red-500">Apply?</span>
    </h2>

    <div className="grid md:grid-cols-2 gap-8">
      
      {/* Left Steps */}
      <div className="bg-white border rounded-2xl p-8">
        <ul className="space-y-8">
          
          {[
            "Eligibility",
            "Application Submission",
            "Screening And Shortlisting",
            "Admission And Fee Payment",
            "Book Your Seat"
          ].map((step, i) => (
            <li key={i} className="flex items-center gap-4">
              
              <span className="text-red-400 font-semibold w-6">
                {String(i + 1).padStart(2, "0")}
              </span>

              <span className="w-4 h-4 rounded-full bg-red-500"></span>

              <span className="text-gray-800 font-medium">
                {step}
              </span>

            </li>
          ))}

        </ul>
      </div>

      {/* Right Content */}
      <div className="bg-[#eef1f4] rounded-2xl p-10 flex flex-col items-center text-center">
        
        {/* Graph Image */}
        <div className="mb-6">
          <img src="/grow-chart.png" alt="Grow Chart" className="w-20 h-20 object-contain" />
        </div>

        <h3 className="text-xl font-semibold mb-3">
          Check your Eligibility
        </h3>

        <p className="text-gray-600 text-sm max-w-md mb-6">
          Candidates should have a bachelor&apos;s degree from a recognized university.
          Eligibility and admission rules may vary; please verify the latest criteria
          on the official university website.
        </p>

        <button 
          onClick={openModal}
          className="bg-[#c52f33] text-white px-10 py-3 rounded-md hover:bg-red-700 transition font-bold shadow-lg"
        >
          Enroll Now
        </button>

      </div>

    </div>
  </div>
</section>


<TestimonialsSection />
      <FaqSection onApplyNow={openModal} />
      <EnquiryModal 
        isOpen={isModalOpen} 
        onClose={closeModal} 
        university="Symbiosys" 
        campaign="Meta_Search" 
      />
      <Footer/>
     
    </div>
  );
}
