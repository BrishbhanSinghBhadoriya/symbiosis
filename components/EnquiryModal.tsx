'use client';

import React, { useState } from 'react';
import { X, Send, CheckCircle2 } from 'lucide-react';
import { submitEnquiry } from '@/app/actions/enquiry';
import { useRouter } from 'next/navigation';

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  university?: string;
  campaign?: string;
}

export default function EnquiryModal({ isOpen, onClose, university, campaign }: EnquiryModalProps) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    state: '',
    course: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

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

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    // Phone validation
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(formData.phone)) {
      setError("Please enter a valid 10-digit mobile number starting with 6, 7, 8 or 9.");
      setIsSubmitting(false);
      return;
    }

    const result = await submitEnquiry({
      ...formData,
      university: university || 'Symbiosys',
      campaign: campaign || ''
    });

    if (result.success) {
      router.push('/thank-you');
      onClose();
      setFormData({ name: '', email: '', phone: '', state: '', course: '' });
    } else {
      setError(result.message);
    }
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute right-4 top-4 p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {isSubmitted ? (
          <div className="p-12 text-center space-y-4">
            <div className="flex justify-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center animate-bounce">
                <CheckCircle2 className="w-10 h-10 text-green-600" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-slate-800">Thank You!</h3>
            <p className="text-slate-600">Your enquiry has been submitted successfully. Our team will contact you soon.</p>
          </div>
        ) : (
          <div className="p-8">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-slate-800">Enquire <span className="text-[#c52f33]">Now</span></h3>
              <p className="text-slate-500 text-sm mt-2">Fill in your details to get program information</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 ml-1">Full Name</label>
                <input
                  required
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full border border-slate-200 px-4 py-2.5 rounded-xl text-sm focus:ring-4 focus:ring-red-500/10 focus:border-[#c52f33] outline-none transition-all"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 ml-1">Email Address</label>
                <input
                  required
                  type="email"
                  name="email"
                  placeholder="example@mail.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full border border-slate-200 px-4 py-2.5 rounded-xl text-sm focus:ring-4 focus:ring-red-500/10 focus:border-[#c52f33] outline-none transition-all"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 ml-1">Phone Number</label>
                <input
                  required
                  type="tel"
                  name="phone"
                  placeholder="+91 00000 00000"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full border border-slate-200 px-4 py-2.5 rounded-xl text-sm focus:ring-4 focus:ring-red-500/10 focus:border-[#c52f33] outline-none transition-all"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 ml-1">State</label>
                    <select
                      required
                      name="state"
                      value={formData.state}
                      onChange={handleChange}
                      className="w-full border border-slate-200 px-4 py-2.5 rounded-xl text-sm focus:ring-4 focus:ring-red-500/10 focus:border-[#c52f33] outline-none transition-all bg-white"
                    >
                      <option value="">Select State</option>
                      {indianStates.map((state) => (
                        <option key={state} value={state}>{state}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700 ml-1">Course</label>
                    <select
                      required
                      name="course"
                      value={formData.course}
                      onChange={handleChange}
                      className="w-full border border-slate-200 px-4 py-2.5 rounded-xl text-sm focus:ring-4 focus:ring-red-500/10 focus:border-[#c52f33] outline-none transition-all bg-white"
                    >
                      <option value="">Select Course</option>
                      {courses.map((course) => (
                        <option key={course} value={course}>{course}</option>
                      ))}
                    </select>
                  </div>
              </div>

              {error && (
                <p className="text-red-500 text-xs text-center font-medium bg-red-50 py-2 rounded-lg">{error}</p>
              )}

              <button
                disabled={isSubmitting}
                type="submit"
                className="w-full bg-[#c52f33] hover:bg-red-700 text-white py-3 rounded-xl font-bold text-sm shadow-xl shadow-red-500/20 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed group mt-2"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <Send className="w-4 h-4 rotate-[320deg] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    Submit Enquiry
                  </>
                )}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
