import Image from "next/image";
import Link from "next/link";
import { getSiteConfig } from "@/lib/store";

export const metadata = {
  title: "About | Roops Delights",
};

export default function AboutPage() {
  const site = getSiteConfig();

  return (
    <div className="max-content px-margin-mobile flex flex-col gap-8 md:gap-12 pb-8">
      <section className="flex flex-col md:flex-row gap-8 items-center">
        <div className="relative w-full md:w-1/2 aspect-[4/5] max-h-[500px] rounded-xl overflow-hidden shadow-sm">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAsqzA1QaB9g0PEFIbF_glsor6Ri_ZzWZIpurRtVy_kLt3gochI-SR2LdYTJekIqBNsaRleDw80Ka1zJXx2zpYW2fd46Em3-zRaBbK_T49ZPBGrFVJxLKD9tuZsENPElY4DZBhnE5PdRA69aijmAemmeNr_Dt5nSLUlCJJ3HIk2BJ4iVoY7qYCSSlKPp3j7MKy3NqThyb1ae7BVGYaqV0rNmVZzwh-kzK802TG75Pu5LdjZZbBu3eEd8fnTQQ9tHXMy6KH4dS5J-uw"
            alt={site.bakerName}
            fill
            className="object-cover"
          />
        </div>
        <div className="text-center md:text-left flex flex-col gap-2 flex-1">
          <Image src="/logo.png" alt="Roops Delights" width={100} height={100} className="mx-auto md:mx-0 mb-4" />
          <h1 className="font-script text-5xl text-primary">{site.aboutTitle}</h1>
          <p className="font-label-lg text-secondary tracking-widest uppercase">
            {site.aboutSubtitle}
          </p>
        </div>
      </section>

      <section className="bg-surface-container-low p-6 md:p-8 rounded-xl border border-outline-variant/30 flex flex-col gap-6 max-w-3xl mx-auto w-full">
        <div className="flex justify-center">
          <span
            className="material-symbols-outlined text-primary/30 text-4xl"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            format_quote
          </span>
        </div>
        <p className="font-headline-md text-on-surface-variant leading-relaxed text-center italic">
          &ldquo;{site.aboutQuote}&rdquo;
        </p>
        <div className="font-body-md text-on-surface leading-relaxed space-y-4">
          {site.aboutBio.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-6 max-w-3xl mx-auto w-full">
        <h2 className="font-headline-md text-primary text-center">The Ritual of the Bake</h2>
        <div className="grid grid-cols-2 gap-3 md:gap-4">
          <div className="aspect-square rounded-xl overflow-hidden col-span-2 relative">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAVpsOw_grY2kTT8kDfbrneVN8IRHmbIdyAQLABHh1Co-r3MpUPZFaMV72o5Ng1OrtFp-ajkMV7fipPPOWkd4yiBVVT5mLW7SGYOPqX_c1XqUm0tlZrJ39QxEE7ezSDTuKy1Xyofcb-ctpwaBLPdMtqFoRbhGfIbjSzv61UIC8xn0pzFlgCwCkAH6ynF417QJkGp6Itqk6Lb9LknOzLiNF2Bij4Hfa_IanntmD82MrZRKVdP0-DHjGF2xl2fJtwl8JepoFJcLDjkNs"
              alt="Flour dusting"
              fill
              className="object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="aspect-[3/4] rounded-xl overflow-hidden relative">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD1oTbC9ducH3UoN6I2WwJd4zqyoa7ljP8y5d1aHslf8vRitDLL1X0byA8rpDYMMBJie1Y-lK8T57gYU_YlaYqjq5NKyPz86iN7pSSwl3gYJRAHVzmh_Z6Rh35OJR0aPN_C96d0MGXp3GZluzKUr7WActo5J0L5JY8PWRB9ZLj30GG5Svm_zqydFoZpnPe4ccPpqenw5cOPGMM-ywV5hkVFiaRFf_Tjmj0gWhej8M23tE_k1EF-ipamVpe1v1ZI19ZFxZPF7STZyw0"
              alt="Dough rising"
              fill
              className="object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="aspect-[3/4] rounded-xl overflow-hidden relative">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAVjUOFAnYIoUGzbpp8BYR8DjDAyaZIx706sVgS2E711mERSEAPS6pBVAST5jNljWpR_QeHW2fvywjtnYPjwFlYnPacEQERQ4VWdF3rYjjaBJcHv1h_ikyCX5h5p2QQ-UPhVF_IR0mFcFkr2x-gj3-tn6yJkk3SknkqHZcRyHbzKwOg5S-mZKa6SFTgS7v3-xBUswXCNlsuc_TyydPCJoiKwvhW6qG8LguEmTzfG6vivyWL6Q9_hkb1CHDkawsxgGuvJcYmDnin7k0"
              alt="Finished loaf"
              fill
              className="object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </section>

      <section className="flex flex-col items-center gap-6 py-8 border-t border-outline-variant/30">
        <Link
          href="/menu"
          className="px-8 py-3 bg-primary text-on-primary rounded-full font-label-lg active:scale-95 transition-transform shadow-sm"
        >
          Order Now
        </Link>
      </section>
    </div>
  );
}
