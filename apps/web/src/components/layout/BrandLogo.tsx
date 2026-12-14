import Image from 'next/image';

export function BrandLogo({ size = 30 }: { size?: number }) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap font-semibold tracking-tight text-foreground">
      <Image src="/cyberforce-mark.svg" alt="" width={size} height={size} aria-hidden="true" />
      <span>
        CyberForce<span className="text-[#486B16] dark:text-primary">.</span>
      </span>
    </span>
  );
}
