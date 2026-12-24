import { PlayCircle } from "lucide-react";

const REVIEW_VIDEOS = [
  { id: "disha", name: "Disha", src: "/videos/disha-review.mp4", poster: "/videos/covers/disha-cover.jpg" },
  { id: "mervin", name: "Mervin", src: "/videos/mervin-review.mp4", poster: "/videos/covers/mervin-cover.jpg" },
  { id: "pradeep", name: "Pradeep", src: "/videos/pradeep-review.mp4", poster: "/videos/covers/pradeep-cover.jpg" },
  { id: "karan", name: "Karan", src: "/videos/karan-review.mp4", poster: "/videos/covers/karan-cover.jpg" },
  { id: "zubair", name: "Zubair", src: "/videos/zubair-review.mp4", poster: "/videos/covers/zubair-cover.jpg" },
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

        {/* Full-Edge Video Cards (No text or stars underneath) */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {REVIEW_VIDEOS.map((item) => (
            <article
              key={item.id}
              className="overflow-hidden rounded-3xl border border-purple-200/80 bg-black shadow-[0_16px_42px_rgba(109,40,217,0.12)] transition-transform duration-300 hover:-translate-y-1"
            >
              <video
                src={item.src}
                poster={item.poster}
                controls
                playsInline
                preload="metadata"
                aria-label={`${item.name} student review video`}
                className="aspect-[9/16] w-full object-cover block"
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
