import Image from "next/image";
import Link from "next/link";

// JT Homes logo lockup.
//  - light=true  -> transparent logo with light artwork (for dark nav/footer/over photos)
//  - light=false -> transparent logo with navy/gold artwork (for light backgrounds)
export default function Wordmark({ light = true, className = "h-14 w-auto" }) {
  const src = light ? "/logo-light.png" : "/logo-dark.png";
  const w = light ? 614 : 615;
  return (
    <Link href="/" aria-label="JT Homes — Home" className="inline-flex items-center">
      <Image
        src={src}
        alt="JT Homes — Built to Last"
        width={w}
        height={600}
        priority
        className={className}
      />
    </Link>
  );
}
