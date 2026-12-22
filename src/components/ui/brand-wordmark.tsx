import Image from "next/image";
import { cn } from "@/lib/utils";

export interface BrandWordmarkProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  priority?: boolean;
}

const SIZE_CLASSES: Record<NonNullable<BrandWordmarkProps["size"]>, string> = {
  sm: "h-5 w-auto",
  md: "h-8 w-auto",
  lg: "h-9 w-auto",
};

/**
 * Theme-adaptive `AWAIS°` wordmark SVG.
 * - Light theme renders `white-theme-logo.svg` (black `#000000` ink).
 * - Dark theme renders `black-theme-logo.svg` (light `#E2E8F0` ink).
 */
export function BrandWordmark({
  className,
  size = "md",
  priority = false,
}: BrandWordmarkProps) {
  const dimensionClass = cn("object-contain", SIZE_CLASSES[size], className);

  return (
    <span className="inline-flex shrink-0 items-center">
      <Image
        src="/assets/logos/white-theme-logo.svg"
        alt="Awais"
        width={122}
        height={38}
        priority={priority}
        className={cn(dimensionClass, "block dark:hidden")}
      />
      <Image
        src="/assets/logos/black-theme-logo.svg"
        alt="Awais"
        width={122}
        height={38}
        priority={priority}
        className={cn(dimensionClass, "hidden dark:block")}
      />
    </span>
  );
}
