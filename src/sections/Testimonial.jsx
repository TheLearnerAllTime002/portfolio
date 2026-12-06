import Marquee from "../components/Marquee";
import { reviews } from "../constants";

const midpoint = Math.ceil(reviews.length / 2);
const firstRow = reviews.slice(0, midpoint);
const secondRow = reviews.slice(midpoint);
const avatarLooks = [
  { background: "#57db96", skin: "#e9b995", hair: "#34251f", shirt: "#176b5d", style: 0 },
  { background: "#33c2cc", skin: "#9b5f43", hair: "#201a19", shirt: "#244c81", style: 1 },
  { background: "#a78bfa", skin: "#f0c9a8", hair: "#5b3829", shirt: "#6046a7", style: 2 },
  { background: "#f0a36a", skin: "#c78059", hair: "#27201e", shirt: "#a34f42", style: 3 },
  { background: "#f087a8", skin: "#e3ae83", hair: "#3d2923", shirt: "#9a3e68", style: 1 },
  { background: "#9ac4ff", skin: "#80503e", hair: "#211b1b", shirt: "#3e6392", style: 0 },
  { background: "#e7c96a", skin: "#f2cdb0", hair: "#4b3028", shirt: "#8b6927", style: 3 },
  { background: "#6bd4c8", skin: "#b87655", hair: "#29201e", shirt: "#286d70", style: 2 },
];

const hairBack = [
  "M11 20c-2-9 2-15 9-15s11 6 9 15l-3-1c.5-7-1.5-10-6-10s-6.5 3-6 10z",
  "M11 18c-1-8 3-13 9-13 7 0 10 5 9 13l-3 3H14z",
  "M10 22c-2-10 2-17 10-17s12 7 10 17l-3 8h-4V11h-7v19h-4z",
  "M11 18c-2-7 2-13 9-13s11 6 9 13l-4 3H15z",
];
const hairFront = [
  "M12 16c1-7 4-10 8-10s7 3 8 9c-3-1-5-3-6-5-2 3-5 5-10 6z",
  "M12 16c2-6 5-8 9-8s7 3 8 8c-3-2-5-3-7-6-2 3-5 5-10 6z",
  "M12 15c2-6 5-9 9-9 5 0 7 4 8 9-4-1-6-3-7-6-2 3-5 5-10 6z",
  "M12 16c1-6 4-9 8-9 5 0 7 3 9 9-4-1-7-3-9-6-2 3-4 5-8 6z",
];

const ProfileAvatar = ({ index }) => {
  const look = avatarLooks[index % avatarLooks.length];

  return (
    <svg className="size-11 shrink-0" viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="20" fill={look.background} />
      <path d="M4 40c1-8 7-12 16-12s15 4 16 12" fill={look.shirt} />
      <path d="M16 24h8v8c-2 2-6 2-8 0z" fill={look.skin} />
      <path d={hairBack[look.style]} fill={look.hair} />
      <ellipse cx="20" cy="18" rx="7.5" ry="9" fill={look.skin} />
      <path d={hairFront[look.style]} fill={look.hair} />
      <circle cx="17" cy="19" r=".7" fill="#30231f" />
      <circle cx="23" cy="19" r=".7" fill="#30231f" />
      <path d="M17.5 23c1.5 1.4 3.5 1.4 5 0" fill="none" stroke="#8d4e42" strokeWidth=".8" strokeLinecap="round" />
    </svg>
  );
};

const ReviewCard = ({ name, username, body, avatarIndex }) => (
  <figure className="w-72 rounded-xl border border-white/10 bg-gradient-to-br from-storm/80 to-indigo/70 p-5">
    <blockquote className="min-h-20 text-sm leading-6 text-neutral-200">
      “{body}”
    </blockquote>
    <figcaption className="mt-4 flex items-center gap-3 border-t border-white/10 pt-3">
      <ProfileAvatar index={avatarIndex} />
      <div>
        <p className="font-medium text-white">{name}</p>
        <p className="mt-1 text-xs text-neutral-400">{username}</p>
      </div>
    </figcaption>
  </figure>
);

const Testimonial = () => (
  <section className="c-space section-spacing" aria-labelledby="testimonials-heading">
    <h2 className="text-heading" id="testimonials-heading">Hear From My Connections</h2>
    <p className="mt-3 max-w-2xl text-neutral-400">
      A few kind words from people who have seen my work and projects. The profile illustrations are generic.
    </p>
    <div className="relative mt-8 flex flex-col gap-2 overflow-hidden">
      <Marquee pauseOnHover className="[--duration:24s]">
        {firstRow.map((review, index) => (
          <ReviewCard key={review.username} {...review} avatarIndex={index} />
        ))}
      </Marquee>
      <Marquee reverse pauseOnHover className="[--duration:28s]">
        {secondRow.map((review, index) => (
          <ReviewCard key={review.username} {...review} avatarIndex={index + firstRow.length} />
        ))}
      </Marquee>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-primary sm:w-24" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-primary sm:w-24" />
    </div>
  </section>
);

export default Testimonial;
