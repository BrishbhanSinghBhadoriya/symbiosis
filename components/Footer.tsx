export default function Footer() {
  return (
    <footer className="bg-white border-t border-red-500 py-8 text-center">
      
      {/* Top Links */}
      <div className="max-w-6xl mx-auto px-4 text-sm text-gray-700 mb-6">
        Master in Business Administration || MBA Online || Online MBA ||
        Symbiosis Online MBA || SSODL Online MBA || SSODL Online MBA Fees ||
        Symbiosis School for Online and Digital Learning
      </div>

      {/* Disclaimer Box */}
      <div className="max-w-5xl mx-auto px-4">
        <div className="border border-red-500 rounded-xl p-4 text-sm text-gray-700 bg-white">
          <span className="font-semibold">
            Affiliate Disclaimer:
          </span>{" "}
          This website <span className="font-semibold">Symbiosisonlinemba</span> is
          operated by an independent education information & counselling
          partner. We are not the University / SSODL and this is not the
          official university website. Program details, eligibility, fees,
          approvals and admissions are subject to the official university
          rules and updates. By submitting your details, you agree to
          receive calls/WhatsApp/SMS for program information and admission
          guidance.
        </div>
      </div>

      {/* Copyright */}
      <div className="text-sm text-gray-600 mt-6">
        © 2026 Symbiosisonlinemba — All Rights Reserved
      </div>
    </footer>
  );
}