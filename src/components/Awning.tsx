import { Ain, NameAr } from "@/components/Brand";

// The shop's awning: a near-black strip with the name and the ع symbol,
// repeated and sliding slowly forever. Each half is wider than any screen
// (36 items) so its end never shows.
export default function Awning({ count = 36, className = "" }: { count?: number; className?: string }) {
  const half = Array.from({ length: count });
  return (
    <div className={`awning ${className}`} aria-hidden="true">
      <div className="awning__track">
        {[0, 1].map((c) => (
          <div className="awning__group" key={c}>
            {half.map((_, i) => (
              <span className="awning__item" key={i}>
                <NameAr className="awning__name" label="" />
                <Ain className="awning__mark" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
