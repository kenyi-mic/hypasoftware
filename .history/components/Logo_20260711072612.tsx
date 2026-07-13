// components/Logo.tsx
import Image from "next/image";
import Link from "next/link";

const Logo = () => {
  return (
    <Link href="/" className="flex items-center space-x-2">
      <div className="flex items-center justify-center w-40 h-40 bg-linear-to-br from-blue-600 to-purple-600 rounded-lg">
        <span className="">
          <Image
            src="/logo.png"
            alt="Hypasoftware Logo"
            width={24}
            height={24}
          />
        </span>
      </div>
    </Link>
  );
};

export default Logo;
