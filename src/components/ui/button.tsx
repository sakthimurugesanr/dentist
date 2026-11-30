import Link from "next/link";
import { BookingTrigger } from "@/components/booking";
import { cva } from "class-variance-authority";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";
// shadcn-style variant and Slot composition, using the clinic's semantic tokens.
const buttonVariants = cva("button", {
  variants: { variant: { default: "", outline: "secondary" } },
  defaultVariants: { variant: "default" },
});
export function Button({
  children,
  href = "/appointments",
  secondary = false,
}: {
  children: React.ReactNode;
  href?: string;
  secondary?: boolean;
}) {
  const className = cn(
    buttonVariants({ variant: secondary ? "outline" : "default" }),
  );
  if (href === "/appointments")
    return <BookingTrigger className={className}>{children}</BookingTrigger>;
  return (
    <Slot className={className}>
      <Link href={href}>{children}</Link>
    </Slot>
  );
}
