import Image from "next/image";
import { Star } from "lucide-react";
import { reviews } from "@/data/content";
import { MovingRail } from "./service-rail";
import { HeroPhotos } from "./hero-photos";

export function HeroBanner({ children }: { children: React.ReactNode }) {
  return (
    <section className="hero clinic-hero container" data-enter>
      <HeroPhotos />
      {children}
    </section>
  );
}

export function ReviewRows() {
  return (
    <MovingRail label="review scroll">
      <div className="moving-rail-viewport">
        <div className="moving-rail-track">
          {[false, true].map((copy) => (
            <div
              className="moving-rail-group review-rail-group"
              key={String(copy)}
              data-rail-copy={copy || undefined}
              aria-hidden={copy || undefined}
            >
              {reviews.map((review) => (
                <figure className="home-review" key={review.id}>
                  <figcaption className="review-profile">
                    <span className="review-avatar" aria-hidden="true">
                      {review.name
                        .trim()
                        .split(/\s+/)
                        .slice(0, 2)
                        .map((part) => part[0])
                        .join("")
                        .toUpperCase()}
                    </span>
                    <div className="review-profile-info">
                      <a
                        className="text-link"
                        tabIndex={copy ? -1 : undefined}
                        href={`https://www.google.com/maps/contrib/${review.id}/reviews?hl=en-GB`}
                      >
                        {review.name}
                      </a>
                      <small>Google review</small>
                    </div>
                    <span className="review-google-logo" aria-hidden="true">
                      <Image
                        src="/clinic/google-g.png"
                        alt=""
                        width={24}
                        height={24}
                        unoptimized
                      />
                    </span>
                  </figcaption>
                  <div
                    className="review-stars"
                    role="img"
                    aria-label="5 out of 5 stars"
                  >
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star
                        key={i}
                        size={15}
                        fill="currentColor"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  {review.quote ? (
                    <blockquote>{review.quote}</blockquote>
                  ) : (
                    <p>Rating only</p>
                  )}
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>
    </MovingRail>
  );
}
