"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, CheckCircle2, PhoneCall, Send, Sparkles, X } from "lucide-react";
import { courses } from "@/Data/data";

const AUTO_OPEN_DELAY_MS = 60 * 1000; // 1 minute
const SESSION_KEY = "nigape_assistance_interacted";

const GREETING = {
  en: "Hi! I'm **NIGAPE Assistance**, your AI Career Mentor at NIGAPE. Looking to build a high-paying AI career? Our **12-Month Diploma in Generative AI & Prompt Engineering** turns beginners into job-ready AI engineers. Ask me about courses, fees, salaries, or tools!",
  hi: "Namaste! Main **NIGAPE Assistance** hoon, NIGAPE ka AI Career Mentor. Agar aap 2026–2027 me high-paying AI career banana chahte hain, to hamara **12-Month Diploma in Generative AI & Prompt Engineering** best track hai! Courses, fees, salary ya tools ke baare me poochein.",
};

const QUICK_PROMPTS = {
  en: [
    "Why choose the 12-Month Diploma?",
    "What are the fees & EMI?",
    "AI job salaries in India?",
    "Which AI tools will I learn?",
  ],
  hi: [
    "12-Month Diploma kyun best hai?",
    "Fees aur EMI kitni hai?",
    "AI jobs me salary kitni milti hai?",
    "Kaunse AI tools sikhaye jayenge?",
  ],
};

function generateReply(rawQuery, lang) {
  const q = rawQuery.toLowerCase();
  const isHi = lang === "hi";

  const diploma = courses.find((c) =>
    c.slug.includes("diploma-in-generative-ai")
  );
  const diplomaPrice = diploma?.price || "₹1,25,000";
  const diplomaEmi = diploma?.monthlyPrice || "₹10,417";

  // 1. Fees / EMI / Price
  if (/(fee|cost|price|emi|installment|kitna|paisa|kharcha|discount)/.test(q)) {
    return {
      text: isHi
        ? `Hamare flagship **12-Month Diploma in Generative AI & Prompt Engineering** ki fees **${diplomaPrice}** hai (₹1,40,000 se 11% off), aur aap easy **${diplomaEmi}/month** (12 EMIs) me join kar sakte hain! Short-term courses (jaise AI Literacy 1.5 Months ya GenAI for Professionals 4 Months) isse bhi kam fees me available hain — lekin complete job-ready portfolio + internship ke liye **12-Month Diploma** sabse best value deta hai.`
        : `Our flagship **12-Month Diploma in Generative AI & Prompt Engineering** is **${diplomaPrice}** (11% off ₹1,40,000), with easy **${diplomaEmi}/month** (12-month EMI). Shorter tracks like AI Literacy (1.5 Months) and GenAI for Professionals (4 Months) are also available, but the **12-Month Diploma** gives the strongest ROI with internship & placement support.`,
      cta: { label: isHi ? "Enroll / Book Free Counseling" : "Enroll / Book Free Counseling", href: "?enroll=1" },
    };
  }

  // 2. Real-world Salary / Jobs / Placement / Scope
  if (/(salary|package|job|placement|scope|career|income|naukri|earning|demand)/.test(q)) {
    return {
      text: isHi
        ? `Real-world AI market data ke hisaab se India me **Prompt Engineers** ₹8L–₹28L, **Generative AI Developers** ₹10L–₹35L, aur **LLM Fine-Tuning Engineers** ₹14L–₹40L/year earn kar rahe hain (global remote roles \$80K–\$250K+ tak jaate hain)! Isiliye ham **12-Month Diploma** recommend karte hain — isme Python, LLMs, RAG, AI Agents, In-House Internship aur Placement Assistance sab cover hota hai.`
        : `Real-world market data shows **Prompt Engineers** earn ₹8L–₹28L, **GenAI Developers** ₹10L–₹35L, and **LLM Engineers** ₹14L–₹40L/year in India (and \$80K–\$250K+ globally). That’s why our **12-Month Diploma** is built end-to-end with Python, RAG, AI Agents, an In-House Internship, and dedicated Placement Support.`,
      cta: { label: isHi ? "Explore 12-Month Diploma" : "Explore 12-Month Diploma", href: "/courses/diploma-in-generative-ai-prompt-engineering" },
    };
  }

  // 3. Tools / Curriculum / Syllabus
  if (/(tool|syllabus|curriculum|learn|python|chatgpt|gemini|langchain|rag|agent|sikha)/.test(q)) {
    return {
      text: isHi
        ? `NIGAPE me aap 50+ real AI tools seekhte hain: **ChatGPT, Gemini, Meta AI, Midjourney, DALL·E, LangChain, Python, Power BI, Notion, Zapier, RAG pipelines, aur Autonomous AI Agents**. Hamara **12-Month Diploma** month-by-month foundations se lekar 2 Capstone Projects + Portfolio tak le jata hai!`
        : `You’ll master real industry tools: **ChatGPT, Gemini, Meta AI, Midjourney, DALL·E, LangChain, Python, Power BI, Notion, Zapier, RAG pipelines, and AI Agents**. In the **12-Month Diploma**, you progress from Python & Prompting to fine-tuning, 2 Capstone Projects, and a full career portfolio.`,
      cta: { label: isHi ? "View Diploma Syllabus" : "View Diploma Syllabus", href: "/courses/diploma-in-generative-ai-prompt-engineering" },
    };
  }

  // 4. Diploma / Best course recommendation
  if (/(diploma|best|which course|kaunsa|recommend|beginner|12th|career switch)/.test(q)) {
    return {
      text: isHi
        ? `Beginners, 12th-pass students aur career switchers ke liye **Diploma in Generative AI & Prompt Engineering (12 Months)** hamara #1 recommended program hai! Isme coding zero se sikhayi jati hai + live mentorship, in-house internship, aur placement support milta hai. Kya aap free demo class book karna chahenge?`
        : `For beginners, 12th-pass learners, and career switchers, our **12-Month Diploma in Generative AI & Prompt Engineering** is the #1 choice! You learn from scratch with live mentors, an in-house internship, and placement prep. Want to book a free counseling session?`,
      cta: { label: isHi ? "Join 12-Month Diploma" : "Join 12-Month Diploma", href: "/courses/diploma-in-generative-ai-prompt-engineering" },
    };
  }

  // 5. Campus / Location / Contact / Online / Offline
  if (/(where|location|address|delhi|gk2|online|offline|contact|phone|call|campus)/.test(q)) {
    return {
      text: isHi
        ? `NIGAPE campus **GK2, New Delhi** me hai aur classes **Online + Offline** dono modes me available hain. Direct counseling ke liye call/WhatsApp karein: **+91 74281 14918**. Hum Skill India, Digital India aur Google Partner aligned training provide karte hain.`
        : `NIGAPE is located in **GK2, New Delhi** and offers both **Online & Offline** batches. Call or WhatsApp us directly at **+91 74281 14918** to book a campus visit or live demo for the 12-Month Diploma.`,
      cta: { label: isHi ? "Contact Admissions" : "Contact Admissions", href: "/contact-us" },
    };
  }

  // 6. Other courses (PG / Degree / Literacy / NLP / CV / DL)
  if (/(pg|degree|bachelor|literacy|nlp|computer vision|deep learning|all course|program)/.test(q)) {
    return {
      text: isHi
        ? `NIGAPE 8 specialized programs offer karta hai — **12-Month Diploma**, **Advanced GenAI (6 Months)**, **AI Literacy (1.5 Months)**, **GenAI for Professionals (4 Months)**, **NLP / Computer Vision / Deep Learning**, plus **3-Year UG Degree** aur **2-Year PG in AI**. Sabse zyada placements hamare **12-Month Diploma** se hote hain!`
        : `NIGAPE offers 8 specialized courses — **12-Month Diploma**, **Advanced GenAI (6 Months)**, **AI Literacy (1.5 Months)**, **GenAI for Professionals (4 Months)**, **NLP / Computer Vision / Deep Learning**, plus **3-Year UG Degree** & **2-Year PG in AI**. Most career-focused learners pick our **12-Month Diploma** for full-stack AI mastery.`,
      cta: { label: isHi ? "Compare All Courses" : "Compare All Courses", href: "/courses" },
    };
  }

  // Default persuasive fallback
  return {
    text: isHi
      ? `Badhiya sawal! Agar aap real-world AI career (Prompt Engineering, LLMs, RAG, AI Agents) build karna chahte hain, to hamara **12-Month Diploma in Generative AI & Prompt Engineering** (${diplomaEmi}/month EMI) aapko zero se job-ready banata hai. Aap fees, syllabus, tools ya placement ke baare me pooch sakte hain!`
      : `Great question! If you want a strong AI career in Prompt Engineering, LLMs, RAG, and AI Agents, our **12-Month Diploma in Generative AI & Prompt Engineering** (${diplomaEmi}/month EMI) takes you from zero to job-ready with live projects and placement support. Ask me about fees, syllabus, or salaries!`,
    cta: { label: isHi ? "Explore 12-Month Diploma" : "Explore 12-Month Diploma", href: "/courses/diploma-in-generative-ai-prompt-engineering" },
  };
}

export default function NidadsAssistant() {
  const pathname = usePathname();
  const isAdminRoute = (pathname || "").toLowerCase().startsWith("/admin");

  const [isOpen, setIsOpen] = useState(false);
  const [lang, setLang] = useState("en"); // Default English
  const [input, setInput] = useState("");
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [leadForm, setLeadForm] = useState({
    name: "",
    phone: "",
    email: "",
    course: "Diploma in Generative AI & Prompt Engineering (12 Months)",
  });
  const [leadSubmitting, setLeadSubmitting] = useState(false);
  const [leadError, setLeadError] = useState("");
  const [messages, setMessages] = useState([
    { id: "welcome", role: "bot", text: GREETING.en, cta: { label: "Explore 12-Month Diploma", href: "/courses/diploma-in-generative-ai-prompt-engineering" } },
  ]);
  const listRef = useRef(null);
  const nextIdRef = useRef(1);

  // Auto-open compact side chat after 5 minutes on the site
  useEffect(() => {
    if (isAdminRoute) return undefined;
    try {
      if (sessionStorage.getItem(SESSION_KEY) === "1") return undefined;
    } catch {
      // ignore
    }

    const timer = setTimeout(() => {
      setIsOpen(true);
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // ignore
      }
    }, AUTO_OPEN_DELAY_MS);

    return () => clearTimeout(timer);
  }, [isAdminRoute]);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  if (isAdminRoute) return null;

  const handleToggleLang = (nextLang) => {
    setLang(nextLang);
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === "welcome") {
        return [
          {
            id: "welcome",
            role: "bot",
            text: GREETING[nextLang],
            cta: {
              label: nextLang === "hi" ? "12-Month Diploma Dekhein" : "Explore 12-Month Diploma",
              href: "/courses/diploma-in-generative-ai-prompt-engineering",
            },
          },
        ];
      }
      return prev;
    });
  };

  const sendMessage = (rawText) => {
    const clean = rawText.trim();
    if (!clean) return;

    const uid = nextIdRef.current++;
    const bid = nextIdRef.current++;
    const userMsg = { id: `u-${uid}`, role: "user", text: clean };
    const reply = generateReply(clean, lang);
    const botMsg = {
      id: `b-${bid}`,
      role: "bot",
      text: reply.text,
      cta: reply.cta,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // ignore
    }
  };

  const handleClose = () => {
    setIsOpen(false);
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // ignore
    }
  };

  const handleLeadSubmit = async (event) => {
    event.preventDefault();
    const name = leadForm.name.trim();
    const phone = leadForm.phone.trim();
    const email = leadForm.email.trim();

    if (!name || !phone || !email) {
      setLeadError(
        lang === "hi"
          ? "Kripya apna naam, phone number aur email bharein."
          : "Please fill in your name, phone number, and email."
      );
      return;
    }

    setLeadSubmitting(true);
    setLeadError("");

    try {
      await fetch("/api/submit-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          course: leadForm.course,
          source: "nigape-assistance-chatbot",
        }),
      }).catch(() => null);

      const botId = nextIdRef.current++;
      setMessages((prev) => [
        ...prev,
        {
          id: `b-${botId}`,
          role: "bot",
          text:
            lang === "hi"
              ? `Dhanyavaad **${name}**! Aapki request **${leadForm.course}** ke liye receive ho gayi hai. Hamare NIGAPE counselor jald hi aapko **${phone}** par call karenge.`
              : `Thank you **${name}**! Your callback request for **${leadForm.course}** is confirmed. Our NIGAPE counselor will reach out to you on **${phone}** shortly.`,
          cta: {
            label: lang === "hi" ? "12-Month Diploma Dekhein" : "Explore 12-Month Diploma",
            href: "/courses/diploma-in-generative-ai-prompt-engineering",
          },
        },
      ]);
      setLeadForm({
        name: "",
        phone: "",
        email: "",
        course: "Diploma in Generative AI & Prompt Engineering (12 Months)",
      });
      setShowLeadForm(false);
    } finally {
      setLeadSubmitting(false);
    }
  };

  return (
    <div className="fixed bottom-20 left-4 z-[9998] sm:bottom-6 sm:left-6">
      {/* Compact Side Chat Window */}
      {isOpen && (
        <div
          className="mb-3 flex w-[calc(100vw-2rem)] max-w-[360px] flex-col overflow-hidden rounded-3xl border border-purple-200 bg-white text-[#14122b] shadow-[0_24px_60px_rgba(109,40,217,0.28)]"
          role="dialog"
          aria-label="NIGAPE Assistance chat"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-2 bg-gradient-to-r from-[#6d28d9] to-[#7c3aed] px-4 py-3 text-white">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border-2 border-white/80 bg-white shadow-sm">
                <img
                  src="/Nigapepic/bot-avatar.png"
                  alt="NIGAPE Assistance"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="truncate text-sm font-extrabold">NIGAPE Assistance</span>
                  <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400" />
                </div>
                <p className="text-[10px] text-purple-100">
                  {lang === "hi" ? "AI Career & Diploma Mentor" : "AI Career & Diploma Mentor"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              {/* Language Switcher EN / HI */}
              <div className="flex rounded-full bg-white/15 p-0.5 text-[10px] font-bold">
                <button
                  type="button"
                  onClick={() => handleToggleLang("en")}
                  className={`rounded-full px-2 py-0.5 transition ${
                    lang === "en" ? "bg-white text-[#6d28d9]" : "text-white hover:bg-white/10"
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => handleToggleLang("hi")}
                  className={`rounded-full px-2 py-0.5 transition ${
                    lang === "hi" ? "bg-white text-[#6d28d9]" : "text-white hover:bg-white/10"
                  }`}
                >
                  HI
                </button>
              </div>

              {/* Close (×) */}
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close chat"
                className="rounded-full p-1 text-white/90 transition hover:bg-white/20 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div
            ref={listRef}
            className="max-h-[300px] space-y-3 overflow-y-auto bg-[#faf8ff] p-3.5 text-xs"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                    msg.role === "user"
                      ? "rounded-br-sm bg-[#6d28d9] text-white"
                      : "rounded-bl-sm border border-purple-100 bg-white text-[#1e1b4b] shadow-sm"
                  }`}
                >
                  <p>
                    {msg.text.split("**").map((chunk, i) =>
                      i % 2 === 1 ? (
                        <strong key={i} className="font-bold">
                          {chunk}
                        </strong>
                      ) : (
                        <span key={i}>{chunk}</span>
                      )
                    )}
                  </p>
                  {msg.cta && msg.role === "bot" && (
                    <Link
                      href={msg.cta.href}
                      className="mt-2 inline-flex items-center gap-1 rounded-full bg-purple-100 px-3 py-1 text-[11px] font-bold text-[#6d28d9] transition hover:bg-purple-200"
                    >
                      <Sparkles className="h-3 w-3" />
                      <span>{msg.cta.label}</span>
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Suggestion Chips + Callback Form Toggle */}
          <div className="flex flex-wrap gap-1.5 border-t border-purple-100 bg-white px-3 py-2">
            <button
              type="button"
              onClick={() => {
                setLeadError("");
                setShowLeadForm((prev) => !prev);
              }}
              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-bold transition ${
                showLeadForm
                  ? "border-[#6d28d9] bg-[#6d28d9] text-white"
                  : "border-[#6d28d9] bg-purple-100 text-[#6d28d9] hover:bg-purple-200"
              }`}
            >
              <PhoneCall className="h-3 w-3" />
              <span>{lang === "hi" ? "Free Counseling / Callback" : "Book Free Callback"}</span>
            </button>

            {QUICK_PROMPTS[lang].map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => {
                  setShowLeadForm(false);
                  sendMessage(prompt);
                }}
                className="rounded-full border border-purple-200 bg-purple-50/70 px-2.5 py-1 text-[10px] font-semibold text-[#6d28d9] transition hover:bg-purple-100"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Inline Lead Capture Form */}
          {showLeadForm && (
            <form
              onSubmit={handleLeadSubmit}
              className="space-y-2 border-t border-purple-100 bg-[#faf8ff] p-3"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-[#6d28d9]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>
                    {lang === "hi" ? "Free Demo & Counseling Form" : "Get Free Counseling & Brochure"}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => setShowLeadForm(false)}
                  className="text-[10px] font-bold text-[#64748b] hover:text-[#14122b]"
                >
                  {lang === "hi" ? "Band karein" : "Cancel"}
                </button>
              </div>

              <input
                type="text"
                required
                value={leadForm.name}
                onChange={(e) => setLeadForm((p) => ({ ...p, name: e.target.value }))}
                placeholder={lang === "hi" ? "Aapka Naam *" : "Full Name *"}
                className="w-full rounded-xl border border-purple-200 bg-white px-3 py-1.5 text-xs text-[#14122b] outline-none focus:border-[#6d28d9]"
              />
              <input
                type="tel"
                required
                value={leadForm.phone}
                onChange={(e) => setLeadForm((p) => ({ ...p, phone: e.target.value }))}
                placeholder={lang === "hi" ? "Phone Number *" : "Phone Number *"}
                className="w-full rounded-xl border border-purple-200 bg-white px-3 py-1.5 text-xs text-[#14122b] outline-none focus:border-[#6d28d9]"
              />
              <input
                type="email"
                required
                value={leadForm.email}
                onChange={(e) => setLeadForm((p) => ({ ...p, email: e.target.value }))}
                placeholder={lang === "hi" ? "Email Address *" : "Email Address *"}
                className="w-full rounded-xl border border-purple-200 bg-white px-3 py-1.5 text-xs text-[#14122b] outline-none focus:border-[#6d28d9]"
              />
              <select
                value={leadForm.course}
                onChange={(e) => setLeadForm((p) => ({ ...p, course: e.target.value }))}
                aria-label="Select course"
                className="w-full rounded-xl border border-purple-200 bg-white px-3 py-1.5 text-xs text-[#14122b] outline-none focus:border-[#6d28d9]"
              >
                <option value="Diploma in Generative AI & Prompt Engineering (12 Months)">
                  Diploma in Generative AI &amp; Prompt Engineering (12M)
                </option>
                {courses
                  .filter((c) => !c.slug.includes("diploma-in-generative-ai"))
                  .map((c) => (
                    <option key={c.id} value={c.title}>
                      {c.title}
                    </option>
                  ))}
              </select>

              {leadError && <p className="text-[11px] font-semibold text-red-600">{leadError}</p>}

              <button
                type="submit"
                disabled={leadSubmitting}
                className="w-full rounded-full bg-gradient-to-r from-[#6d28d9] to-[#7c3aed] py-2 text-xs font-bold text-white shadow-sm transition hover:brightness-110 disabled:opacity-60"
              >
                {leadSubmitting
                  ? lang === "hi"
                    ? "Submit ho raha hai..."
                    : "Submitting..."
                  : lang === "hi"
                  ? "Request Callback"
                  : "Request Free Callback"}
              </button>
            </form>
          )}

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2 border-t border-purple-100 bg-white p-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                lang === "hi"
                  ? "Course, fees ya salary poochein..."
                  : "Ask about courses, fees, or AI careers..."
              }
              className="flex-1 rounded-full border border-purple-200 bg-[#faf8ff] px-3.5 py-2 text-xs text-[#14122b] outline-none focus:border-[#6d28d9]"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#6d28d9] text-white transition hover:bg-[#5b21b6]"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}

      {/* Circular Bot Launcher with Clear Robot Image */}
      <button
        type="button"
        onClick={() => {
          setIsOpen((prev) => !prev);
          try {
            sessionStorage.setItem(SESSION_KEY, "1");
          } catch {
            // ignore
          }
        }}
        aria-label="Open NIGAPE Assistance AI chat"
        title="Chat with NIGAPE Assistance"
        className="group relative flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#6d28d9] bg-white p-1 shadow-[0_12px_32px_rgba(109,40,217,0.35)] transition-transform duration-200 hover:scale-105"
      >
        <div className="h-full w-full overflow-hidden rounded-full bg-purple-50">
          <img
            src="/Nigapepic/bot-avatar.png"
            alt="NIGAPE Assistance bot"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex h-4 w-4 rounded-full border-2 border-white bg-emerald-500" />
        </span>
      </button>
    </div>
  );
}
