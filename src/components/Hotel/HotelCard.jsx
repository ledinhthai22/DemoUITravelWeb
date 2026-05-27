import React, { memo, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Star, MapPin } from 'lucide-react';

const starConfig = {
    3: { label: '3 Sao', cls: 'bg-green-100 text-green-700' },
    4: { label: '4 Sao', cls: 'bg-blue-100 text-blue-700' },
    5: { label: '5 Sao', cls: 'bg-purple-100 text-purple-700' },
};

function HotelCard({
    id,
    image,
    name,
    location,
    stars = 3,
    price = 0,
    originalPrice,
    rating = '0.0',
    reviewCount = 0,
    amenities = [],
}) {
    const starInfo = starConfig[stars] ?? starConfig[3];

    const discount = useMemo(() => {
        if (!originalPrice || originalPrice <= price) return null;
        return Math.round((1 - price / originalPrice) * 100);
    }, [price, originalPrice]);

    const formattedPrice = useMemo(() => {
        return Number(price).toLocaleString('vi-VN');
    }, [price]);

    const formattedOriginalPrice = useMemo(() => {
        return originalPrice ? Number(originalPrice).toLocaleString('vi-VN') : null;
    }, [originalPrice]);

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
            <div className="relative h-44 overflow-hidden sm:h-48 md:h-52 lg:h-56">
                <img
                    src={image}
                    alt={name || 'Khách sạn'}
                    loading="lazy"
                    className="
                        h-full w-full object-cover
                        transition-transform duration-500 ease-out
                        group-hover:scale-105
                    "
                />

                <div className="absolute inset-0 bg-gradient-to-t  to-transparent" />

                {/* STAR */}
                <div className="absolute left-3 top-3">
                    <span
                        className={`
                            flex items-center gap-1 rounded-lg px-2.5 py-1
                            text-[10px] font-semibold shadow-sm sm:text-[11px]
                            ${starInfo.cls}
                        `}
                    >
                        <Star size={12} className="fill-current" />
                        {starInfo.label}
                    </span>
                </div>

                {/* DISCOUNT */}
                {discount && (
                    <div className="absolute right-3 top-3">
                        <span
                            className="
                                rounded-lg bg-red-50 px-2.5 py-1
                                text-[10px] font-bold text-red-600 shadow-sm
                                sm:text-[11px]
                            "
                        >
                            -{discount}%
                        </span>
                    </div>
                )}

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

                        {reviewCount ? (
                            <span className="hidden text-white/70 sm:inline">
                                ({reviewCount})
                            </span>
                        ) : null}
                    </div>

                    <div
                        className="
                            flex min-w-0 max-w-[58%] items-center gap-1 rounded-lg
                            bg-black/45 px-2.5 py-1.5 text-xs font-medium text-white
                            backdrop-blur-sm
                        "
                    >
                        <MapPin size={12} className="shrink-0" />
                        <span className="truncate">{location}</span>
                    </div>
                </div>
            </div>

            {/* CONTENT */}
            <div className="flex flex-1 flex-col gap-3 px-3.5 pb-3 pt-4 sm:px-4">
                <h3
                    title={name}
                    className="
                        line-clamp-2 min-h-[40px] text-sm font-semibold leading-snug
                        text-slate-900 transition-colors duration-200
                        group-hover:text-blue-600 sm:text-[15px]
                    "
                >
                    {name}
                </h3>

                <div className="flex flex-wrap gap-1.5">
                    {amenities.slice(0, 3).map((amenity) => (
                        <span
                            key={amenity}
                            className="
                                rounded-md bg-slate-50 px-2 py-1
                                text-[11px] text-slate-500
                            "
                        >
                            {amenity}
                        </span>
                    ))}

                    {amenities.length > 3 && (
                        <span className="px-1 py-1 text-[11px] text-slate-400">
                            +{amenities.length - 3}
                        </span>
                    )}
                </div>
            </div>

            {/* FOOTER */}
            <div
                className="
                    flex items-center justify-between gap-2 border-t border-slate-100
                    px-3.5 py-3 sm:px-4
                "
            >
                <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-1 gap-y-0.5">
                        <span className="text-sm font-bold leading-none text-blue-600 sm:text-base">
                            {formattedPrice}₫
                        </span>

                        <span className="text-[10px] text-slate-400">
                            / đêm
                        </span>
                    </div>

                    {formattedOriginalPrice ? (
                        <p className="mt-1 text-[11px] text-red-500 line-through">
                            {formattedOriginalPrice}₫
                        </p>
                    ) : (
                        <p className="mt-1 text-[11px] text-transparent">
                            —
                        </p>
                    )}
                </div>

                <Link
                    to={`/hotels/${id}`}
                    className="
                        inline-flex shrink-0 items-center justify-center
                        rounded-xl bg-blue-600 px-3 py-2
                        text-xs font-semibold text-white shadow-sm
                        transition-all duration-200
                        hover:bg-blue-700 hover:shadow-md
                        active:scale-95 active:bg-blue-800
                        sm:px-4
                    "
                >
                    <span className="hidden sm:inline">Xem thông tin</span>
                   
                </Link>
            </div>
        </article>
    );
}

export default memo(HotelCard);