import React, {
    memo,
    useCallback,
    useEffect,
    useMemo,
    useRef,
    useState,
} from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * FeaturedCarousel
 *
 * Props:
 * - items: array
 * - renderItem: (item) => ReactNode
 * - itemsPerPage: number desktop, default 4
 * - gap: number px, default 20
 * - autoPlayMs: number, 0 = tắt autoplay
 * - title: string
 * - className: string
 */
function FeaturedCarousel({
    items = [],
    renderItem,
    itemsPerPage = 4,
    gap = 20,
    autoPlayMs = 4000,
    title,
    className = '',
}) {
    const trackRef = useRef(null);

    const [index, setIndex] = useState(0);
    const [isHover, setIsHover] = useState(false);
    const [visibleItems, setVisibleItems] = useState(itemsPerPage);

    /**
     * Responsive số card theo màn hình:
     * < 640px       : 1 card
     * 640px - 1023px: 2 card
     * 1024px - 1279px: 3 card
     * >= 1280px     : itemsPerPage
     */
    useEffect(() => {
        const updateVisibleItems = () => {
            const width = window.innerWidth;

            if (width < 640) {
                setVisibleItems(1);
            } else if (width < 1024) {
                setVisibleItems(2);
            } else if (width < 1280) {
                setVisibleItems(Math.min(3, itemsPerPage));
            } else {
                setVisibleItems(itemsPerPage);
            }
        };

        updateVisibleItems();
        window.addEventListener('resize', updateVisibleItems);

        return () => window.removeEventListener('resize', updateVisibleItems);
    }, [itemsPerPage]);

    const maxIndex = useMemo(() => {
        return Math.max(0, Math.ceil(items.length / visibleItems) - 1);
    }, [items.length, visibleItems]);

    const scrollToIndex = useCallback(
        (nextIndex) => {
            const track = trackRef.current;
            if (!track) return;

            const firstCard = track.children[0];
            if (!firstCard) return;

            const cardWidth = firstCard.offsetWidth;
            const left = (cardWidth + gap) * visibleItems * nextIndex;

            track.scrollTo({
                left,
                behavior: 'smooth',
            });
        },
        [gap, visibleItems]
    );

    const goTo = useCallback(
        (nextIndex) => {
            const safeIndex = Math.min(Math.max(nextIndex, 0), maxIndex);
            setIndex(safeIndex);
            scrollToIndex(safeIndex);
        },
        [maxIndex, scrollToIndex]
    );

    const goNext = useCallback(() => {
        const nextIndex = index >= maxIndex ? 0 : index + 1;
        goTo(nextIndex);
    }, [index, maxIndex, goTo]);

    const goPrev = useCallback(() => {
        const nextIndex = index <= 0 ? maxIndex : index - 1;
        goTo(nextIndex);
    }, [index, maxIndex, goTo]);

    useEffect(() => {
        if (!autoPlayMs || isHover || maxIndex === 0) return;

        const intervalId = window.setInterval(goNext, autoPlayMs);

        return () => window.clearInterval(intervalId);
    }, [autoPlayMs, isHover, maxIndex, goNext]);

    /**
     * Khi resize làm maxIndex thay đổi, tránh index bị vượt quá giới hạn.
     */
    useEffect(() => {
        if (index > maxIndex) {
            goTo(maxIndex);
        } else {
            scrollToIndex(index);
        }
    }, [visibleItems, maxIndex, index, goTo, scrollToIndex]);

    if (!items.length || typeof renderItem !== 'function') return null;

    const showControls = maxIndex > 0;

    return (
        <section
            className={`relative ${className} `}
            onMouseEnter={() => setIsHover(true)}
            onMouseLeave={() => setIsHover(false)}
        >
            {title && (
                <p
                    className="
                        mb-5 text-center text-xs font-semibold uppercase
                        tracking-widest text-slate-400 sm:mb-6 
                    "
                >
                    {title}
                </p>
            )}

            {showControls && (
                <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Trước"
                    className="
                        absolute left-0 top-1/2 z-10 hidden -translate-y-1/2
                        rounded-full bg-white p-2 text-slate-600 shadow-md
                        transition-all duration-200
                        hover:bg-slate-100 active:scale-95
                        sm:flex
                    "
                >
                    <ChevronLeft size={18} />
                </button>
            )}

            <div
                ref={trackRef}
                className="
                        no-scrollbar flex overflow-x-auto overflow-y-visible scroll-smooth
                        px-0 py-3 sm:px-8
                    "
                style={{ gap }}
            >
                {items.map((item, itemIndex) => (
                    <div
                        key={item.id ?? itemIndex}
                        className="shrink-0 py-1"
                        style={{
                            width: `calc((100% - ${gap * (visibleItems - 1)}px) / ${visibleItems})`,
                        }}
                    >
                        {renderItem(item)}
                    </div>
                ))}
            </div>

            {showControls && (
                <button
                    type="button"
                    onClick={goNext}
                    aria-label="Tiếp theo"
                    className="
                        absolute right-0 top-1/2 z-10 hidden -translate-y-1/2
                        rounded-full bg-white p-2 text-slate-600 shadow-md
                        transition-all duration-200
                        hover:bg-slate-100 active:scale-95
                        sm:flex
                    "
                >
                    <ChevronRight size={18} />
                </button>
            )}

            {showControls && (
                <div className="mt-5 flex justify-center gap-1.5">
                    {Array.from({ length: maxIndex + 1 }).map((_, dotIndex) => (
                        <button
                            key={dotIndex}
                            type="button"
                            onClick={() => goTo(dotIndex)}
                            aria-label={`Trang ${dotIndex + 1}`}
                            className={`
                                rounded-full transition-all duration-300
                                ${dotIndex === index
                                    ? 'h-2 w-5 bg-blue-500'
                                    : 'h-2 w-2 bg-slate-200 hover:bg-slate-300'
                                }
                            `}
                        />
                    ))}
                </div>
            )}
        </section>
    );
}

export default memo(FeaturedCarousel);