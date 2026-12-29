import Link from 'next/link';
import { Twitter, MessageCircle, Globe, Copyright } from 'lucide-react';

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);

export default function Footer() {
  return (
    <>
      <footer className="relative w-full md:pb-0 pb-28 bg-gradient-to-b from-[#f8f5ff] to-[#efe8ff] text-[#14122b] border-t border-purple-200/80 overflow-hidden">

        <div className="max-w-7xl mx-auto px-6 sm:px-8 py-8 md:py-16 relative z-10">

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 items-start">

            {/* ── Brand ── */}
            <div className="col-span-1 sm:col-span-2 lg:col-span-3 flex flex-col gap-5">
            
              <img loading="lazy"
                src="/Nigapepic/nigape1.png"
                alt="NIGAPE"
                className="w-[110px] h-auto object-contain brightness-0 opacity-90"
              />

              <p className="text-[#4b4866] text-sm leading-relaxed max-w-sm">
                India-first institute dedicated to Generative AI and Prompt Engineering outcomes.
              </p>

              {/* Social icons */}
              <div className="flex items-center gap-3">
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Follow NIGAPE on Twitter"
                  className="w-11 h-11 rounded-full bg-white border border-purple-200 flex items-center justify-center hover:bg-purple-50 hover:border-[#6d28d9] transition-all duration-300 group shadow-sm">
                  <Twitter className="w-4 h-4 text-[#6d28d9] group-hover:scale-110 transition" aria-hidden="true" />
                </a>
                <a href="https://www.linkedin.com/in/national-institute-genai-and-prompt-engineering-116711381/" target="_blank" rel="noopener noreferrer" aria-label="Follow NIGAPE on LinkedIn"
                  className="w-11 h-11 rounded-full bg-white border border-purple-200 flex items-center justify-center hover:bg-purple-50 hover:border-[#6d28d9] transition-all duration-300 group shadow-sm">
                  <span className="text-[#6d28d9] group-hover:scale-110 transition" aria-hidden="true"><LinkedInIcon /></span>
                </a>
                <a href="https://www.instagram.com/nigape.official/" target="_blank" rel="noopener noreferrer" aria-label="Follow NIGAPE on Instagram"
                  className="w-11 h-11 rounded-full bg-white border border-purple-200 flex items-center justify-center hover:bg-purple-50 hover:border-[#6d28d9] transition-all duration-300 group shadow-sm">
                  <span className="text-[#6d28d9] group-hover:scale-110 transition" aria-hidden="true"><InstagramIcon /></span>
                </a>
                <a href="/contact-us" aria-label="Contact NIGAPE"
                  className="w-11 h-11 rounded-full bg-white border border-purple-200 flex items-center justify-center hover:bg-purple-50 hover:border-[#6d28d9] transition-all duration-300 group shadow-sm">
                  <Globe className="w-4 h-4 text-[#6d28d9] group-hover:scale-110 transition" aria-hidden="true" />
                </a>
              </div>

              {/* Contact */}
              <div className="pt-4 border-t border-purple-200/80 flex flex-col gap-2">
                <a href="mailto:info@nigape.com"
                  className="flex items-center gap-2 text-[#1e1b4b] font-semibold text-sm hover:text-[#6d28d9] transition">
                  <span className="text-[#6d28d9]">✉</span>
                  info@nigape.com
                </a>
                <a href="tel:+917428114918"
                  className="flex items-center gap-2 text-[#1e1b4b] font-semibold text-sm hover:text-[#6d28d9] transition">
                  <span className="text-[#6d28d9]">☎</span>
                  +91 74281 14918
                </a>
              </div>
            </div>

            {/* ── Programs col 1 ── */}
            <div className="col-span-1 lg:col-span-2 flex flex-col gap-4">
              <h3 className="text-[#14122b] font-bold relative inline-block pb-2 border-b-2 border-[#6d28d9]/30">
                Programs
              </h3>
              <ul className="flex flex-col gap-3">
                {[
                  { label: "Diploma in GenAI (12 Months)", href: "/courses/diploma-in-generative-ai-prompt-engineering" },
                  { label: "Advanced GenAI (6 Months)", href: "/courses/advanced-generative-ai-prompt-engineering" },
                  { label: "Advanced Certification GenAI", href: "/courses/advanced-certification-in-generative-ai-prompt-engineering" },
                  { label: "GenAI for Professionals", href: "/courses/generative-ai-for-professionals" },
                  
                ].map((item) => (
                  <li key={item.href}>
                    <Link href={item.href}
                      className="text-[#4b4866] hover:text-[#6d28d9] transition-all duration-300 hover:translate-x-1 inline-block text-sm">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* ── Programs col 2 ── */}
            <div className="col-span-1 lg:col-span-2 flex flex-col gap-4">
              <h3 className="text-[#14122b] font-bold relative inline-block pb-2 border-b-2 border-[#6d28d9]/30">
                More Programs
              </h3>
              <ul className="flex flex-col gap-3">
                {[
                  { label: "AI Literacy for Everyone", href: "/courses/ai-literacy-for-everyone" },
                  { label: "NLP Professional", href: "/courses/nlp-professional" },
                  { label: "Computer Vision Professional", href: "/courses/computer-vision-professional" },
                  { label: "Deep Learning Professional", href: "/courses/deep-learning-professional" },
                ].map((item) => (
                  <li key={item.href}>
                    <Link href={item.href}
                      className="text-[#4b4866] hover:text-[#6d28d9] transition-all duration-300 hover:translate-x-1 inline-block text-sm">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* ── Legal ── */}
            <div className="col-span-1 lg:col-span-2 flex flex-col gap-4">
              <h3 className="text-[#14122b] font-bold relative inline-block pb-2 border-b-2 border-[#6d28d9]/30">
                Legal
              </h3>
              <ul className="flex flex-col gap-3">
                {[
                  { label: "Privacy Policy", href: "/privacy-policy" },
                  { label: "Terms of Service", href: "/terms-of-service" },
                  { label: "Terms & Conditions", href: "/terms-and-conditions" },
                  { label: "Disclaimer", href: "/disclaimer" },
                  { label: "Sitemap XML", href: "/sitemap.xml" },
                  { label: "Sitemap", href: "/sitemap" },
                ].map((item) => (
                  <li key={item.href}>
                    {item.href === "/sitemap.xml" ? (
                      <a
                        href={item.href}
                        className="text-[#4b4866] hover:text-[#6d28d9] transition-all duration-300 hover:translate-x-1 inline-block text-sm"
                      >
                        {item.label}
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        className="text-[#4b4866] hover:text-[#6d28d9] transition-all duration-300 hover:translate-x-1 inline-block text-sm"
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* ── Visit Our Campus (Top Right Map) ── */}
            <div className="col-span-1 sm:col-span-2 lg:col-span-3 flex flex-col gap-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-[#14122b] font-bold relative inline-block pb-2 border-b-2 border-[#6d28d9]/30">
                  Visit Our Campus
                </h3>
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#6d28d9]">
                  Location
                </span>
              </div>

              <div className="overflow-hidden rounded-2xl border border-purple-200 bg-white shadow-[0_12px_32px_rgba(109,40,217,0.12)]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3504.9308349192866!2d77.23825707549749!3d28.54179857571441!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce31a443269bd%3A0x3439cdd587d60b18!2sNational%20Institute%20of%20Generative%20Ai%20%26%20Prompt%20Engineering!5e0!3m2!1sen!2sin!4v1790837393023!5m2!1sen!2sin"
                  width="100%"
                  height="210"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  title="NIGAPE location map"
                  className="w-full"
                />
              </div>
            </div>

          </div>

          <div className="mt-8 pt-6 border-t border-purple-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#64748b]">
            <div className="flex items-center gap-2">
              <Copyright className="w-4 h-4" />
              <span>2025 NIGAPE. All rights reserved.</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-[#6d28d9] font-semibold">Online</span>
            </div>
          </div>

        </div>

      </footer>
    </>
  );
}