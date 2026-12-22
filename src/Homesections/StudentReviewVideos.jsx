import { CheckCircle2, PlayCircle, Star } from "lucide-react";

const REVIEW_VIDEOS = [
  {
    id: "disha",
    name: "Disha",
    role: "Generative AI & Prompt Engineering Student",
    src: "/videos/disha-review.mp4",
    highlight: "Practical GenAI training & mentor guidance at NIGAPE",
  },
  {
    id: "mervin",
    name: "Mervin",
    role: "Generative AI & Prompt Engineering Student",
    src: "/videos/mervin-review.mp4",
    highlight: "Hands-on AI tools, live projects & career confidence",
  },
  {
    id: "pradeep",
    name: "Pradeep",
    role: "Generative AI & Prompt Engineering Student",
    src: "/videos/pradeep-review.mp4",
    highlight: "Real-world AI workflows & supportive faculty mentorship",
  },
  {
    id: "karan",
    name: "Karan",
    role: "Generative AI & Prompt Engineering Student",
    src: "/videos/karan-review.mp4",
    highlight: "Project-based learning & practical prompt engineering",
  },
  {
    id: "zubair",
    name: "Zubair",
    role: "Generative AI & Prompt Engineering Student",
    src: "/videos/zubair-review.mp4",
    highlight: "Practical AI skills & career-focused mentorship",
  },
];

export default function StudentReviewVideos() {
  return (
    <section className="relative bg-gradient-to-b from-white via-[#f8f5ff] to-[#f3edff] px-5 py-16 text-[#14122b] sm:px-8">
      <div className="mx-auto max-w-[1400px]">
        {/* Header */}
        <div className="mb-10 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-200 bg-white px-4 py-1 text-xs font-bold tracking-[0.2em] text-[#6d28d9] uppercase shadow-sm">
            <PlayCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Student Reviews</span>
          </span>

          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#14122b] sm:text-4xl">
            What Our <span className="text-[#6d28d9]">Students Say</span>
          </h2>
          <p className="mx-auto mt-2.5 max-w-2xl text-sm text-[#4b4866] sm:text-base">
            Watch real feedback from NIGAPE students learning Generative AI, Prompt Engineering, and real-world AI tools.
          </p>
        </div>

        {/* Video Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {REVIEW_VIDEOS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col overflow-hidden rounded-3xl border border-purple-100 bg-white p-3.5 shadow-[0_16px_42px_rgba(109,40,217,0.1)] transition-all duration-300 hover:-translate-y-1 hover:border-purple-300"
            >
              <div className="relative overflow-hidden rounded-2xl bg-[#0d091a]">
                <video
                  src={item.src}
                  controls
                  playsInline
                  preload="metadata"
                  className="h-[360px] w-full object-contain sm:h-[380px]"
                />
              </div>

              <div className="mt-4 flex items-center justify-between gap-3 px-1">
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-lg font-extrabold text-[#14122b]">
                      {item.name}
                    </h3>
                    <CheckCircle2
                      className="h-4 w-4 text-[#6d28d9]"
                      aria-label="Verified Student"
                    />
                  </div>
                  <p className="text-xs font-medium text-[#4b4866]">{item.role}</p>
                  <p className="mt-1 text-xs font-semibold text-[#6d28d9]">
                    {item.highlight}
                  </p>
                </div>

                <div
                  className="flex shrink-0 items-center gap-0.5 rounded-full bg-amber-50 px-2.5 py-1 text-amber-500"
                  aria-label="5 out of 5 stars"
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
