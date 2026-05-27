import React, { memo } from 'react';
import { Link } from 'react-router-dom';
import { Star, MapPin, ArrowRight, Earth } from 'lucide-react';

function DestinationsCard({
    id,
    slug,
    image,
    name,
    country,
    description,
    toursCount = 0,
    rating = '0.0',
}) {
    return (
        <article
            className="
                group flex h-full flex-col overflow-hidden rounded-2xl
                border border-slate-100 bg-white shadow-sm
                transition-all duration-300
                hover:-translate-y-1 hover:border-blue-500 hover:shadow-xl
            "
        >
            {/* IMAGE */}

            <div className="relative h-44 flex-shrink-0 overflow-hidden sm:h-48 md:h-52 lg:h-56">
                <img
                    src={image}
                    alt={name || 'Điểm đến du lịch'}
                    loading="lazy"
                    className="
                        h-full w-full object-cover
                        transition-transform duration-600 ease-out
                        group-hover:scale-105
                    "
                />

                <div className="absolute inset-0 bg-gradient-to-t  to-transparent" />

                {/* RATING + LOCATION */}
                <div
                    className="
                        absolute bottom-3 left-3 right-3
                        flex items-center justify-between gap-2
                    "
                >
                    <div
                        className="
                            flex shrink-0 items-center gap-1 rounded-lg
                            bg-black/45 px-2.5 py-1.5 text-xs text-white
                            backdrop-blur-sm
                        "
                    >
                        <Star size={12} className="fill-amber-400 text-amber-400" />
                        <span className="font-semibold">{rating}</span>
                    </div>

                    <div
                        className="
                            flex min-w-0 max-w-[60%] items-center gap-1 rounded-lg
                            bg-black/45 px-2.5 py-1.5 text-xs font-medium text-white
                            backdrop-blur-sm
                        "
                    >
                        <MapPin size={12} className="shrink-0" />
                        <span className="truncate">{name}</span>
                    </div>
                </div>
            </div>

            {/* CONTENT */}
            <div className="flex flex-1 flex-col gap-1.5 px-3.5 pb-3 pt-3 sm:px-4">
                <div className="flex items-start justify-between gap-2">
                    <h3
                        title={name}
                        className="
                line-clamp-2 text-sm font-bold leading-snug
                text-slate-900 transition-colors duration-200
                group-hover:text-blue-600 sm:text-[15px]
            "
                    >
                        {name}
                    </h3>

                    <span
                        className="
                shrink-0 whitespace-nowrap rounded-lg bg-slate-50
                px-2.5 py-1 text-[11px] font-bold text-blue-600
            "
                    >
                        {toursCount} tours
                    </span>
                </div>

                <p
                    className="
            line-clamp-2 text-[12px] leading-relaxed text-slate-500
            sm:text-[13px]
        "
                >
                    {description}
                </p>
            </div>

            {/* FOOTER */}
            <div
                className="
                    flex items-center justify-between gap-2 border-t border-slate-100
                    px-3.5 py-3 sm:px-4
                "
            >
                <div className="flex min-w-0 items-center gap-1.5 text-xs font-bold text-slate-500">
                    <Earth size={14} className="shrink-0" />
                    <span className="truncate leading-none">{country}</span>
                </div>

                <Link
                    to={`/destinations/${slug || id}`}
                    className="
                        inline-flex shrink-0 items-center justify-center gap-1.5
                        rounded-xl bg-blue-600 px-3 py-2
                        text-xs font-semibold text-white shadow-sm
                        transition-all duration-200
                        hover:bg-blue-700 hover:shadow-md
                        active:scale-95 active:bg-blue-800
                        sm:px-4
                    "
                >
                    <span className="hidden sm:inline">Xem địa điểm</span>
                    <span className="sm:hidden">Xem</span>
                    <ArrowRight size={13} />
                </Link>
            </div>
        </article>
    );
}

export default memo(DestinationsCard);