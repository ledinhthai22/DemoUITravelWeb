import React, { useEffect, useMemo, useState } from 'react';
import {
    Search,
    X,
    MapPin,
    Star,
    ConciergeBell,
    ArrowUpDown,
    Sparkles,
    Eye,
    TrendingUp,
    MousePointerClick,
    BedDouble,
    Hotel,
    ShieldCheck,
} from 'lucide-react';

import HotelCard from '~/components/Hotel/HotelCard';
import Dropdown from '~/components/Common/Dropdown';
import Chip from '~/components/Common/Chip';
import SectionHeader from '~/components/Common/SectionHeader';
import Pagination from '~/components/Common/Pagination';
import HeroSection from '~/components/Hero/HeroSection';
import FeaturedCarousel from '~/components/Common/FeaturedCarousel';
import Loading from '~/components/Common/Loading';
import SectionTitle from '~/components/Common/SectionTitle';
import EmptyState from '~/components/Common/EmptyState';

import {
    mockHotels,
    LOCATIONS,
    STARS_OPTIONS,
    AMENITY_LIST,
    SORTS,
    PAGE_SIZE,
} from '~/constants/hotel.constants';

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

export default function HotelPage() {
    const [hotels, setHotels] = useState([]);
    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState('');
    const [location, setLocation] = useState('Tất cả');
    const [starFilter, setStarFilter] = useState('Tất cả');
    const [amenityFilter, setAmenityFilter] = useState([]);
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
            setHotels(mockHotels);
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

    const handleAmenityChange = (value) => {
        if (value === '__clear__') {
            setAmenityFilter([]);
            setPage(1);
            return;
        }

        setAmenityFilter((prev) =>
            prev.includes(value)
                ? prev.filter((item) => item !== value)
                : [...prev, value]
        );

        setPage(1);
    };

    const isLoggedIn = Boolean(user);
    const hasAnonymousBehavior = !isLoggedIn && recentBehaviorCount > 0;
    const isNewVisitor = !isLoggedIn && recentBehaviorCount === 0;

    const recommendationMode = useMemo(() => {
        if (isLoggedIn) return 'personalized';
        if (hasAnonymousBehavior) return 'session';
        return 'popular';
    }, [isLoggedIn, hasAnonymousBehavior]);

    const featuredHotels = useMemo(() => {
        return hotels.filter((hotel) => hotel.featured);
    }, [hotels]);

    const recommendedHotels = useMemo(() => {
        if (recommendationMode === 'personalized') {
            return hotels
                .filter((hotel) => hotel.featured)
                .slice(0, 6);
        }

        if (recommendationMode === 'session') {
            return hotels
                .filter((hotel) => Number(hotel.rating || 0) >= 4.7)
                .slice(0, 6);
        }

        return hotels
            .filter((hotel) => hotel.featured)
            .slice(0, 6);
    }, [hotels, recommendationMode]);

    const similarBehaviorHotels = useMemo(() => {
        return hotels
            .filter((hotel) => Number(hotel.rating || 0) >= 4.6)
            .slice(0, 6);
    }, [hotels]);

    const averageRating = useMemo(() => {
        if (!hotels.length) return '0.0';

        const total = hotels.reduce(
            (sum, hotel) => sum + Number(hotel.rating || 0),
            0
        );

        return (total / hotels.length).toFixed(1);
    }, [hotels]);

    const filtered = useMemo(() => {
        const keyword = search.trim().toLowerCase();

        const result = hotels.filter((hotel) => {
            const name = hotel.name?.toLowerCase() || '';
            const hotelLocation = hotel.location?.toLowerCase() || '';

            const matchSearch =
                !keyword ||
                name.includes(keyword) ||
                hotelLocation.includes(keyword);

            const matchLocation =
                location === 'Tất cả' || hotel.location === location;

            const matchStar =
                starFilter === 'Tất cả' ||
                hotel.stars === parseInt(starFilter, 10);

            const matchAmenity =
                amenityFilter.length === 0 ||
                amenityFilter.every((amenity) =>
                    hotel.amenities?.includes(amenity)
                );

            return matchSearch && matchLocation && matchStar && matchAmenity;
        });

        return [...result].sort((a, b) => {
            if (sort === 'price_asc') return a.price - b.price;
            if (sort === 'price_desc') return b.price - a.price;
            if (sort === 'rating') return b.rating - a.rating;

            return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
        });
    }, [hotels, search, location, starFilter, amenityFilter, sort]);

    const totalPages = Math.ceil(filtered.length / PAGE_SIZE);

    const paginated = useMemo(() => {
        return filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    }, [filtered, page]);

    const resetFilters = () => {
        setSearch('');
        setLocation('Tất cả');
        setStarFilter('Tất cả');
        setAmenityFilter([]);
        setSort('featured');
        setPage(1);
    };

    const hasFilter =
        search ||
        location !== 'Tất cả' ||
        starFilter !== 'Tất cả' ||
        amenityFilter.length > 0 ||
        sort !== 'featured';

    const recommendationTitle = {
        personalized: 'Khách sạn dành cho bạn',
        session: 'Dựa trên khách sạn bạn vừa xem',
        popular: 'Khách sạn được quan tâm nhiều hôm nay',
    }[recommendationMode];

    const recommendationEyebrow = {
        personalized: 'Cá nhân hóa',
        session: 'Gợi ý tạm thời',
        popular: 'Xu hướng hôm nay',
    }[recommendationMode];

    const recommendationDescription = {
        personalized:
            'Các khách sạn được đề xuất dựa trên lịch sử xem, tìm kiếm, lọc tiện ích và tương tác từ tài khoản của bạn.',
        session:
            'Bạn chưa đăng nhập, hệ thống đang dùng hành vi trong phiên hiện tại để gợi ý khách sạn phù hợp hơn.',
        popular:
            'Bạn chưa có lịch sử xem, hệ thống đang hiển thị các khách sạn nổi bật và được nhiều người quan tâm.',
    }[recommendationMode];

    if (loading) {
        return <Loading />;
    }

    return (
        <div className="min-h-screen bg-white">
            <HeroSection
                title={
                    isNewVisitor
                        ? 'Tìm nơi lưu trú phù hợp với bạn'
                        : 'Tiếp tục khám phá khách sạn bạn quan tâm'
                }
                subtitle={
                    isNewVisitor
                        ? 'Xem khách sạn, tìm kiếm hoặc lọc tiện ích. Hệ thống sẽ ghi nhận hành vi để gợi ý nơi lưu trú phù hợp hơn.'
                        : 'Hệ thống đang dùng hành vi xem, tìm kiếm và tương tác để đề xuất khách sạn phù hợp với bạn.'
                }
                background="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1600&q=80"
                badge={
                    isLoggedIn
                        ? 'Gợi ý khách sạn bằng ML.NET'
                        : 'Có thể gợi ý ngay cả khi chưa đăng nhập'
                }
                stats={[
                    { value: `${hotels.length}+`, label: 'Khách sạn' },
                    { value: '24+', label: 'Phòng trống' },
                    { value: averageRating, label: 'Đánh giá TB' },
                    { value: '10K+', label: 'Lượt đặt' },
                ]}
                showSearchBar={false}
            />
            <section id="all-hotels" className="bg-white py-16">
                <div className="mx-auto max-w-7xl px-4 md:px-8">
                    <SectionHeader title="TẤT CẢ KHÁCH SẠN" />

                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[280px_1fr]">
                        <aside className="lg:sticky lg:top-24 lg:self-start">
                            <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm">
                                <div className="mb-5">
                                    <h3 className="text-center text-lg font-black uppercase text-slate-900">
                                        Bộ lọc khách sạn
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
                                                placeholder="Tên khách sạn hoặc thành phố..."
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
                                            Địa điểm
                                        </label>

                                        <Dropdown
                                            label="Địa điểm"
                                            IconComponent={MapPin}
                                            value={location}
                                            options={LOCATIONS.map((item) => ({
                                                value: item,
                                                label: item,
                                            }))}
                                            onChange={(value) => {
                                                setLocation(value);
                                                setPage(1);
                                            }}
                                            fullWidth
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-400">
                                            Hạng sao
                                        </label>

                                        <Dropdown
                                            label="Hạng sao"
                                            IconComponent={Star}
                                            value={starFilter}
                                            options={STARS_OPTIONS}
                                            onChange={(value) => {
                                                setStarFilter(value);
                                                setPage(1);
                                            }}
                                            fullWidth
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-400">
                                            Tiện ích
                                        </label>

                                        <Dropdown
                                            label="Tiện ích"
                                            IconComponent={ConciergeBell}
                                            multiSelect
                                            selected={amenityFilter}
                                            options={AMENITY_LIST.map((item) => ({
                                                value: item,
                                                label: item,
                                            }))}
                                            onChange={handleAmenityChange}
                                            searchable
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
                                            {location !== 'Tất cả' && (
                                                <Chip
                                                    label={location}
                                                    IconComponent={MapPin}
                                                    onRemove={() => {
                                                        setLocation('Tất cả');
                                                        setPage(1);
                                                    }}
                                                />
                                            )}

                                            {starFilter !== 'Tất cả' && (
                                                <Chip
                                                    label={`${starFilter} Sao`}
                                                    IconComponent={Star}
                                                    onRemove={() => {
                                                        setStarFilter('Tất cả');
                                                        setPage(1);
                                                    }}
                                                />
                                            )}

                                            {amenityFilter.map((amenity) => (
                                                <Chip
                                                    key={amenity}
                                                    label={amenity}
                                                    IconComponent={ConciergeBell}
                                                    onRemove={() => handleAmenityChange(amenity)}
                                                />
                                            ))}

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
                                                        SORTS.find((item) => item.value === sort)
                                                            ?.label || 'Đã sắp xếp'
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
                                    title="Không tìm thấy khách sạn"
                                    keyword={search}
                                    keywordLabel="từ khóa"
                                    emptyMessage="Không có khách sạn phù hợp với bộ lọc hiện tại."
                                    suggestions={[
                                        'Thử từ khóa khác',
                                        'Xóa bớt bộ lọc',
                                        'Chọn địa điểm hoặc hạng sao khác',
                                    ]}
                                    buttonText="Xóa bộ lọc"
                                    onReset={resetFilters}
                                />
                            ) : (
                                <>
                                    <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                                        <p className="text-sm text-slate-500">
                                            Tìm thấy <b>{filtered.length}</b> khách sạn
                                        </p>

                                        <p className="flex items-center gap-1.5 text-sm text-slate-400">
                                            <ShieldCheck size={15} />
                                            Chọn khách sạn để xem phòng và đặt chỗ
                                        </p>
                                    </div>

                                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                                        {paginated.map((hotel) => (
                                            <HotelCard key={hotel.id} {...hotel} />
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
            {featuredHotels.length > 0 && (
                <section className="bg-slate-50 py-16">
                    <div className="mx-auto max-w-7xl px-4 md:px-8">
                        <SectionTitle
                            eyebrow="Được yêu thích"
                            title="Khách sạn nổi bật"
                            description="Những khách sạn được đánh giá cao, vị trí thuận tiện và được nhiều du khách lựa chọn."
                        />

                        <FeaturedCarousel
                            items={featuredHotels}
                            renderItem={(hotel) => <HotelCard {...hotel} />}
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
                            items={similarBehaviorHotels}
                            renderItem={(hotel) => <HotelCard {...hotel} />}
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