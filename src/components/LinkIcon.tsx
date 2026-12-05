import type { LinkIconName } from "@/data/profile";

const icons: Record<LinkIconName, React.ReactNode> = {
  instagram: (
    <>
      <defs>
        <linearGradient id="instagram-gradient" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#feda75" />
          <stop offset="0.3" stopColor="#fa7e1e" />
          <stop offset="0.55" stopColor="#d62976" />
          <stop offset="0.8" stopColor="#962fbf" />
          <stop offset="1" stopColor="#4f5bd5" />
        </linearGradient>
      </defs>
      <rect width="24" height="24" rx="6" fill="url(#instagram-gradient)" />
      <g fill="none" stroke="#fff" strokeWidth="1.8">
        <rect x="4.5" y="4.5" width="15" height="15" rx="4.5" />
        <circle cx="12" cy="12" r="3.6" />
      </g>
      <circle cx="16.4" cy="7.6" r="1.2" fill="#fff" />
    </>
  ),
  gmail: (
    <>
      <path fill="#4285f4" d="M1 6.5 5.5 10v10H2.5A1.5 1.5 0 0 1 1 18.5z" />
      <path fill="#34a853" d="M23 6.5 18.500 10v10h3a1.500 1.500 0 0 0 1.500-1.500z" />
      <path fill="#ea4335" d="M5.5 10V4.9L12 9.800l6.500-4.900V10L12 14.900z" />
      <path fill="#c5221f" d="M1 6.5V6a2.200 2.200 0 0 1 3.500-1.800l1 .700V10L1 6.500z" />
      <path fill="#fbbc04" d="M23 6.5V6a2.200 2.200 0 0 0-3.500-1.800l-1 .700V10z" />
    </>
  ),
  github: (
    <path
      fill="#181717"
      d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.6-4-1.6-.5-1.400-1.3-1.8-1.3-1.800-1.1-.7.100-.7.100-.7 1.2.100 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.500 1 .1-.8.4-1.3.8-1.600-2.7-.3-5.500-1.300-5.500-5.900 0-1.300.5-2.400 1.2-3.200-.1-.3-.5-1.500.1-3.200 0 0 1-.3 3.300 1.2a11.500 11.500 0 0 1 6 0c2.300-1.500 3.300-1.200 3.300-1.200.6 1.700.2 2.900.1 3.200.8.8 1.200 1.900 1.2 3.200 0 4.600-2.800 5.600-5.500 5.900.4.4.8 1.100.8 2.200v3.300c0 .3.200.7.8.6A12 12 0 0 0 12 .3"
    />
  ),
};

export default function LinkIcon({ name }: { name: LinkIconName }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 shrink-0">
      {icons[name]}
    </svg>
  );
}
