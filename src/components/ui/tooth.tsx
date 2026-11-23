import type { SVGProps } from "react";
export function Tooth({
  size = 24,
  ...props
}: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 36"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M16 5C11 1 3 2 3 10c0 5 3 8 4 14 .6 4.8 2 9 4 9 3 0 2-12 5-12s2 12 5 12c2 0 3.4-4.2 4-9 1-6 4-9 4-14 0-8-8-9-13-5Z" />
      <path d="M11 4c2 0 4 3 8 3" />
    </svg>
  );
}
