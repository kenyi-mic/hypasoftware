// components/Logo.tsx
import Image from "next/image";
import Link from "next/link";

const Logo = () => {
  return (
    <Link href="/" className="flex items-center space-x-2">
      <div className="flex items-center justify-center w-10 h-10 bg-linear-to-br from-blue-600 to-purple-600 rounded-lg">
        <span className="w-10 h-10 flex items-center justify-center">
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
