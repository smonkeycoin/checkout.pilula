import Image from "next/image";

type BrandLogoProps = {
  className?: string;
};

export function BrandLogo({ className = "" }: BrandLogoProps) {
  return (
    <Image
      src="/assets/brand/v1-c3bc8846/pilula-reverse.svg"
      alt="PILULA MedPlanner"
      width={605}
      height={200}
      className={`h-auto ${className}`}
    />
  );
}
