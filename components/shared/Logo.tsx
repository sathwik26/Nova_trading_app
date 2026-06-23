import Link from "next/link";
import { TrendingUp } from "lucide-react";

export default function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2 font-bold text-xl text-white"
    >
      <div className="bg-violet-600 p-2 rounded-xl">
        <TrendingUp size={18} />
      </div>

      <span>Nova</span>
    </Link>
  );
}