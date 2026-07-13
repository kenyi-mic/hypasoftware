// components/Logo.tsx
import Image from "next/image";
import Link from "next/link";

const Logo = () => {
  return (
    <Link href="/" className="flex items-center space-x-2">
      <Image src="/logo.png" alt="Hypasoftware Logo" width={32} height={32} />
    </Link>
  );
};

export default Logo;
