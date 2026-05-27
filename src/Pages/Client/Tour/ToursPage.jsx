import React, { useEffect, useMemo, useState } from 'react';
import {
    Search,
    X,
    CalendarDays,
    ArrowUpDown,
    Tag,
    MapPin,
    Star,
    Eye,
    Sparkles,
    TrendingUp,
    UserRound,
    MousePointerClick,
} from 'lucide-react';

import TourCard from '~/components/Tours/TourCard';
import HeroSection from '~/components/Hero/HeroSection';
import SectionHeader from '~/components/Common/SectionHeader';
import Pagination from '~/components/Common/Pagination';
import Dropdown from '~/components/Common/Dropdown';
import Chip from '~/components/Common/Chip';
import FeaturedCarousel from '~/components/Common/FeaturedCarousel';
import SectionTitle from '~/components/Common/SectionTitle';
import Loading from '~/components/Common/Loading';
import EmptyState from '~/components/Common/EmptyState';

import {
    mockTours,
    CATEGORIES,
    DURATIONS,
    SORTS,
    PAGE_SIZE,
} from '~/constants/Tours.constants';

function getAnonymousId() {
    let anonymousId = localStorage.getItem('anonymousId');

    if (!anonymousId) {
        anonymousId = crypto.randomUUID();
        localStorage.setItem('anonymousId', anonymousId);
    }

    return anonymousId;
}

function RecommendationInfoCard({ icon: Icon, title, description }) {
    return (
        <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                    <Icon size={22} />
                </div>

                <div>
                    <h3 className="font-black text-slate-900">
                        {title}
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-slate-500">
                        {description}
                    </p>
                </div>
            </div>
        </div>
    );
}

function BehaviorSummaryCard({ icon: Icon, label, value }) {
    return (
        <div className="rounded-3xl bg-slate-50 p-5">
            <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-blue-600 shadow-sm">
                    <Icon size={21} />
                </div>

                <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        {label}
                    </p>
                    <p className="mt-1 text-lg font-black text-slate-900">
                        {value}
                    </p>
                </div>
            </div>
        </div>
    );
}

export default function Tours() {
    const [tours, setTours] = useState([]);
    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('Tất cả');
    const [duration, setDuration] = useState('Tất cả');
    const [sort, setSort] = useState('featured');
    const [page, setPage] = useState(1);

    const [anonymousId, setAnonymousId] = useState('');
    const [recentBehaviorCount, setRecentBehaviorCount] = useState(0);

    /*
        Sau này thay bằng auth thật:
        const user = useAuth().user;
    */
    const user = null;

    useEffect(() => {
        const timer = setTimeout(() => {
            setTours(mockTours);
            setLoading(false);
        }, 700);

        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        const id = getAnonymousId();
        setAnonymousId(id);

        const savedCount = Number(localStorage.getItem('recentBehaviorCount') || 0);
        setRecentBehaviorCount(savedCount);
    }, []);

    const isLoggedIn = Boolean(user);
    const hasAnonymousBehavior = !isLoggedIn && recentBehaviorCount > 0;
    const isNewVisitor = !isLoggedIn && recentBehaviorCount === 0;

    const recommendationMode = useMemo(() => {
        if (isLoggedIn) return 'personalized';
        if (hasAnonymousBehavior) return 'session';
        return 'popular';
    }, [isLoggedIn, hasAnonymousBehavior]);

    const featuredTours = useMemo(() => {
        return tours.filter((tour) => tour.featured);
    }, [tours]);

    const recommendedTours = useMemo(() => {
        if (recommendationMode === 'personalized') {
            return tours
                .filter((tour) => tour.featured)
                .slice(0, 6);
        }

        if (recommendationMode === 'session') {
            return tours
                .filter((tour) => Number(tour.rating || 0) >= 4.7)
                .slice(0, 6);
        }

        return tours
            .filter((tour) => tour.featured)
            .slice(0, 6);
    }, [tours, recommendationMode]);

    const similarBehaviorTours = useMemo(() => {
        return tours
            .filter((tour) => Number(tour.rating || 0) >= 4.6)
            .slice(0, 6);
    }, [tours]);

    const filtered = useMemo(() => {
        const keyword = search.trim().toLowerCase();

        const result = tours.filter((tour) => {
            const name = tour.name?.toLowerCase() || '';
            const destination = tour.destination?.toLowerCase() || '';

            const matchSearch =
                !keyword ||
                name.includes(keyword) ||
                destination.includes(keyword);

            const matchCategory =
                category === 'Tất cả' || tour.category === category;

            const days = parseInt(tour.duration, 10);

            const matchDuration =
                duration === 'Tất cả' ||
                (duration === '1-2 ngày' && days <= 2) ||
                (duration === '3-4 ngày' && days >= 3 && days <= 4) ||
                (duration === '5+ ngày' && days >= 5);

            return matchSearch && matchCategory && matchDuration;
        });

        return [...result].sort((a, b) => {
            if (sort === 'price_asc') return a.price - b.price;
            if (sort === 'price_desc') return b.price - a.price;
            if (sort === 'rating') return b.rating - a.rating;

            return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
        });
    }, [tours, search, category, duration, sort]);

    const totalPages = Math.ceil(filtered.length / PAGE_SIZE);

    const paginated = useMemo(() => {
        return filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    }, [filtered, page]);

    const averageRating = useMemo(() => {
        if (!tours.length) return '0.0';

        const total = tours.reduce(
            (sum, tour) => sum + Number(tour.rating || 0),
            0
        );

        return (total / tours.length).toFixed(1);
    }, [tours]);

    const resetFilters = () => {
        setSearch('');
        setCategory('Tất cả');
        setDuration('Tất cả');
        setSort('featured');
        setPage(1);
    };

    const hasFilter =
        search ||
        category !== 'Tất cả' ||
        duration !== 'Tất cả' ||
        sort !== 'featured';

    const recommendationTitle = {
        personalized: 'Gợi ý tour dành cho bạn',
        session: 'Dựa trên những gì bạn vừa xem',
        popular: 'Tour được quan tâm nhiều hôm nay',
    }[recommendationMode];

    const recommendationEyebrow = {
        personalized: 'Cá nhân hóa',
        session: 'Gợi ý tạm thời',
        popular: 'Xu hướng hôm nay',
    }[recommendationMode];

    const recommendationDescription = {
        personalized:
            'Các tour được đề xuất dựa trên lịch sử xem, tìm kiếm, lọc và tương tác từ tài khoản của bạn.',
        session:
            'Bạn chưa đăng nhập, hệ thống đang dùng hành vi trong phiên hiện tại để gợi ý tour phù hợp hơn.',
        popular:
            'Bạn chưa có lịch sử xem, hệ thống đang hiển thị các tour nổi bật và được nhiều người quan tâm.',
    }[recommendationMode];

    if (loading) {
        return <Loading />;
    }

    return (
        <div className="min-h-screen bg-white">
            <HeroSection
                title={
                    isNewVisitor
                        ? 'Tìm tour phù hợp với sở thích của bạn'
                        : 'Tiếp tục khám phá tour bạn quan tâm'
                }
                subtitle={
                    isNewVisitor
                        ? 'Xem tour, tìm kiếm hoặc lọc hành trình. Hệ thống sẽ ghi nhận hành vi để gợi ý tour phù hợp hơn.'
                        : 'Hệ thống đang dùng hành vi xem, tìm kiếm và tương tác để đề xuất tour phù hợp với bạn.'
                }
                background="https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&w=1600&q=80"
                badge={
                    isLoggedIn
                        ? 'Gợi ý cá nhân hóa bằng ML.NET'
                        : 'Có thể gợi ý ngay cả khi chưa đăng nhập'
                }
                stats={[
                    { value: `${tours.length}+`, label: 'Tours' },
                    { value: '15+', label: 'Điểm đến' },
                    { value: averageRating, label: 'Đánh giá TB' },
                    { value: '5K+', label: 'Lượt đặt' },
                ]}
                showSearchBar={false}
            />
             <section id="all-tours" className="bg-slate-50 py-16">
                <div className="mx-auto max-w-7xl px-4 md:px-8">
                    <SectionHeader title="TẤT CẢ TOURS" />

                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[280px_1fr]">
                        <aside className="lg:sticky lg:top-24 lg:self-start">
                            <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
                                <div className="mb-5">
                                    <h3 className="text-center text-lg font-black uppercase text-slate-900">
                                        Tìm kiếm tour
                                    </h3>
                                </div>

                                <div className="space-y-4">
                                    <div>
                                        <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-400">
                                            Từ khóa
                                        </label>

                                        <div className="relative">
                                            <Search
                                                size={15}
                                                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                                            />

                                            <input
                                                type="text"
                                                placeholder="Tên tour hoặc điểm đến..."
                                                value={search}
                                                onChange={(event) => {
                                                    setSearch(event.target.value);
                                                    setPage(1);
                                                }}
                                                className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-8 text-sm text-slate-700 outline-none transition-all placeholder:text-slate-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                                            />

                                            {search && (
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setSearch('');
                                                        setPage(1);
                                                    }}
                                                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-600"
                                                >
                                                    <X size={13} />
                                                </button>
                                            )}
                                        </div>
                                    </div>

                                    <div>
                                        <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-400">
                                            Danh mục
                                        </label>

                                        <Dropdown
                                            label="Danh mục"
                                            IconComponent={Tag}
                                            value={category}
                                            options={CATEGORIES.map((item) => ({
                                                value: item,
                                                label: item,
                                            }))}
                                            onChange={(value) => {
                                                setCategory(value);
                                                setPage(1);
                                            }}
                                            fullWidth
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-400">
                                            Thời gian
                                        </label>

                                        <Dropdown
                                            label="Thời gian"
                                            IconComponent={CalendarDays}
                                            value={duration}
                                            options={DURATIONS.map((item) => ({
                                                value: item,
                                                label: item,
                                            }))}
                                            onChange={(value) => {
                                                setDuration(value);
                                                setPage(1);
                                            }}
                                            fullWidth
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-400">
                                            Sắp xếp
                                        </label>

                                        <Dropdown
                                            label="Sắp xếp"
                                            IconComponent={ArrowUpDown}
                                            value={sort}
                                            options={SORTS}
                                            onChange={(value) => {
                                                setSort(value);
                                                setPage(1);
                                            }}
                                            fullWidth
                                        />
                                    </div>
                                </div>

                                {hasFilter && (
                                    <div className="mt-5 border-t border-slate-100 pt-5">
                                        <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                                            Bộ lọc đang chọn
                                        </p>

                                        <div className="flex flex-wrap gap-1.5">
                                            {category !== 'Tất cả' && (
                                                <Chip
                                                    label={category}
                                                    IconComponent={Tag}
                                                    onRemove={() => {
                                                        setCategory('Tất cả');
                                                        setPage(1);
                                                    }}
                                                />
                                            )}

                                            {duration !== 'Tất cả' && (
                                                <Chip
                                                    label={duration}
                                                    IconComponent={CalendarDays}
                                                    onRemove={() => {
                                                        setDuration('Tất cả');
                                                        setPage(1);
                                                    }}
                                                />
                                            )}

                                            {search && (
                                                <Chip
                                                    label={`"${search}"`}
                                                    onRemove={() => {
                                                        setSearch('');
                                                        setPage(1);
                                                    }}
                                                />
                                            )}

                                            {sort !== 'featured' && (
                                                <Chip
                                                    label={
                                                        SORTS.find((item) => item.value === sort)?.label ||
                                                        'Đã sắp xếp'
                                                    }
                                                    IconComponent={ArrowUpDown}
                                                    onRemove={() => {
                                                        setSort('featured');
                                                        setPage(1);
                                                    }}
                                                />
                                            )}
                                        </div>

                                        <button
                                            type="button"
                                            onClick={resetFilters}
                                            className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-xl border border-red-100 bg-red-50 px-3.5 py-2.5 text-sm font-medium text-red-500 transition-all hover:bg-red-100"
                                        >
                                            <X size={14} />
                                            Xóa tất cả bộ lọc
                                        </button>
                                    </div>
                                )}
                            </div>
                        </aside>

                        <main className="min-w-0">
                            {filtered.length === 0 ? (
                                <EmptyState
                                    title="Không tìm thấy tour"
                                    keyword={search}
                                    keywordLabel="từ khóa"
                                    emptyMessage="Không có tour phù hợp với bộ lọc hiện tại."
                                    suggestions={[
                                        'Thử từ khóa khác',
                                        'Xóa bớt bộ lọc',
                                        'Chọn danh mục hoặc thời gian khác',
                                    ]}
                                    buttonText="Xóa bộ lọc"
                                    onReset={resetFilters}
                                />
                            ) : (
                                <>
                                    <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                                        <p className="text-sm text-slate-500">
                                            Tìm thấy <b>{filtered.length}</b> tours
                                        </p>

                                        <p className="flex items-center gap-1.5 text-sm text-slate-400">
                                            <MapPin size={15} />
                                            Chọn tour để xem lịch trình và đặt chỗ
                                        </p>
                                    </div>

                                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                                        {paginated.map((tour) => (
                                            <TourCard key={tour.id} {...tour} />
                                        ))}
                                    </div>

                                    {totalPages > 1 && (
                                        <Pagination
                                            currentPage={page}
                                            totalPages={totalPages}
                                            onPageChange={setPage}
                                        />
                                    )}
                                </>
                            )}
                        </main>
                    </div>
                </div>
            </section>
            {featuredTours.length > 0 && (
                <section className="bg-slate-50 py-16">
                    <div className="mx-auto max-w-7xl px-4 md:px-8">
                        <SectionTitle
                            eyebrow="Được yêu thích"
                            title="Tour nổi bật"
                            description="Những hành trình được nhiều du khách quan tâm, có lịch trình tối ưu và trải nghiệm đáng giá."
                        />

                        <FeaturedCarousel
                            items={featuredTours}
                            renderItem={(tour) => <TourCard {...tour} />}
                            itemsPerPage={4}
                            gap={30}
                            autoPlayMs={4000}
                        />
                    </div>
                </section>
            )}

            {recommendationMode !== 'popular' && (
                <section className="bg-slate-50 py-16">
                    <div className="mx-auto max-w-7xl px-4 md:px-8">
                        <SectionTitle
                            eyebrow="Người dùng tương tự"
                            title="Người có sở thích giống bạn cũng xem"
                            description="Nhóm gợi ý này phù hợp với hướng collaborative filtering trong ML.NET."
                        />

                        <FeaturedCarousel
                            items={similarBehaviorTours}
                            renderItem={(tour) => <TourCard {...tour} />}
                            itemsPerPage={4}
                            gap={30}
                            autoPlayMs={4500}
                        />
                    </div>
                </section>
            )}

           
        </div>
    );
}