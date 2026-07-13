// components/Logo.tsx
import Image from "next/image";
import Link from "next/link";

const Logo = () => {
  return (
    <Link href="/" className="flex items-center space-x-2 group">
      <div className="relative flex items-center justify-center w-12 h-12">
        {/* Outer ring animation */}
        <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 opacity-75 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Inner container */}
        <div className="relative flex items-center justify-center w-[42px] h-[42px] bg-white dark:bg-gray-900 rounded-[10px] overflow-hidden m-[3px]">
          <Image
            src="/logo.png"
            alt="Hypasoftware Logo"
            width={300}
            height={300}
            className="w-full h-full object-cover p-0.5"
            priority
          />
        </div>

        <span className="absolute -bottom-2 text-xs text-gray-600 dark:text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          Hypasoftware
        </span>

        {/* Pulse ring on hover */}
        <div className="absolute inset-0 rounded-xl ring-2 ring-blue-600/0 group-hover:ring-blue-600/20 transition-all duration-300 group-hover:scale-110" />
      </div>
    </Link>
  );
};

export default Logo;
