import Image from "next/image";
import { Star } from "lucide-react";
import { reviews } from "@/data/content";
import { ReviewMotionToggle, SecondaryBanner } from "./home-motion";

export function HeroBanner({ children }: { children: React.ReactNode }) {
  return (
    <section className="hero clinic-hero">
      <div className="clinic-hero-media" aria-hidden="true">
        <Image
          className="clinic-hero-background"
          src="/clinic/banner/smiling-patient.webp"
          alt=""
          fill
          preload
          sizes="100vw"
        />
        <SecondaryBanner />
      </div>
      {children}
    </section>
  );
}

export function ReviewRows() {
  return (
    <div className="review-marquee">
      <ReviewMotionToggle />
      {[reviews.slice(0, 3), reviews.slice(3)].map((row, rowIndex) => (
        <div className="review-marquee-row" key={row[0].id}>
          <div className="review-marquee-track" data-reverse={rowIndex === 0}>
            {[false, true].map((copy) => (
              <div
                className="review-marquee-group"
                key={String(copy)}
                aria-hidden={copy || undefined}
              >
                {row.map((review) => (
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
                        {copy ? (
                          <span className="text-link">{review.name}</span>
                        ) : (
                          <a
                            className="text-link"
                            href={`https://www.google.com/maps/contrib/${review.id}/reviews?hl=en-GB`}
                          >
                            {review.name}
                          </a>
                        )}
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
      ))}
    </div>
  );
}
