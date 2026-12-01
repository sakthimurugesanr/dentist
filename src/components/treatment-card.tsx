import { ClinicImage } from "@/components/clinic-image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getTreatmentImage } from "@/data/treatment-images";

export function TreatmentCard({
  slug,
  title,
  category,
  href,
  requiresConfirmation = false,
  tabIndex,
  imageSizes,
}: {
  slug: string;
  title: string;
  category: string;
  href: string;
  requiresConfirmation?: boolean;
  tabIndex?: number;
  imageSizes?: string;
}) {
  return (
    <Link
      className="home-service-link"
      href={href}
      prefetch={false}
      tabIndex={tabIndex}
    >
      <span className="home-service-photo">
        <ClinicImage
          src={
            getTreatmentImage(slug) ??
            "/clinic/tooth-assets/dental-exam-close-up.jpg"
          }
          alt=""
          fill
          sizes={
            imageSizes ??
            "(max-width: 359px) 90vw, (max-width: 760px) 45vw, (max-width: 1050px) 33vw, 305px"
          }
        />
      </span>
      <span className="home-service-copy">
        <span className="home-service-category">{category}</span>
        <strong>{title}</strong>
        {requiresConfirmation && (
          <span className="home-service-status">Confirm availability</span>
        )}
      </span>
      <ArrowUpRight size={17} aria-hidden="true" />
    </Link>
  );
}
