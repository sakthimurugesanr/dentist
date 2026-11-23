import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cva } from "class-variance-authority";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";
// shadcn-style variant and Slot composition, using the clinic's semantic tokens.
export const buttonVariants = cva("button", {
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
  return (
    <Slot
      className={cn(
        buttonVariants({ variant: secondary ? "outline" : "default" }),
      )}
    >
      <Link href={href}>
        {children}
        <ArrowUpRight size={17} />
      </Link>
    </Slot>
  );
}
