import { Link } from "react-router-dom";
import { Clock } from "lucide-react";
export default function BlogCard({ post }) {
  return (
    <Link
      to={`/blog/${post.id}`}
      className="group block overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
        <img
          src={post.image}
          alt={post.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-blue-600 backdrop-blur">
          {post.category}
        </span>
      </div>

      <div className="p-5">
        <h3 className="line-clamp-2 text-base font-black leading-snug text-slate-800 transition group-hover:text-blue-600">
          {post.title}
        </h3>

        <div className="mt-5 flex items-center gap-4 text-xs text-slate-400">
          <span className="flex items-center gap-1">
            <Clock size={13} />
            {post.readTime} đọc
          </span>
          <span>{post.date}</span>
        </div>
      </div>
    </Link>
  );
}
