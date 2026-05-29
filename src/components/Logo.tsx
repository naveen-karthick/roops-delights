import Link from "next/link";
import Image from "next/image";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
  className?: string;
}

const sizes = {
  sm: { img: 40, name: "text-xl", tagline: "text-[8px]" },
  md: { img: 56, name: "text-2xl", tagline: "text-[10px]" },
  lg: { img: 80, name: "text-4xl", tagline: "text-xs" },
};

export function Logo({ size = "md", showTagline = false, className = "" }: LogoProps) {
  const s = sizes[size];

  return (
    <Link href="/" className={`flex items-center gap-2 group ${className}`}>
      <Image
        src="/logo.png"
        alt="Roops Delights"
        width={s.img}
        height={s.img}
        className="rounded-full object-contain"
        priority
      />
      <div className="flex flex-col leading-tight">
        <span className={`font-script text-primary ${s.name}`}>Roops Delights</span>
        {showTagline && (
          <span
            className={`font-label-lg text-on-surface-variant uppercase tracking-widest ${s.tagline}`}
          >
            Served With Love !
          </span>
        )}
      </div>
    </Link>
  );
}
