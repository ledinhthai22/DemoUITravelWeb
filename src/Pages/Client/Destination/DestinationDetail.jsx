import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
    ArrowRight,
    ChevronRight,
    MapPin,
    Search,
    Star,
    X,
    Tag,
} from 'lucide-react';

import Breadcrumb from '~/components/UI/Breadcrumbs/Breadcrumbs';
import RelatedSection from '~/components/Tours/RelatedSection';
import FeaturedCarousel from '~/components/Common/FeaturedCarousel';
import TourCard from '~/components/Tours/TourCard';
import DestinationsCard from '~/components/Destinations/DestinationsCard';
import EmptyState from '~/components/Common/EmptyState';
import Pagination from '~/components/Common/Pagination';
import Dropdown from '~/components/Common/Dropdown';
import Chip from '~/components/Common/Chip';

const PAGE_SIZE = 8;

const destinationDetails = {
    'vung-tau': {
        id: 1,
        slug: 'vung-tau',
        name: 'Vũng Tàu',
        country: 'Việt Nam',
        rating: 4.8,
        toursCount: 5,
        image:
            'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
        heroImage:
            'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80',
        description:
            'Vũng Tàu là thành phố biển gần TP.HCM, nổi bật với bãi biển đẹp, hải sản tươi ngon và nhiều điểm check-in phù hợp cho chuyến đi cuối tuần.',
        overview:
            'Vũng Tàu là một trong những điểm du lịch biển quen thuộc của du khách phía Nam. Với vị trí gần TP.HCM, thời gian di chuyển ngắn, chi phí hợp lý và nhiều lựa chọn nghỉ dưỡng, nơi đây rất phù hợp cho gia đình, nhóm bạn, cặp đôi hoặc công ty tổ chức du lịch ngắn ngày. Đây là điểm đến phù hợp để tắm biển, nghỉ dưỡng, ăn hải sản, tổ chức team building hoặc đi du lịch cuối tuần.',
    },

    'da-lat': {
        id: 2,
        slug: 'da-lat',
        name: 'Đà Lạt',
        country: 'Việt Nam',
        rating: 4.9,
        toursCount: 2,
        image:
            'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
        heroImage:
            'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80',
        description:
            'Đà Lạt là thành phố cao nguyên lãng mạn với khí hậu mát mẻ, cảnh quan thơ mộng và nhiều điểm check-in nổi tiếng.',
        overview:
            'Đà Lạt phù hợp với du khách yêu khí hậu se lạnh, cà phê view đồi, rừng thông và các trải nghiệm nghỉ dưỡng nhẹ nhàng.',
    },

    'nha-trang': {
        id: 3,
        slug: 'nha-trang',
        name: 'Vũng Tàu',
        country: 'Việt Nam',
        rating: 4.8,
        toursCount: 1,
        image:
            'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
        heroImage:
            'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80',
        description:
            'Vũng Tàu là thành phố biển nổi tiếng với làn nước trong xanh, đảo đẹp, hải sản phong phú và nhiều khu nghỉ dưỡng ven biển.',
        overview:
            'Vũng Tàu phù hợp với du khách yêu biển, thích nghỉ dưỡng, vui chơi đảo và trải nghiệm các dịch vụ du lịch biển.',
    },
};

const tours = [
    {
        id: 1,
        name: 'Tour Vũng Tàu 2 ngày 1 đêm',
        destination: 'Vũng Tàu',
        destinationSlug: 'vung-tau',
        category: 'Trong nước',
        duration: '2 ngày 1 đêm',
        price: 1690000,
        oldPrice: 1990000,
        discount: 15,
        rating: 4.8,
        reviews: 120,
        image:
            'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
        featured: true,
    },
    {
        id: 2,
        name: 'Tour Vũng Tàu team building',
        destination: 'Vũng Tàu',
        destinationSlug: 'vung-tau',
        category: 'Team building',
        duration: '2 ngày 1 đêm',
        price: 2290000,
        oldPrice: 2690000,
        discount: 14,
        rating: 4.7,
        reviews: 96,
        image:
            'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80',
        featured: true,
    },
    {
        id: 3,
        name: 'Tour Vũng Tàu nghỉ dưỡng resort',
        destination: 'Vũng Tàu',
        destinationSlug: 'vung-tau',
        category: 'Nghỉ dưỡng',
        duration: '3 ngày 2 đêm',
        price: 3290000,
        oldPrice: 3890000,
        discount: 15,
        rating: 4.9,
        reviews: 88,
        image:
            'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=900&q=80',
        featured: false,
    },
    {
        id: 4,
        name: 'Tour Vũng Tàu gia đình cuối tuần',
        destination: 'Vũng Tàu',
        destinationSlug: 'vung-tau',
        category: 'Gia đình',
        duration: '2 ngày 1 đêm',
        price: 1890000,
        oldPrice: 2290000,
        discount: 17,
        rating: 4.8,
        reviews: 74,
        image:
            'https://images.unsplash.com/photo-1528150177508-7cc0c36cda5c?auto=format&fit=crop&w=900&q=80',
        featured: false,
    },
    {
        id: 5,
        name: 'Tour Vũng Tàu biển đảo Hồ Tràm',
        destination: 'Vũng Tàu',
        destinationSlug: 'vung-tau',
        category: 'Biển đảo',
        duration: '2 ngày 1 đêm',
        price: 2490000,
        oldPrice: 2990000,
        discount: 16,
        rating: 4.6,
        reviews: 65,
        image:
            'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=80',
        featured: false,
    },
    {
        id: 6,
        name: 'Tour Đà Lạt săn mây',
        destination: 'Đà Lạt',
        destinationSlug: 'da-lat',
        category: 'Trong nước',
        duration: '3 ngày 2 đêm',
        price: 3490000,
        oldPrice: 3990000,
        discount: 12,
        rating: 4.9,
        reviews: 210,
        image:
            'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80',
        featured: true,
    },
    {
        id: 7,
        name: 'Tour Vũng Tàu biển đảo',
        destination: 'Vũng Tàu',
        destinationSlug: 'nha-trang',
        category: 'Biển đảo',
        duration: '3 ngày 2 đêm',
        price: 3890000,
        oldPrice: 4490000,
        discount: 13,
        rating: 4.8,
        reviews: 214,
        image:
            'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
        featured: true,
    },
    {
        id: 8,
        name: 'Tour Vũng Tàu biển đảo',
        destination: 'Vũng Tàu',
        destinationSlug: 'nha-trang',
        category: 'Biển đảo',
        duration: '3 ngày 2 đêm',
        price: 3890000,
        oldPrice: 4490000,
        discount: 13,
        rating: 4.8,
        reviews: 214,
        image:
            'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
        featured: true,
    },
    {
        id: 9,
        name: 'Tour Vũng Tàu biển đảo',
        destination: 'Vũng Tàu',
        destinationSlug: 'nha-trang',
        category: 'Biển đảo',
        duration: '3 ngày 2 đêm',
        price: 3890000,
        oldPrice: 4490000,
        discount: 13,
        rating: 4.8,
        reviews: 214,
        image:
            'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
        featured: true,
    },
    {
        id: 10,
        name: 'Tour Vũng Tàu biển đảo',
        destination: 'Vũng Tàu',
        destinationSlug: 'nha-trang',
        category: 'Biển đảo',
        duration: '3 ngày 2 đêm',
        price: 3890000,
        oldPrice: 4490000,
        discount: 13,
        rating: 4.8,
        reviews: 214,
        image:
            'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
        featured: true,
    },
    {
        id: 11,
        name: 'Tour Vũng Tàu biển đảo',
        destination: 'Vũng Tàu',
        destinationSlug: 'nha-trang',
        category: 'Biển đảo',
        duration: '3 ngày 2 đêm',
        price: 3890000,
        oldPrice: 4490000,
        discount: 13,
        rating: 4.8,
        reviews: 214,
        image:
            'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
        featured: true,
    },
];

function RatingStars({ value = 5, size = 15 }) {
    return (
        <div className="flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, index) => (
                <Star
                    key={index}
                    size={size}
                    className={
                        index < Math.round(value)
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-slate-300'
                    }
                />
            ))}
        </div>
    );
}


function DestinationHeader({ destination, tourCount }) {
    return (
        <section className="bg-white">
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-8 md:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:py-10">
                <div>
                    <div className="overflow-hidden rounded-3xl bg-slate-100">
                        <img
                            src={destination.heroImage}
                            alt={destination.name}
                            className="h-[300px] w-full object-cover md:h-[430px]"
                        />
                    </div>
                </div>

                <div className="flex flex-col justify-center">
                    <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
                            {destination.country}
                        </span>

                        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
                            {tourCount} tour đang mở
                        </span>
                    </div>

                    <h1 className="mt-4 text-3xl font-bold leading-tight text-slate-900 md:text-5xl">
                        Du lịch {destination.name}
                    </h1>

                    <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-slate-500">
                        <div className="flex items-center gap-1.5">
                            <MapPin size={16} />
                            {destination.country}
                        </div>

                        <div className="flex items-center gap-1.5">
                            <RatingStars value={destination.rating} />
                            <span>{destination.rating} / 5</span>
                        </div>
                    </div>

                    <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-500 md:text-base">
                        {destination.description}
                    </p>

                    <div className="mt-6 rounded-3xl border border-slate-100 bg-slate-50 p-5">
                        <h2 className="text-xl font-bold text-slate-800">
                            Giới thiệu {destination.name}
                        </h2>

                        <p className="mt-3 text-sm leading-7 text-slate-600 md:text-base md:leading-8">
                            {destination.overview}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}


function RelatedDestinations({ currentSlug }) {
    const relatedDestinations = Object.values(destinationDetails)
        .filter((item) => item.slug !== currentSlug)
        .map((item) => ({
            id: item.id,
            slug: item.slug,
            name: item.name,
            country: item.country,
            description: item.description,
            toursCount: item.toursCount,
            rating: item.rating,
            image: item.image,
            img: item.image,
        }));

    if (relatedDestinations.length === 0) return null;

    return (
        <RelatedSection
            title="Điểm đến liên quan"
            description="Các điểm đến có phong cách du lịch tương tự, phù hợp để bạn tham khảo thêm."
            action={
                <Link
                    to="/destinations"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-blue-500 hover:text-blue-600"
                >
                    Xem điểm đến
                    <ArrowRight size={16} />
                </Link>
            }
        >
            <FeaturedCarousel
                items={relatedDestinations}
                renderItem={(item) => (
                    <DestinationsCard
                        {...item}
                        onViewTours={() => { }}
                    />
                )}
                itemsPerPage={3}
                gap={30}
                autoPlayMs={5000}
            />
        </RelatedSection>
    );
}

function NotFoundDestination() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-white px-4">
            <div className="text-center">
                <h2 className="text-2xl font-bold text-slate-800">
                    Không tìm thấy điểm đến
                </h2>

                <p className="mt-2 text-slate-400">
                    Điểm đến có thể đã bị xóa hoặc chưa được cập nhật.
                </p>

                <Link
                    to="/destinations"
                    className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                    Quay lại điểm đến
                    <ChevronRight size={16} />
                </Link>
            </div>
        </div>
    );
}

export default function DestinationDetail() {
    const { slug } = useParams();

    const [searchTerm, setSearchTerm] = useState('');
    const [activeFilter, setActiveFilter] = useState('Tất cả');
    const [page, setPage] = useState(1);

    const destination = destinationDetails[slug];

    const destinationTours = useMemo(() => {
        return tours.filter((tour) => tour.destinationSlug === slug);
    }, [slug]);

    const categories = useMemo(() => {
        const fromTours = destinationTours
            .map((tour) => tour.category)
            .filter(Boolean);

        return ['Tất cả', ...Array.from(new Set(fromTours))];
    }, [destinationTours]);

    const filteredTours = useMemo(() => {
        const keyword = searchTerm.trim().toLowerCase();

        return destinationTours.filter((tour) => {
            const matchSearch =
                !keyword ||
                tour.name.toLowerCase().includes(keyword) ||
                tour.destination.toLowerCase().includes(keyword) ||
                tour.category.toLowerCase().includes(keyword);

            const matchFilter =
                activeFilter === 'Tất cả' || tour.category === activeFilter;

            return matchSearch && matchFilter;
        });
    }, [destinationTours, searchTerm, activeFilter]);

    const totalPages = Math.ceil(filteredTours.length / PAGE_SIZE);

    const paginatedTours = useMemo(() => {
        return filteredTours.slice(
            (page - 1) * PAGE_SIZE,
            page * PAGE_SIZE
        );
    }, [filteredTours, page]);

    const hasFilter = searchTerm || activeFilter !== 'Tất cả';

    const resetFilters = () => {
        setSearchTerm('');
        setActiveFilter('Tất cả');
        setPage(1);
    };

    if (!destination) {
        return <NotFoundDestination />;
    }

    const breadcrumbItems = [
        { label: 'Trang chủ', href: '/' },
        { label: 'Điểm đến', href: '/destinations' },
        { label: destination.name },
    ];

    return (
        <div className="min-h-screen bg-slate-50 mt-20">
            <div className="bg-white">
                <div className="mx-auto max-w-7xl px-4 py-4 md:px-8">
                    <Breadcrumb items={breadcrumbItems} />
                </div>
            </div>

            <DestinationHeader
                destination={destination}
                tourCount={destinationTours.length}
            />


            <section className="bg-slate-50 py-8 md:py-12">
                <div className="mx-auto max-w-7xl px-4 md:px-8">
                    <div className="mb-8 text-center">
                        <h2 className="text-3xl font-black uppercase tracking-[3px] text-slate-950 md:text-4xl">
                            Các tour {destination.name}
                        </h2>
                    </div>

                    <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
                        {/* FILTER LEFT */}
                        <aside className="lg:sticky lg:top-24 lg:self-start">
                            <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm">
                                <div className="mb-5">
                                    <h3 className="text-lg font-black text-center text-slate-900">
                                        Bộ lọc tìm kiếm
                                    </h3>
                                    {/* <p className="mt-1 text-sm leading-6 text-slate-500">
                                        Lọc tour theo tên, điểm đến hoặc loại tour phù hợp.
                                    </p> */}
                                </div>

                                {/* Search */}
                                <div>
                                    <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-400">
                                        Tìm kiếm
                                    </label>

                                    <div className="relative">
                                        <Search
                                            size={15}
                                            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                                        />

                                        <input
                                            type="text"
                                            placeholder="Tên tour hoặc điểm đến..."
                                            value={searchTerm}
                                            onChange={(e) => {
                                                setSearchTerm(e.target.value);
                                                setPage(1);
                                            }}
                                            className="
                            w-full rounded-xl border border-slate-200 bg-white
                            py-2.5 pl-9 pr-8 text-sm text-slate-700 outline-none
                            transition-all placeholder:text-slate-400
                            focus:border-blue-500 focus:ring-1 focus:ring-blue-500
                        "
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

                                {/* Category */}
                                <div className="mt-5">
                                    <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-400">
                                        Loại tour
                                    </label>

                                    <div className="space-y-2">
                                        {categories.map((item) => {
                                            const active = activeFilter === item;

                                            return (
                                                <button
                                                    key={item}
                                                    type="button"
                                                    onClick={() => {
                                                        setActiveFilter(item);
                                                        setPage(1);
                                                    }}
                                                    className={`
                                    flex w-full items-center justify-between rounded-2xl
                                    border px-4 py-3 text-left text-sm font-semibold
                                    transition-all
                                    ${active
                                                            ? 'border-blue-500 bg-blue-50 text-blue-600'
                                                            : 'border-slate-100 bg-slate-50 text-slate-600 hover:border-blue-200 hover:bg-blue-50/60'
                                                        }
                                `}
                                                >
                                                    <span className="flex items-center gap-2">
                                                        <Tag size={15} />
                                                        {item}
                                                    </span>

                                                    {active && (
                                                        <span className="h-2 w-2 rounded-full bg-blue-600" />
                                                    )}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* Active filter */}
                                {hasFilter && (
                                    <div className="mt-5 border-t border-slate-100 pt-5">
                                        <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                                            Đang lọc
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
                                            className="
                            mt-4 flex w-full items-center justify-center gap-1.5
                            rounded-xl border border-red-100 bg-red-50 px-3.5 py-2.5
                            text-sm font-bold text-red-500 transition-all
                            hover:bg-red-100
                        "
                                        >
                                            <X size={14} />
                                            Xóa bộ lọc
                                        </button>
                                    </div>
                                )}
                            </div>
                        </aside>

                        {/* RIGHT CONTENT */}
                        <div className="min-w-0">
                            {filteredTours.length === 0 ? (
                                <EmptyState
                                    title={`Không tìm thấy tour ${destination.name}`}
                                    keyword={searchTerm}
                                    keywordLabel="từ khóa"
                                    emptyMessage={`Hiện chưa có tour ${destination.name} phù hợp với bộ lọc hiện tại.`}
                                    suggestions={[
                                        'Thử từ khóa khác',
                                        'Xóa bớt bộ lọc',
                                        'Chọn loại tour khác',
                                    ]}
                                    buttonText="Xóa bộ lọc"
                                    onReset={resetFilters}
                                />
                            ) : (
                                <>
                                    <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                                        <p className="text-sm text-slate-500">
                                            Tìm thấy <b>{filteredTours.length}</b> tour
                                        </p>

                                        <p className="flex items-center gap-1.5 text-sm text-slate-400">
                                            <MapPin size={15} />
                                            Chọn tour để xem lịch trình và đặt chỗ
                                        </p>
                                    </div>

                                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                                        {paginatedTours.map((tour) => (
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
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-white">
                <div className="mx-auto max-w-7xl px-4 py-12 md:px-8">
                    <RelatedDestinations currentSlug={slug} />
                </div>
            </section>
        </div>
    );
}