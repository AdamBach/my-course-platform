type LogoProps = {
  size?: "default" | "small";
  variant?: "dark" | "light";
};

export default function Logo({ size = "default", variant = "dark" }: LogoProps) {
  const textSize = size === "small" ? "text-base" : "text-lg";
  const textColor = variant === "light" ? "text-slate-400" : "text-white";

  return (
    <span className={`font-bold tracking-tight ${textSize} ${textColor}`}>
      Claude Course
    </span>
  );
}
