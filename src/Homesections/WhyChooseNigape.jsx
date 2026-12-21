import Link from "next/link";
import { Star } from "lucide-react";

const WHY_CARDS = [
  {
    num: "01",
    title: "Career & Placement Support",
    description:
      "Get guidance with resume building, interview preparation and placement assistance.",
    image: "/Nigapepic/why-01.png",
    href: "/contact-us",
  },
  {
    num: "02",
    title: "Lifetime Support",
    description:
      "Get guidance beyond your course with ongoing support.",
    image: "/Nigapepic/why-02.png",
    href: "/about-us",
  },
  {
    num: "03",
    title: "AI-Integrated Courses",
    description:
      "Build skills with modern AI tools and technologies.",
    image: "/Nigapepic/why-03.png",
    href: "/courses",
  },
  {
    num: "04",
    title: "In-House Internship",
    description:
      "Gain practical exposure through an internship at NIGAPE.",
    image: "/Nigapepic/why-04.png",
    href: "/courses",
  },
  {
    num: "05",
    title: "Live Projects",
    description:
      "Work on live projects and build a portfolio of practical work.",
    image: "/Nigapepic/why-05.png",
    href: "/courses",
  },
  {
    num: "06",
    title: "Online & Offline Classes",
    description:
      "Choose online or in-person classes to fit your schedule.",
    image: "/Nigapepic/why-06.png",
    href: "/contact-us",
  },
];

export default function WhyChooseNigape() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#f8f5ff] to-[#f3edff] px-5 py-16 text-[#14122b] sm:px-8">
      <div className="relative z-10 mx-auto max-w-[1400px]">
        {/* Header with centered pill badge and horizontal lines */}
        <div className="mb-12 text-center">
          <div className="mx-auto mb-4 flex max-w-md items-center justify-center gap-3">
            <span className="h-px flex-1 bg-purple-200" />
            <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-200 bg-white px-4 py-1 text-[11px] font-bold tracking-[0.18em] text-[#6d28d9] uppercase shadow-sm">
              <Star className="h-3.5 w-3.5 fill-[#6d28d9] text-[#6d28d9]" aria-hidden="true" />
              <span>Why Choose NIGAPE</span>
            </span>
            <span className="h-px flex-1 bg-purple-200" />
          </div>

          <h2 className="text-3xl font-extrabold tracking-tight text-[#14122b] sm:text-4xl lg:text-[2.6rem]">
            More Than Learning.{" "}
            <span className="relative inline-block text-[#6d28d9]">
              Build Your Future.
              <svg
                viewBox="0 0 260 12"
                className="absolute -bottom-1.5 left-0 h-2.5 w-full text-[#7c3aed]"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 8C75 2 180 2 257 8"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#4b4866] sm:text-base">
            Learn practical AI skills with expert guidance, real-world projects and career-focused training.
          </p>
        </div>

        {/* 6 Feature Cards Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {WHY_CARDS.map((card) => (
            <article
              key={card.num}
              className="group relative flex items-center justify-between gap-3 overflow-hidden rounded-3xl border border-purple-100 bg-white/95 p-6 shadow-[0_12px_34px_rgba(109,40,217,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-purple-300 hover:shadow-[0_18px_44px_rgba(109,40,217,0.15)]"
            >
              {/* Left Content */}
              <div className="relative z-10 flex min-w-0 flex-1 flex-col items-start">
                <span className="inline-flex items-center justify-center rounded-full bg-[#6d28d9] px-3 py-0.5 text-xs font-extrabold text-white shadow-sm">
                  {card.num}
                </span>

                <h3 className="mt-3 text-lg font-extrabold leading-snug text-[#14122b]">
                  {card.title}
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-[#4b4866] sm:text-[13px]">
                  {card.description}
                </p>

                <Link
                  href={card.href}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] px-4 py-2 text-xs font-bold text-white shadow-[0_8px_18px_rgba(109,40,217,0.25)] transition hover:brightness-110"
                >
                  <span>Explore More</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>

              {/* Right 3D Illustration */}
              <div className="relative z-10 w-32 shrink-0 sm:w-36">
                <img
                  src={card.image}
                  alt={card.title}
                  loading="lazy"
                  className="h-auto w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
