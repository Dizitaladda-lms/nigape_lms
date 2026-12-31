"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Users } from "lucide-react";

const STUDENTS = [
  {
    name: "Disha",
    course: "Generative AI & Prompt Engineering",
    comment:
      "Hands-on prompting, real AI tools, and mentor support helped me build strong practical confidence.",
    github: "https://github.com/rajputdisha62-gif",
    linkedin: "https://www.linkedin.com/in/disha-rajput-25445632a",
  },
  {
    name: "Jaspreet Singh",
    course: "Generative AI & Prompt Engineering",
    comment:
      "Structured projects and daily mentor guidance made complex LLM workflows easy to master.",
    github: "https://github.com/jasperr13",
    linkedin: "https://www.linkedin.com/in/jaspreet-singh-048664429?trk=contact-info",
  },
  {
    name: "Prince Singla",
    course: "Generative AI & Prompt Engineering",
    comment:
      "Practical sessions on GenAI tools and real-world use cases gave my portfolio a real edge.",
    github: "https://github.com/princesingla1010",
    linkedin: "https://www.linkedin.com/in/prince-singla-a69057400",
  },
  {
    name: "Tushar Kumar",
    course: "Data Analytics",
    comment:
      "Built real projects like my Expense Tracker and gained confidence with data workflows.",
    github: "https://github.com/Tusharkumar202/Expense-tracker-",
    linkedin: "https://www.linkedin.com/in/tushar202/",
  },
  {
    name: "Piyush Rawat",
    course: "Data Science",
    comment:
      "Project-based learning and clear explanations turned tough data science concepts into strengths.",
    github: "https://github.com/clusterZX98",
    linkedin: "https://www.linkedin.com/in/piyush-rawat-571579406",
  },
  {
    name: "Jai Prakash Singh",
    course: "Data Science",
    comment:
      "Great mentorship and practical assignments that prepare you directly for industry interviews.",
    github: "https://github.com/Jai3502",
    linkedin: "https://www.linkedin.com/in/jai-prakash-066a8a3a3",
  },
  {
    name: "Pranjal Panthri",
    course: "Data Analytics",
    comment:
      "Supportive faculty and real datasets helped me level up my analytics and GitHub portfolio.",
    github: "https://github.com/Pranjal-withcodes",
    linkedin: "https://www.linkedin.com/in/pranjal-panthri-5a483433b",
  },
  {
    name: "Nirali Shingadiya",
    course: "Data Analytics",
    comment:
      "Clear step-by-step teaching and practical dashboards made learning analytics enjoyable.",
    github: "https://github.com/Niralishingadiya",
    linkedin: "https://www.linkedin.com/in/nirali-shingadiya-957827383",
  },
  {
    name: "Dhruv Tanwar",
    course: "Data Analytics",
    comment:
      "Consistent practice on real-world projects and active mentor feedback boosted my skills.",
    github: "https://github.com/Tanwar00",
    linkedin: "https://www.linkedin.com/in/dhruv-tanwar-28b961393",
  },
  {
    name: "Dhruv Yadav",
    course: "Data Analytics",
    comment:
      "Hands-on analytics training and portfolio reviews helped me showcase my work cleanly.",
    github: "https://github.com/dhruv-xz",
    linkedin: "https://www.linkedin.com/in/dhruvyadav22",
  },
  {
    name: "Syed Nabeel Rehman",
    course: "Data Analytics",
    comment:
      "Practical tools and supportive mentors made every module engaging and career-oriented.",
    github: "https://github.com/NabeelR07",
    linkedin: "https://www.linkedin.com/in/nabeel-rehman-1a735a427",
  },
  {
    name: "Eshu",
    course: "Data Science",
    comment:
      "Working on live data science problems gave me strong coding and analytical confidence.",
    github: "https://github.com/eshu-05",
    linkedin: "https://www.linkedin.com/in/eshu-kumar-079475215",
  },
  {
    name: "Gaurav Gautam",
    course: "Data Analytics",
    comment:
      "Practical classroom sessions and real case studies helped me build job-ready skills.",
    github: "https://github.com/gauravgautam1178",
    linkedin: "https://www.linkedin.com/in/gaurav-gautam-163079455",
  },
  {
    name: "Sahil Sharma",
    course: "Data Analytics",
    comment:
      "Great learning environment with focus on real projects, GitHub portfolios, and career growth.",
    github: "https://github.com/Sahil15-tech",
    linkedin: "https://www.linkedin.com/in/sahil-sharma-15151515151515151515/",
  },
  {
    name: "Abhinav Singhal",
    course: "Data Analytics",
    comment:
      "Hands-on assignments and regular feedback helped me sharpen my analytical problem-solving.",
    github: "https://github.com/itzabhin",
    linkedin: null,
  },
  {
    name: "Rohit",
    course: "Data Analytics",
    comment:
      "Supportive mentors and real datasets helped me turn concepts into practical projects.",
    github: "https://github.com/rs8276937-oss",
    linkedin: "https://www.linkedin.com/in/rohit-duggal-673b26254/",
  },
  {
    name: "Gulshan Mandal",
    course: "Data Analytics",
    comment:
      "Building end-to-end analysis projects on GitHub prepared me well for real industry roles.",
    github: "https://github.com/gulshanmandal8826-gif/Data_Analysis_projects.git",
    linkedin: "https://www.linkedin.com/in/gulshan-mandal-3a9764420",
  },
  {
    name: "Aastha",
    course: "Data Analytics",
    comment:
      "Friendly mentors and practical training sessions made learning data analytics super smooth.",
    github: null,
    linkedin: null,
  },
];

function GithubSvg() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55 0-.27-.01-1.16-.02-2.1-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.78 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.77.11 3.06.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.67.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedInSvg() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.55V9h3.57v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

function getInitials(name) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

export default function StudentProfilesCarousel() {
  const trackRef = useRef(null);
  const [paused, setPaused] = useState(false);

  const scrollByCard = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 340, behavior: "smooth" });
  };

  useEffect(() => {
    if (paused) return undefined;
    let frameId;
    let lastTime = performance.now();

    const step = (now) => {
      const el = trackRef.current;
      const dt = now - lastTime;
      lastTime = now;
      if (el) {
        el.scrollLeft += (dt * 0.055); // smooth continuous glide (~55px/sec)
        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0 && el.scrollLeft >= halfWidth) {
          el.scrollLeft -= halfWidth;
        }
      }
      frameId = requestAnimationFrame(step);
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [paused]);

  return (
    <section
      className="relative bg-gradient-to-b from-[#f3edff] via-[#faf8ff] to-white px-5 pb-16 pt-6 text-[#14122b] sm:px-8"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto max-w-7xl">
        {/* Header + Carousel Controls */}
        <div className="mb-8 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-none border border-purple-200 bg-white px-3.5 py-1 text-[11px] font-bold tracking-[0.18em] text-[#6d28d9] uppercase shadow-sm">
            <Users className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Student Community &amp; Portfolios</span>
          </span>
          <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#14122b] sm:text-4xl">
            Meet Our <span className="text-[#6d28d9]">Learners</span> &amp; Their Profiles
          </h2>
          <p className="mx-auto mt-2.5 max-w-2xl text-sm text-[#4b4866] sm:text-base">
            Explore real GitHub repositories and LinkedIn portfolios built by NIGAPE learners.
          </p>

          <div className="mt-5 flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Previous student cards"
              className="flex h-10 w-10 items-center justify-center rounded-none border border-purple-200 bg-white text-[#6d28d9] shadow-sm transition hover:bg-purple-50"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Next student cards"
              className="flex h-10 w-10 items-center justify-center rounded-none border border-purple-200 bg-white text-[#6d28d9] shadow-sm transition hover:bg-purple-50"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Continuous Infinite Carousel Track */}
        <div
          ref={trackRef}
          className="flex gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {[...STUDENTS, ...STUDENTS].map((student, index) => (
            <article
              key={`${student.name}-${index}`}
              className="flex w-[300px] shrink-0 flex-col justify-between rounded-none border border-purple-100 bg-white p-5 shadow-[0_12px_32px_rgba(109,40,217,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-purple-300 sm:w-[325px]"
            >
              <div>
                {/* Student Header */}
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#7c3aed] to-[#6d28d9] text-sm font-extrabold text-white shadow-sm">
                    {getInitials(student.name)}
                  </div>
                  <div className="min-w-0">
                    <h3 className="truncate text-base font-extrabold text-[#14122b]">
                      {student.name}
                    </h3>
                    <span className="inline-block rounded-full bg-purple-50 px-2.5 py-0.5 text-[10px] font-bold text-[#6d28d9]">
                      {student.course}
                    </span>
                  </div>
                </div>

                {/* Comment */}
                <div className="mt-4 flex gap-2 text-xs leading-relaxed text-[#4b4866]">
                  <Quote className="mt-0.5 h-4 w-4 shrink-0 text-purple-300" aria-hidden="true" />
                  <p>{student.comment}</p>
                </div>
              </div>

              {/* Social Icon Links (GitHub & LinkedIn) */}
              <div className="mt-5 flex items-center justify-between border-t border-purple-100 pt-3.5">
                <span className="text-[11px] font-semibold text-[#64748b]">
                  Verified Learner
                </span>
                <div className="flex items-center gap-2">
                  {student.github && (
                    <a
                      href={student.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${student.name} GitHub profile`}
                      title="View GitHub"
                      className="flex h-8 w-8 items-center justify-center rounded-none border border-purple-200 bg-[#faf8ff] text-[#14122b] transition hover:border-[#6d28d9] hover:bg-[#6d28d9] hover:text-white"
                    >
                      <GithubSvg />
                    </a>
                  )}
                  {student.linkedin && (
                    <a
                      href={student.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${student.name} LinkedIn profile`}
                      title="View LinkedIn"
                      className="flex h-8 w-8 items-center justify-center rounded-none border border-purple-200 bg-[#faf8ff] text-[#0a66c2] transition hover:border-[#0a66c2] hover:bg-[#0a66c2] hover:text-white"
                    >
                      <LinkedInSvg />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
