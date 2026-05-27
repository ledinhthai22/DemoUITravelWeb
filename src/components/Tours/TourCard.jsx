import React, { memo, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, MapPin, Clock, Heart, ArrowRight } from 'lucide-react';

function TourCard({
    id,
    image,
    name,
    destination,
    duration,
    price = 0,
    originalPrice,
    rating,
    reviewCount,
    category,
    featured,
}) {
    const [wishlisted, setWishlisted] = useState(false);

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
                group relative flex h-full flex-col overflow-hidden rounded-2xl
                border border-slate-100 bg-white shadow-sm
                transition-all duration-300
                hover:-translate-y-1 hover:border-blue-500 hover:shadow-xl
            "
        >

            <div
                className="
                    relative flex-shrink-0 overflow-hidden
                    h-44 sm:h-48 md:h-52 lg:h-56
                "
            >
                <img
                    src={image}
                    alt={name || 'Tour du lịch'}
                    loading="lazy"
                    className="
                        h-full w-full object-cover
                        transition-transform duration-600 ease-out
                        group-hover:scale-105
                    "
                />

                <div className="absolute inset-0 bg-gradient-to-t  to-transparent mt-10 mb-10" />
                <button
                    type="button"
                    onClick={() => setWishlisted((value) => !value)}
                    aria-label={wishlisted ? 'Bỏ yêu thích' : 'Thêm vào yêu thích'}
                    className="
                        absolute right-3 top-3 flex h-8 w-8 items-center justify-center
                        rounded-full bg-white/90 shadow-sm backdrop-blur-sm
                        transition-all duration-200
                        hover:scale-110 hover:bg-white active:scale-95
                        sm:h-9 sm:w-9
                    "
                >
                    <Heart
                        size={15}
                        className={
                            wishlisted
                                ? 'fill-rose-500 text-rose-500'
                                : 'text-slate-500'
                        }
                    />
                </button>

                {/* BADGES */}
                <div className="absolute left-3 top-3 flex max-w-[70%] flex-col gap-1.5">
                    {category && (
                        <span
                            className="
                                w-fit rounded-lg border border-white/30 bg-white/20
                                px-2.5 py-1 text-[10px] font-semibold text-white
                                shadow-sm backdrop-blur-md sm:text-[11px]
                            "
                        >
                            {category}
                        </span>
                    )}

                    {discount && (
                        <span
                            className="
                                w-fit rounded-lg border border-rose-300/30 bg-rose-500/25
                                px-2.5 py-1 text-[10px] font-bold text-rose-50
                                shadow-sm backdrop-blur-md sm:text-[11px]
                            "
                        >
                            -{discount}%
                        </span>
                    )}

                    {featured && (
                        <span
                            className="
                                w-fit rounded-lg border border-amber-300/30 bg-amber-400/25
                                px-2.5 py-1 text-[10px] font-bold text-amber-50
                                shadow-sm backdrop-blur-md sm:text-[11px]
                            "
                        >
                            Hot
                        </span>
                    )}
                </div>

                {/* RATING + DESTINATION */}
                <div
                    className="
                        absolute bottom-3 left-3 right-3
                        flex items-center justify-between gap-2
                    "
                >
                    <div
                        className="
                            flex shrink-0 items-center gap-1.5 rounded-lg bg-black/45
                            px-2.5 py-1.5 text-xs font-semibold text-white backdrop-blur-sm
                        "
                    >
                        <Star size={12} className="fill-amber-400 text-amber-400" />
                        <span>{rating || '0.0'}</span>

                        {reviewCount ? (
                            <span className="hidden text-white/70 xs:inline sm:inline">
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
                        <span className="truncate">{destination}</span>
                    </div>
                </div>
            </div>

            {/* BODY */}
            <div className="flex flex-1 flex-col gap-3 px-3.5 pb-3 pt-4 sm:px-4">
                <h3
                    className="
                        line-clamp-2 min-h-[40px] text-sm font-semibold leading-snug
                        text-slate-900 transition-colors duration-200
                        group-hover:text-blue-600
                        sm:text-[15px]
                    "
                    title={name}
                >
                    {name}
                </h3>

                <div className="flex items-center gap-1.5 text-xs text-slate-500">
                    <Clock size={13} className="shrink-0 text-slate-400" />
                    <span className="truncate">{duration}</span>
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
                    <div className="flex items-baseline gap-1 whitespace-nowrap">
                        <span
                            className="
                                text-sm font-bold leading-none text-blue-600
                                sm:text-base
                            "
                        >
                            {formattedPrice}₫
                        </span>

                        <span className="shrink-0 text-[10px] text-slate-400">
                            / người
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
                    to={`/tours/${id}`}
                    className="
                        inline-flex shrink-0 items-center justify-center gap-1.5
                        rounded-xl bg-blue-600 px-3 py-2 text-xs font-semibold
                        text-white shadow-sm transition-all duration-200
                        hover:bg-blue-700 hover:shadow-md active:scale-95 active:bg-blue-800
                        sm:px-4
                    "
                >
                    <span className="hidden sm:inline">Đặt ngay</span>
                    <span className="sm:hidden">Đặt</span>
                </Link>
            </div>
        </article>
    );
}

export default memo(TourCard);