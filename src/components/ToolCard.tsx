import Link from "next/link";
import { LucideIcon } from "lucide-react";

interface Props {
  title: string;
  desc: string;
  href: string;
  icon: LucideIcon;
  color: string;
}

export default function ToolCard({
  title,
  desc,
  href,
  icon: Icon,
  color,
}: Props) {
  return (
    <Link
      href={href}
      className="group relative bg-white/5 border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-all duration-300 hover:-translate-y-1"
    >
      <div
        className={`w-12 h-12 rounded-lg ${color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
      >
        <Icon className="text-white" size={24} />
      </div>
      <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
    </Link>
  );
}
