import logo from "@/assets/jewelsphere-logo.png";

export const Logo = ({ className = "h-8" }: { className?: string }) => (
  <img src={logo} alt="JewelSphere" className={`${className} w-auto object-contain`} />
);

export const LogoText = ({ className = "" }: { className?: string }) => (
  <span className={`font-display text-2xl tracking-luxe uppercase ${className}`}>JewelSphere</span>
);
