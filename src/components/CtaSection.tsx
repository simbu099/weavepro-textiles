import { type FormEvent, useState } from 'react';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import { ASSETS } from '../data/textiles';

export default function CtaSection() {
  const [openModal, setOpenModal] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <div className="relative flex h-full min-h-[230px] items-center overflow-hidden rounded-3xl bg-gradient-to-r from-[#2E1065] via-[#4C1D95] to-[#6D28D9] text-white shadow-xl">
        <img
          src={ASSETS.ctaSewing}
          alt="Sewing machine workshop"
          className="h-full w-44 object-cover object-left sm:w-52"
        />
        <div className="pointer-events-none absolute inset-y-0 left-36 w-20 bg-gradient-to-r from-transparent to-[#2E1065] sm:left-44" />

        <div className="relative z-10 flex-1 py-8 pr-7 pl-2">
          <h3 className="text-2xl font-bold leading-snug sm:text-3xl">
            Let&apos;s Weave
            <span className="block">A Better Future Together</span>
          </h3>
          <p className="mt-2 text-sm text-purple-100/90">
            Get in touch with us for your textile needs.
          </p>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setOpenModal(true);
            }}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#140B3A] px-5 py-2.5 text-sm font-semibold text-white ring-1 ring-white/25 transition hover:bg-white hover:text-[#140B3A]"
          >
            Contact Us <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {openModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl bg-[#140B3A] p-6 text-white shadow-2xl ring-1 ring-white/15">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold">Request a Mill Quote</h3>
              <button
                type="button"
                onClick={() => setOpenModal(false)}
                className="rounded-lg p-1 text-purple-200 hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {submitted ? (
              <div className="mt-5 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-5">
                <div className="flex items-center gap-2 text-emerald-300">
                  <CheckCircle2 className="h-5 w-5" />
                  <p className="font-semibold">Quote Request Received</p>
                </div>
                <p className="mt-2 text-sm text-purple-100/85">
                  We have logged {company || 'your inquiry'} for our Coimbatore desk.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
                <input
                  type="text"
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Company / Brand Name"
                  className="w-full rounded-xl border border-white/15 bg-[#1B1340] px-4 py-2.5 text-sm text-white placeholder:text-purple-200/50 focus:border-purple-400 focus:outline-none"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Business Email"
                  className="w-full rounded-xl border border-white/15 bg-[#1B1340] px-4 py-2.5 text-sm text-white placeholder:text-purple-200/50 focus:border-purple-400 focus:outline-none"
                />
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Fabric type, GSM, order volume..."
                  className="w-full rounded-xl border border-white/15 bg-[#1B1340] px-4 py-2.5 text-sm text-white placeholder:text-purple-200/50 focus:border-purple-400 focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full rounded-full bg-white py-3 text-sm font-semibold text-[#140B3A] transition hover:bg-purple-100"
                >
                  Submit Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}