'use client';

import React from 'react';
import Link from 'next/link';
import { CheckCircle2, Phone, MessageCircle, ArrowLeft, GraduationCap } from 'lucide-react';

export default function ThankYouPage() {
  const phoneNumber = "+917042646766";
  const whatsappNumber = "917042646766";

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');
        body { font-family: 'Inter', sans-serif; }
      `}</style>

      <div className="max-w-2xl w-full bg-white rounded-[2rem] shadow-2xl shadow-slate-200 overflow-hidden border border-slate-100">
        {/* Header Branding */}
        <div className="bg-[#c52f33] p-8 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-black/10 rounded-full -ml-12 -mb-12 blur-xl"></div>
          
          <div className="relative z-10 flex flex-col items-center gap-3">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mb-2 shadow-inner border border-white/30">
              <GraduationCap className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-white text-3xl font-extrabold tracking-tight">Symbiosis Online</h1>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 lg:p-12 text-center">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center animate-bounce duration-[2000ms]">
              <CheckCircle2 className="w-12 h-12 text-green-500" />
            </div>
          </div>

          <h2 className="text-3xl font-bold text-slate-800 mb-4">Submission Successful!</h2>
          <p className="text-slate-500 text-lg leading-relaxed mb-10 max-w-md mx-auto">
            Thank you for your interest. Your enquiry has been received. Our academic counsellor will get in touch with you shortly.
          </p>

          {/* Action Cards */}
          <div className="grid sm:grid-cols-2 gap-4 mb-10 text-left">
            <a 
              href={`tel:${phoneNumber}`}
              className="flex items-center gap-4 p-5 rounded-2xl border-2 border-slate-50 bg-slate-50 hover:border-red-100 hover:bg-red-50/30 transition-all group"
            >
              <div className="w-12 h-12 bg-[#c52f33] rounded-xl flex items-center justify-center shrink-0 shadow-lg shadow-red-500/20">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Call Us</p>
                <p className="text-slate-800 font-bold text-sm lg:text-base">+91 7042646766</p>
              </div>
            </a>

            <a 
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-5 rounded-2xl border-2 border-slate-50 bg-slate-50 hover:border-green-100 hover:bg-green-50/30 transition-all group"
            >
              <div className="w-12 h-12 bg-[#25D366] rounded-xl flex items-center justify-center shrink-0 shadow-lg shadow-green-500/20">
                <MessageCircle className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">WhatsApp</p>
                <p className="text-slate-800 font-bold text-sm lg:text-base">Chat with us</p>
              </div>
            </a>
          </div>

          {/* Home Link */}
          <Link 
            href="/"
            className="inline-flex items-center gap-2 text-slate-400 hover:text-[#c52f33] font-bold text-sm transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </div>

        {/* Footer */}
        <div className="bg-slate-50 border-t border-slate-100 p-6 text-center">
          <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">
            Symbiosis School for Online and Digital Learning
          </p>
        </div>
      </div>
    </div>
  );
}
