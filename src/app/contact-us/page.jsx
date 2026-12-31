// app/contact/page.jsx
'use client';

import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { HelpCircle, Mail, MapPin, MessageSquare, Phone } from "lucide-react";


// const navItems = [
//   { name: "About", icon: Info, href: "About" },
//   { name: "Courses", icon: BookOpen, href: "/courses" },
// ];

const socials = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/nigape.official/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 sm:w-6 sm:h-6">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/national-institute-genai-and-prompt-engineering-116711381/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 sm:w-6 sm:h-6">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
];

// const Navbar = memo(() => (
//   <motion.nav
//     initial={{ opacity: 0, y: -30 }}
//     animate={{ opacity: 1, y: 0 }}
//     transition={{ duration: 0.8, delay: 0.3 }}
//     className="fixed top-6 sm:top-8 left-0 right-0 z-50 flex justify-center pointer-events-none px-4"
//   >
//     <div className="pointer-events-auto w-full max-w-4xl">
//       <div
//         className="
//         flex items-center justify-between 
//         px-5 py-4 sm:px-8 sm:py-5 
//         bg-black/70 backdrop-blur-xl 
//         rounded-2xl sm:rounded-full 
//         shadow-2xl border border-white/10
//         overflow-x-auto scrollbar-hide
//       "
//       >
//         {/* Home Button */}
//         <Link
//           href="/"
//           className="
//             flex items-center gap-3 
//             px-5 py-3 rounded-full 
//             text-white font-bold text-sm 
//             bg-gradient-to-r from-purple-500 to-pink-500
//             shadow-lg hover:shadow-purple-500/50 
//             transition-all duration-300 
//             whitespace-nowrap shrink-0
//           "
//         >
//           <Home size={22} strokeWidth={2.8} />
//           <span className="hidden sm:inline">Home</span>
//         </Link>

//         {/* Icons */}
//         <div className="flex items-center gap-5 sm:gap-7 shrink-0">
//           {navItems.map((item) => (
//             <a
//               key={item.name}
//               href={item.href}
//               aria-label={item.name}
//               className="p-3 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-all duration-300 hover:scale-110 shrink-0"
//             >
//               <item.icon size={26} strokeWidth={2.2} />
//             </a>
//           ))}
//         </div>
//       </div>
//     </div>
//   </motion.nav>
// ));

// Navbar.displayName = "ContactNavbar";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    city: "",
    message: "",
  });
  const [submitState, setSubmitState] = useState({ status: "idle", message: "" });
  const [formErrors, setFormErrors] = useState({});

  const courseOptions = [
    "Diploma in Generative AI & Prompt Engineering",
    "Advanced Generative AI & Prompt Engineering",
    "AI Literacy for Everyone",
    "Generative AI for Professionals",
    "NLP Professional",
    "Computer Vision Professional",
    "Deep Learning Professional",
  ];

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = "Name is required";
    if (!formData.email.trim()) errors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) errors.email = "Enter a valid email";
    if (!formData.phone.trim()) errors.phone = "Phone is required";
    else if (!/^[6-9]\d{9}$/.test(formData.phone.replace(/\s|-/g, ""))) errors.phone = "Enter a valid 10-digit Indian mobile number";
    if (!formData.message.trim()) errors.message = "Message is required";
    return errors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) setFormErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }
    setFormErrors({});

    setSubmitState({ status: "submitting", message: "Submitting your request..." });

    try {
      const payload = new URLSearchParams({
        ...formData,
        source: "website-contact-us",
        submittedAt: new Date().toISOString(),
        userAgent: navigator.userAgent,
      });

      const response = await fetch("/api/submit-lead", {
        method: "POST",
        body: payload,
      });

      const data = await response.json();
      if (!response.ok || data.ok === false) {
        throw new Error(data.error || `Status ${response.status}`);
      }

      setSubmitState({
        status: "success",
        message: "Thanks! Your details were submitted successfully.",
      });
      setFormData({ name: "", email: "", phone: "", course: "", city: "", message: "" });
    } catch (error) {
      setSubmitState({
        status: "error",
        message: error instanceof Error ? error.message : "Submission failed. Please try again.",
      });
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "ContactPage",
              "@id": "https://www.nigape.com/contact-us#webpage",
              "url": "https://www.nigape.com/contact-us",
              "name": "Generative AI & Prompt Engineering Course Contact | NIGAPE",
              "description": "Contact NIGAPE for Generative AI and Prompt Engineering courses in Delhi. Get fees, batches, syllabus, admission, registration, and career guidance from our team.",
              "inLanguage": "en-IN",
              "isPartOf": { "@id": "https://www.nigape.com/#website" },
              "about": { "@id": "https://www.nigape.com/#organization" },
              "mainEntity": { "@id": "https://www.nigape.com/#organization" },
              "primaryImageOfPage": {
                "@type": "ImageObject",
                "url": "https://www.nigape.com/Nigapepic/nigape1.png"
              },
              "breadcrumb": { "@id": "https://www.nigape.com/contact-us#breadcrumb" }
            },
            {
              "@type": ["EducationalOrganization", "LocalBusiness"],
              "@id": "https://www.nigape.com/#organization",
              "name": "NIGAPE",
              "alternateName": [
                "National Institute of Generative AI & Prompt Engineering",
                "NIGAPE GK2 Delhi"
              ],
              "url": "https://www.nigape.com/",
              "logo": {
                "@type": "ImageObject",
                "@id": "https://www.nigape.com/#logo",
                "url": "https://www.nigape.com/Nigapepic/nigape.svg",
                "caption": "NIGAPE Logo"
              },
              "image": "https://www.nigape.com/Nigapepic/nigape1.png",
              "description": "India-first institute dedicated to Generative AI and Prompt Engineering careers, offering mentor-led, project-based programs in Delhi and online.",
              "telephone": "+91-7428114918",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Spacetime GK2, near Savitri Cinema Complex",
                "addressLocality": "New Delhi",
                "addressRegion": "Delhi",
                "postalCode": "110048",
                "addressCountry": "IN"
              },
              "location": {
                "@type": "Place",
                "name": "NIGAPE Campus, Spacetime GK2",
                "address": {
                  "@type": "PostalAddress",
                  "streetAddress": "Spacetime GK2, near Savitri Cinema Complex",
                  "addressLocality": "New Delhi",
                  "addressRegion": "Delhi",
                  "postalCode": "110048",
                  "addressCountry": "IN"
                }
              },
              "areaServed": [
                { "@type": "City", "name": "Delhi" },
                { "@type": "Country", "name": "India" }
              ],
              "contactPoint": [
                {
                  "@type": "ContactPoint",
                  "contactType": "admissions",
                  "telephone": "+91-7428114918",
                  "areaServed": "IN",
                  "availableLanguage": ["English", "Hindi"],
                  "url": "https://www.nigape.com/contact-us"
                },
                {
                  "@type": "ContactPoint",
                  "contactType": "customer support",
                  "telephone": "+91-7428114918",
                  "areaServed": "IN",
                  "availableLanguage": ["English", "Hindi"],
                  "url": "https://wa.me/917428114918"
                }
              ],
              "potentialAction": {
                "@type": "CommunicateAction",
                "name": "Request Counseling Call",
                "target": "https://www.nigape.com/contact-us"
              },
              "sameAs": [
                "https://www.linkedin.com/in/national-institute-genai-and-prompt-engineering-116711381/",
                "https://www.instagram.com/nigape.official/"
              ]
            },
            {
              "@type": "BreadcrumbList",
              "@id": "https://www.nigape.com/contact-us#breadcrumb",
              "itemListElement": [
                {
                  "@type": "ListItem",
                  "position": 1,
                  "name": "Home",
                  "item": "https://www.nigape.com/"
                },
                {
                  "@type": "ListItem",
                  "position": 2,
                  "name": "Contact Us",
                  "item": "https://www.nigape.com/contact-us"
                }
              ]
            }
          ]
        }) }}
      />
      <div className="min-h-screen bg-gradient-to-b from-[#faf8ff] via-[#f5f0ff] to-[#ede5ff] text-[#14122b]">
        {/* HERO */}
        <section className="relative overflow-hidden px-4 pb-10 pt-28 text-center sm:px-6 sm:pt-32">
          <div
            className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#c4b5fd]/35 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-[#ddd6fe]/45 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-4xl">
            <span className="inline-flex items-center gap-1.5 rounded-none border border-purple-200 bg-white px-4 py-1 text-xs font-bold tracking-[0.18em] text-[#6d28d9] uppercase shadow-xs">
              <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Contact &amp; Admissions</span>
            </span>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mt-4 text-3xl font-black leading-tight tracking-tight text-[#14122b] sm:text-5xl lg:text-[3.25rem]"
            >
              Contact <span className="text-[#6d28d9]">NIGAPE</span> for Generative AI &amp; Prompt Engineering
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#4b4866] sm:text-lg"
            >
              Have questions about our Generative AI and Prompt Engineering courses in Delhi? Reach out for course fees, batches, syllabus, admissions, and career guidance.
            </motion.p>

            {/* Quick Contact Pills */}
            <div className="mx-auto mt-8 grid max-w-3xl grid-cols-1 gap-3 sm:grid-cols-3">
              <a
                href="tel:+917428114918"
                className="flex items-center justify-center gap-3 rounded-none border border-purple-200 bg-white/95 p-4 shadow-xs transition hover:-translate-y-0.5 hover:border-[#6d28d9]/50 hover:shadow-md"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-none bg-[#ede9fe] text-[#6d28d9]">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="text-left">
                  <span className="block text-[11px] font-bold tracking-wider text-[#64748b] uppercase">Call Us</span>
                  <span className="text-sm font-extrabold text-[#14122b]">+91 74281 14918</span>
                </div>
              </a>

              <a
                href="mailto:info@nigape.com"
                className="flex items-center justify-center gap-3 rounded-none border border-purple-200 bg-white/95 p-4 shadow-xs transition hover:-translate-y-0.5 hover:border-[#6d28d9]/50 hover:shadow-md"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-none bg-[#ede9fe] text-[#6d28d9]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="text-left">
                  <span className="block text-[11px] font-bold tracking-wider text-[#64748b] uppercase">Email Us</span>
                  <span className="text-sm font-extrabold text-[#14122b]">info@nigape.com</span>
                </div>
              </a>

              <div className="flex items-center justify-center gap-3 rounded-none border border-purple-200 bg-white/95 p-4 shadow-xs">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-none bg-[#ede9fe] text-[#6d28d9]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="text-left">
                  <span className="block text-[11px] font-bold tracking-wider text-[#64748b] uppercase">Campus</span>
                  <span className="text-sm font-extrabold text-[#14122b]">GK2, New Delhi</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section className="px-4 pb-20 pt-6 sm:px-6">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* LEFT: FORM CARD (7 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="rounded-none border border-purple-200 bg-white p-6 shadow-[0_20px_50px_rgba(109,40,217,0.12)] sm:p-8 lg:col-span-7"
            >
              <div className="mb-6">
                <h2 className="text-2xl font-extrabold text-[#14122b] sm:text-3xl">
                  We’re happy to <span className="text-[#6d28d9]">help!</span>
                </h2>
                <p className="mt-1.5 text-sm text-[#4b4866] sm:text-base">
                  Share your background and goals, and we’ll suggest the right NIGAPE learning path.
                </p>
              </div>

              <form className="space-y-4" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <input
                      type="text"
                      name="name"
                      placeholder="* Your Name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full rounded-xl border bg-[#faf8ff] px-4 py-3.5 text-sm text-[#14122b] placeholder-[#64748b] transition focus:border-[#6d28d9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-200 ${formErrors.name ? 'border-rose-400' : 'border-purple-200'}`}
                    />
                    {formErrors.name && <p className="mt-1 text-xs font-medium text-rose-600">{formErrors.name}</p>}
                  </div>

                  <div>
                    <input
                      type="email"
                      name="email"
                      placeholder="* Your Email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full rounded-xl border bg-[#faf8ff] px-4 py-3.5 text-sm text-[#14122b] placeholder-[#64748b] transition focus:border-[#6d28d9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-200 ${formErrors.email ? 'border-rose-400' : 'border-purple-200'}`}
                    />
                    {formErrors.email && <p className="mt-1 text-xs font-medium text-rose-600">{formErrors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="* Phone Number"
                      required
                      inputMode="numeric"
                      pattern="[0-9]*"
                      maxLength={10}
                      value={formData.phone}
                      onChange={(e) => { const v = e.target.value.replace(/\D/g, ''); handleChange({ target: { name: 'phone', value: v } }); }}
                      className={`w-full rounded-xl border bg-[#faf8ff] px-4 py-3.5 text-sm text-[#14122b] placeholder-[#64748b] transition focus:border-[#6d28d9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-200 ${formErrors.phone ? 'border-rose-400' : 'border-purple-200'}`}
                    />
                    {formErrors.phone && <p className="mt-1 text-xs font-medium text-rose-600">{formErrors.phone}</p>}
                  </div>

                  <select
                    name="course"
                    value={formData.course}
                    onChange={handleChange}
                    className={`w-full rounded-xl border border-purple-200 bg-[#faf8ff] px-4 py-3.5 text-sm transition focus:border-[#6d28d9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-200 ${formData.course ? 'text-[#14122b]' : 'text-[#64748b]'}`}
                  >
                    <option value="" className="bg-white text-[#64748b]">Course Interested In (optional)</option>
                    {courseOptions.map((c) => (
                      <option key={c} value={c} className="bg-white text-[#14122b]">{c}</option>
                    ))}
                  </select>
                </div>

                <input
                  type="text"
                  name="city"
                  placeholder="City"
                  value={formData.city}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-purple-200 bg-[#faf8ff] px-4 py-3.5 text-sm text-[#14122b] placeholder-[#64748b] transition focus:border-[#6d28d9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-200"
                />

                <div>
                  <textarea
                    rows={4}
                    name="message"
                    placeholder="Tell us about your current background and AI career goal... *"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    className={`w-full resize-none rounded-xl border bg-[#faf8ff] px-4 py-3.5 text-sm text-[#14122b] placeholder-[#64748b] transition focus:border-[#6d28d9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-200 ${formErrors.message ? 'border-rose-400' : 'border-purple-200'}`}
                  />
                  {formErrors.message && <p className="mt-1 text-xs font-medium text-rose-600">{formErrors.message}</p>}
                </div>

                {submitState.status !== "idle" && (
                  <p
                    className={`text-sm font-semibold ${submitState.status === "success" ? "text-emerald-600" : submitState.status === "error" ? "text-rose-600" : "text-[#4b4866]"}`}
                  >
                    {submitState.message}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitState.status === "submitting"}
                  className="w-full rounded-none bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] py-3.5 text-sm font-bold text-white shadow-[0_12px_28px_rgba(109,40,217,0.3)] transition hover:brightness-110 disabled:opacity-60 sm:text-base"
                >
                  {submitState.status === "submitting" ? "Submitting..." : "Request Counseling Call →"}
                </button>
              </form>
            </motion.div>

            {/* RIGHT: CAMPUS INFO, MAP, FAQ & SOCIALS (5 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-6 lg:col-span-5"
            >
              {/* Campus Address + Map */}
              <div className="rounded-none border border-purple-200 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-none bg-[#ede9fe] text-[#6d28d9]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-extrabold text-[#14122b]">Campus Address</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#4b4866]">
                  Spacetime GK2, near Savitri Cinema Complex,<br />
                  New Delhi, Delhi 110048, India
                </p>

                <div className="mt-4 overflow-hidden rounded-none border border-purple-200">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3504.9308349192866!2d77.23825707549749!3d28.54179857571441!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce31a443269bd%3A0x3439cdd587d60b18!2sNational%20Institute%20of%20Generative%20Ai%20%26%20Prompt%20Engineering!5e0!3m2!1sen!2sin!4v1790837393023!5m2!1sen!2sin"
                    width="100%"
                    height="200"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    title="NIGAPE Campus Map"
                    className="w-full"
                  />
                </div>
              </div>

              {/* Quick FAQ Card */}
              <div className="rounded-none border border-purple-200 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-none bg-[#ede9fe] text-[#6d28d9]">
                    <HelpCircle className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-extrabold text-[#14122b]">FAQs</h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4b4866]">
                  Have a quick question? Check our FAQs for instant guidance on courses, eligibility, and placements.
                </p>
                <Link
                  href="/#faq"
                  className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-[#6d28d9] hover:underline"
                >
                  View FAQs →
                </Link>
              </div>

              {/* Socials */}
              <div className="rounded-none border border-purple-200 bg-white p-6 shadow-sm">
                <h3 className="text-lg font-extrabold text-[#14122b]">Follow Us</h3>
                <p className="mt-1 text-xs text-[#4b4866]">
                  Stay connected for AI workshops, student projects &amp; batch updates.
                </p>
                <div className="mt-4 flex gap-3">
                  {socials.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      title={social.name}
                      className="flex h-11 w-11 items-center justify-center rounded-none border border-purple-200 bg-purple-50 text-[#6d28d9] transition hover:scale-105 hover:bg-[#6d28d9] hover:text-white"
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
}
