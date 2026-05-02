"use client";

import { useState } from "react";

type FAQ = {
  question: string;
  answer: string;
};

const faqs: FAQ[] = [
  {
    question: "Who is eligible for the Online MBA SSODL?",
    answer:
      "Candidates with a bachelor’s degree from a recognized university are eligible.",
  },
  {
    question:
      "Can I pursue an Online MBA SSODL while working full-time?",
    answer:
      "Yes, the program is designed for working professionals with flexible learning.",
  },
  {
    question:
      "How long does it take to complete the Online MBA SSODL?",
    answer:
      "Typically, it takes 2 years to complete the program.",
  },
  {
    question: "What is the ROI for an Online MBA SSODL?",
    answer:
      "ROI depends on career growth, salary hike, and skill development.",
  },
  {
    question:
      "Are specializations available in the Online MBA SSODL?",
    answer:
      "Yes, multiple specializations are available. Check the official website for details.",
  },
];

export default function FaqSection({ onApplyNow }: { onApplyNow: () => void }) {
  const [openIndex, setOpenIndex] = useState<number | null>(4);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 px-4">
        
        {/* LEFT SIDE */}
        <div>
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Frequently Asked Questions
          </h2>

          <div className="bg-gradient-to-r from-red-600 to-red-800 text-white p-8 rounded-xl">
            <h3 className="text-2xl font-semibold mb-4">
              Still having questions?
              <br />
              Reach out to Us
            </h3>

            <p className="text-sm mb-6">
              Share your details and our advisor will connect with you
              for program information and guidance.
            </p>

            <button 
              onClick={onApplyNow}
              className="bg-white text-red-600 px-6 py-2 rounded-md font-medium"
            >
              Apply Now
            </button>
          </div>
        </div>

        {/* RIGHT SIDE FAQ */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-red-50 rounded-lg p-4 cursor-pointer"
              onClick={() => toggle(index)}
            >
              <div className="flex justify-between items-center">
                <h4 className="font-medium text-gray-900">
                  {index + 1}. {faq.question}
                </h4>
                <span className="text-xl">
                  {openIndex === index ? "▲" : "▼"}
                </span>
              </div>

              {openIndex === index && (
                <p className="text-gray-600 mt-3 text-sm">
                  {faq.answer}
                </p>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}