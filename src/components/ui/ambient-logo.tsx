import Image from "next/image";

export default function AmbientLogo() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      
      {/* Top Glow */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-orange-500/10 blur-[140px] rounded-full" />

      {/* Center Logo */}
      <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 opacity-[0.07]">
        <Image
          src="/kafa-logo.png"
          alt="KAFA Logo"
          width={750}
          height={750}
          className="blur-sm"
        />
      </div>

      {/* Bottom Right Glow */}
      <div className="absolute bottom-20 right-10 w-[400px] h-[400px] bg-orange-400/10 blur-[120px] rounded-full" />

    </div>
  );
}