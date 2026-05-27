import React, { useEffect, useMemo, useState } from 'react';
import {
    Search,
    X,
    Tag,
    MapPin,
    Eye,
    Sparkles,
    TrendingUp,
    MousePointerClick,
    Globe2,
    Compass,
} from 'lucide-react';

import DestinationsCard from '~/components/Destinations/DestinationsCard';
import HeroSection from '~/components/Hero/HeroSection';
import SectionHeader from '~/components/Common/SectionHeader';
import Pagination from '~/components/Common/Pagination';
import Dropdown from '~/components/Common/Dropdown';
import Chip from '~/components/Common/Chip';
import FeaturedCarousel from '~/components/Common/FeaturedCarousel';
import Loading from '~/components/Common/Loading';
import EmptyState from '~/components/Common/EmptyState';
import SectionTitle from '~/components/Common/SectionTitle';

import {
    mockData,
    FILTERS,
    FILTER_MAP,
    PAGE_SIZE,
} from '~/constants/Destinations.constants';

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

export default function Destinations() {
    const [destinations, setDestinations] = useState([]);
    const [loading, setLoading] = useState(true);

    const [searchTerm, setSearchTerm] = useState('');
    const [activeFilter, setActiveFilter] = useState('Tất cả');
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
            setDestinations(mockData);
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

    const hotDestinations = useMemo(() => {
        return destinations.filter((destination) => destination.featured);
    }, [destinations]);

    const recommendedDestinations = useMemo(() => {
        if (recommendationMode === 'personalized') {
            return destinations
                .filter((destination) => destination.featured)
                .slice(0, 6);
        }

        if (recommendationMode === 'session') {
            return destinations
                .filter((destination) => Number(destination.rating || 0) >= 4.7)
                .slice(0, 6);
        }

        return destinations
            .filter((destination) => destination.featured)
            .slice(0, 6);
    }, [destinations, recommendationMode]);

    const similarBehaviorDestinations = useMemo(() => {
        return destinations
            .filter((destination) => Number(destination.rating || 0) >= 4.6)
            .slice(0, 6);
    }, [destinations]);

    const filtered = useMemo(() => {
        const keyword = searchTerm.trim().toLowerCase();

        return destinations.filter((destination) => {
            const matchSearch =
                !keyword ||
                destination.name.toLowerCase().includes(keyword) ||
                destination.country.toLowerCase().includes(keyword);

            const matchFilter =
                activeFilter === 'Tất cả' ||
                (FILTER_MAP[activeFilter]?.(destination) ?? true);

            return matchSearch && matchFilter;
        });
    }, [destinations, searchTerm, activeFilter]);

    const totalPages = Math.ceil(filtered.length / PAGE_SIZE);

    const paginated = useMemo(() => {
        return filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    }, [filtered, page]);

    const resetFilters = () => {
        setSearchTerm('');
        setActiveFilter('Tất cả');
        setPage(1);
    };

    const hasFilter = searchTerm || activeFilter !== 'Tất cả';

    const recommendationTitle = {
        personalized: 'Điểm đến dành cho bạn',
        session: 'Dựa trên điểm đến bạn vừa xem',
        popular: 'Điểm đến được quan tâm nhiều hôm nay',
    }[recommendationMode];

    const recommendationEyebrow = {
        personalized: 'Cá nhân hóa',
        session: 'Gợi ý tạm thời',
        popular: 'Xu hướng hôm nay',
    }[recommendationMode];

    const recommendationDescription = {
        personalized:
            'Các điểm đến được đề xuất dựa trên lịch sử xem, tìm kiếm, lọc và tương tác từ tài khoản của bạn.',
        session:
            'Bạn chưa đăng nhập, hệ thống đang dùng hành vi trong phiên hiện tại để gợi ý điểm đến phù hợp hơn.',
        popular:
            'Bạn chưa có lịch sử xem, hệ thống đang hiển thị các điểm đến nổi bật và được nhiều người quan tâm.',
    }[recommendationMode];

    if (loading) {
        return <Loading />;
    }

    return (
        <div className="min-h-screen bg-white">
            <HeroSection
                title={
                    isNewVisitor
                        ? 'Tìm điểm đến phù hợp với sở thích của bạn'
                        : 'Tiếp tục khám phá điểm đến bạn quan tâm'
                }
                subtitle={
                    isNewVisitor
                        ? 'Xem điểm đến, tìm kiếm hoặc lọc khu vực. Hệ thống sẽ ghi nhận hành vi để gợi ý phù hợp hơn.'
                        : 'Hệ thống đang dùng hành vi xem, tìm kiếm và tương tác để đề xuất điểm đến phù hợp với bạn.'
                }
                background="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1600&q=80"
                badge={
                    isLoggedIn
                        ? 'Gợi ý điểm đến bằng ML.NET'
                        : 'Có thể gợi ý ngay cả khi chưa đăng nhập'
                }
                stats={[
                    { value: `${destinations.length}+`, label: 'Điểm đến' },
                    { value: '500+', label: 'Tours có sẵn' },
                    { value: '4.8★', label: 'Đánh giá' },
                    { value: '10K+', label: 'Khách hài lòng' },
                ]}
                showSearchBar={false}
            />
            <section id="all-destinations" className="bg-white py-16">
                <div className="mx-auto max-w-7xl px-4 md:px-8">
                    <SectionHeader title="TẤT CẢ ĐIỂM ĐẾN" />

                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[280px_1fr]">
                        <aside className="lg:sticky lg:top-24 lg:self-start">
                            <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
                                <div className="mb-5">
                                    <h3 className="text-center text-lg font-black uppercase text-slate-900">
                                        Tìm kiếm điểm đến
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
                                                placeholder="Tên điểm đến hoặc quốc gia..."
                                                value={searchTerm}
                                                onChange={(event) => {
                                                    setSearchTerm(event.target.value);
                                                    setPage(1);
                                                }}
                                                className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-8 text-sm text-slate-700 outline-none transition-all placeholder:text-slate-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                                            />

                                            {searchTerm && (
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setSearchTerm('');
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
                                            value={activeFilter}
                                            options={FILTERS.map((filter) => ({
                                                value: filter,
                                                label: filter,
                                            }))}
                                            onChange={(value) => {
                                                setActiveFilter(value);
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
                                            {activeFilter !== 'Tất cả' && (
                                                <Chip
                                                    label={activeFilter}
                                                    IconComponent={Tag}
                                                    onRemove={() => {
                                                        setActiveFilter('Tất cả');
                                                        setPage(1);
                                                    }}
                                                />
                                            )}

                                            {searchTerm && (
                                                <Chip
                                                    label={`"${searchTerm}"`}
                                                    onRemove={() => {
                                                        setSearchTerm('');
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
                                    title="Không tìm thấy điểm đến"
                                    keyword={searchTerm}
                                    keywordLabel="từ khóa"
                                    emptyMessage="Không có điểm đến phù hợp với bộ lọc hiện tại."
                                    suggestions={[
                                        'Thử từ khóa khác',
                                        'Xóa bớt bộ lọc',
                                        'Chọn danh mục khác',
                                    ]}
                                    buttonText="Xóa bộ lọc"
                                    onReset={resetFilters}
                                />
                            ) : (
                                <>
                                    <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                                        <p className="text-sm text-slate-500">
                                            Tìm thấy <b>{filtered.length}</b> điểm đến
                                        </p>

                                        <p className="flex items-center gap-1.5 text-sm text-slate-400">
                                            <Compass size={15} />
                                            Chọn điểm đến để xem tour phù hợp
                                        </p>
                                    </div>

                                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                                        {paginated.map((destination) => (
                                            <DestinationsCard
                                                key={destination.id}
                                                {...destination}
                                                onViewTours={() => {}}
                                            />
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
            {hotDestinations.length > 0 && (
                <section className="bg-slate-50 py-16">
                    <div className="mx-auto max-w-7xl px-4 md:px-8">
                        <SectionTitle
                            eyebrow="Được yêu thích"
                            title="Điểm đến nổi bật"
                            description="Những địa điểm được nhiều du khách quan tâm, phù hợp để bắt đầu hành trình tiếp theo của bạn."
                        />

                        <FeaturedCarousel
                            items={hotDestinations}
                            renderItem={(destination) => (
                                <DestinationsCard
                                    {...destination}
                                    onViewTours={() => {}}
                                />
                            )}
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
                            items={similarBehaviorDestinations}
                            renderItem={(destination) => (
                                <DestinationsCard
                                    {...destination}
                                    onViewTours={() => {}}
                                />
                            )}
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