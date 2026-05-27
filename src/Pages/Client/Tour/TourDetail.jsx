import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    Star,
    MapPin,
    CalendarDays,
    Clock,
    Users,
    CheckCircle2,
    XCircle,
    ShieldCheck,
    Phone,
    Mail,
    Minus,
    Plus,
    Send,
    ArrowRight,
} from 'lucide-react';

import Breadcrumb from '~/components/UI/Breadcrumbs/Breadcrumbs';
import SelectField from '~/components/UI/Form/SelectField';
import FeaturedCarousel from '~/components/Common/FeaturedCarousel';
import RelatedSection from '~/components/Tours/RelatedSection';
import TourCard from '~/components/Tours/TourCard';
import DestinationsCard from '~/components/Destinations/DestinationsCard';
import Loading from '~/components/Common/Loading';
const tourDetail = {
    id: 1,
    code: 'NDSGN3068-001-100226',
    name: 'Khám phá Đà Lạt mộng mơ',
    destination: 'Đà Lạt, Lâm Đồng',
    departureFrom: 'TP. Hồ Chí Minh',
    transport: 'Xe du lịch',
    category: 'Trong nước',
    duration: '3 ngày 2 đêm',
    rating: 4.8,
    reviewCount: 286,
    booked: 1240,
    price: 3490000,
    oldPrice: 4290000,
    discount: 19,
    availableSeats: 12,
    startDates: ['2026-02-10', '2026-02-18', '2026-03-02', '2026-03-15'],
    endDate: '2026-02-12',
    heroImage:
        'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80',
    images: [
        'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    ],
    description:
        'Hành trình được thiết kế cân bằng giữa tham quan, nghỉ dưỡng và trải nghiệm địa phương. Phù hợp cho gia đình, nhóm bạn hoặc khách muốn khám phá Đà Lạt trong thời gian ngắn.',
    highlights: [
        'Tham quan Quảng trường Lâm Viên, Hồ Xuân Hương',
        'Khám phá Langbiang và các điểm check-in nổi tiếng',
        'Thưởng thức đặc sản Đà Lạt',
        'Khách sạn tiêu chuẩn 3 sao, gần trung tâm',
    ],
    itinerary: [
        {
            day: 'Ngày 1',
            title: 'TP.HCM - Đà Lạt - Quảng trường Lâm Viên',
            content:
                'Đón khách tại điểm hẹn, khởi hành đi Đà Lạt. Đến nơi nhận phòng, tham quan Hồ Xuân Hương, Quảng trường Lâm Viên và tự do khám phá chợ đêm.',
        },
        {
            day: 'Ngày 2',
            title: 'Langbiang - Vườn hoa - Nhà thờ Domain',
            content:
                'Tham quan Langbiang, vườn hoa thành phố, nhà thờ Domain de Marie. Buổi chiều tự do chụp ảnh, uống cà phê và thưởng thức đặc sản địa phương.',
        },
        {
            day: 'Ngày 3',
            title: 'Đà Lạt - Mua sắm đặc sản - TP.HCM',
            content:
                'Trả phòng, mua sắm đặc sản tại chợ Đà Lạt. Sau đó khởi hành về TP.HCM, kết thúc chương trình.',
        },
    ],
    included: [
        'Xe du lịch đời mới',
        'Khách sạn tiêu chuẩn 3 sao',
        'Ăn uống theo lịch trình',
        'Vé tham quan theo chương trình',
        'Hướng dẫn viên',
        'Bảo hiểm du lịch',
    ],
    excluded: [
        'Chi phí cá nhân',
        'Thuế VAT',
        'Tiền tip hướng dẫn viên và tài xế',
        'Dịch vụ ngoài chương trình',
    ],
    policies: [
        'Đặt tour trước ít nhất 3 ngày.',
        'Hủy trước 7 ngày: hoàn 80% giá trị tour.',
        'Hủy trong vòng 3 ngày: phí hủy 50%.',
    ],
    reviews: [
        {
            id: 1,
            name: 'Nguyễn Minh Anh',
            rating: 5,
            date: '12/01/2026',
            content:
                'Tour tổ chức tốt, hướng dẫn viên nhiệt tình, khách sạn sạch sẽ. Lịch trình vừa đủ, không quá gấp.',
        },
        {
            id: 2,
            name: 'Trần Quốc Huy',
            rating: 4,
            date: '05/01/2026',
            content:
                'Cảnh đẹp, đồ ăn ổn, xe thoải mái. Nếu có thêm thời gian tự do buổi tối thì sẽ tốt hơn.',
        },
    ],
};
function TourSummaryItem({ label, value }) {
    return (
        <div className="rounded-2xl border border-slate-100 bg-white px-4 py-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                {label}
            </p>
            <p className="mt-1 text-sm font-bold text-slate-800">
                {value}
            </p>
        </div>
    );
}
const relatedTours = [
    {
        id: 2,
        name: 'Đà Lạt săn mây Cầu Đất',
        destination: 'Đà Lạt, Lâm Đồng',
        category: 'Trong nước',
        duration: '2 ngày 1 đêm',
        price: 2490000,
        oldPrice: 2990000,
        rating: 4.7,
        reviews: 128,
        featured: true,
        image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80',
    },
    {
        id: 3,
        name: 'Nha Trang biển xanh',
        destination: 'Nha Trang, Khánh Hòa',
        category: 'Trong nước',
        duration: '3 ngày 2 đêm',
        price: 3890000,
        oldPrice: 4490000,
        rating: 4.8,
        reviews: 214,
        featured: true,
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
    },
    {
        id: 4,
        name: 'Phú Quốc nghỉ dưỡng',
        destination: 'Phú Quốc, Kiên Giang',
        category: 'Trong nước',
        duration: '4 ngày 3 đêm',
        price: 5290000,
        oldPrice: 6190000,
        rating: 4.9,
        reviews: 342,
        featured: true,
        image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=900&q=80',
    },
    {
        id: 5,
        name: 'Mũi Né nghỉ dưỡng cuối tuần',
        destination: 'Phan Thiết, Bình Thuận',
        category: 'Trong nước',
        duration: '2 ngày 1 đêm',
        price: 2190000,
        oldPrice: 2690000,
        rating: 4.6,
        reviews: 96,
        featured: false,
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
    },
    {
        id: 6,
        name: 'Huế - Đà Nẵng - Hội An',
        destination: 'Miền Trung, Việt Nam',
        category: 'Trong nước',
        duration: '4 ngày 3 đêm',
        price: 4590000,
        oldPrice: 5290000,
        rating: 4.8,
        reviews: 188,
        featured: false,
        image: 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=900&q=80',
    },
];
const relatedDestinations = [
    {
        id: 1,
        name: 'Đà Lạt',
        country: 'Việt Nam',
        tours: 12,
        rating: 4.8,
        featured: true,
        image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=80',
        img: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=80',
    },
    {
        id: 2,
        name: 'Nha Trang',
        country: 'Việt Nam',
        tours: 8,
        rating: 4.7,
        featured: true,
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
        img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
    },
    {
        id: 3,
        name: 'Phú Quốc',
        country: 'Việt Nam',
        tours: 10,
        rating: 4.9,
        featured: true,
        image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=900&q=80',
        img: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=900&q=80',
    },
    {
        id: 4,
        name: 'Hội An',
        country: 'Việt Nam',
        tours: 9,
        rating: 4.8,
        featured: false,
        image: 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=900&q=80',
        img: 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=900&q=80',
    },
];

const formatCurrency = (value) =>
    new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND',
    }).format(value);

const formatDate = (value) => {
    if (!value || typeof value !== 'string') return 'Đang cập nhật';

    const parts = value.split('-');

    if (parts.length !== 3) return value;

    const [year, month, day] = parts;

    return `${day}/${month}/${year}`;
};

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

function SectionBlock({ title, children }) {
    return (
        <section className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm md:p-6">
            <h2 className="text-xl font-bold text-slate-800 md:text-2xl">
                {title}
            </h2>
            <div className="mt-5">{children}</div>
        </section>
    );
}

function InfoPill({ icon: Icon, label, value }) {
    return (
        <div className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Icon size={18} />
            </div>
            <div>
                <p className="text-xs text-slate-400">{label}</p>
                <p className="text-sm font-semibold text-slate-700">{value}</p>
            </div>
        </div>
    );
}

function Counter({ label, value, min = 0, onMinus, onPlus }) {
    return (
        <div className="flex items-center justify-between rounded-2xl bg-slate-50 p-3">
            <p className="text-sm font-semibold text-slate-700">{label}</p>

            <div className="flex items-center gap-3">
                <button
                    type="button"
                    onClick={onMinus}
                    disabled={value <= min}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:border-blue-500 hover:text-blue-600 disabled:cursor-not-allowed disabled:opacity-40"
                >
                    <Minus size={14} />
                </button>

                <span className="w-6 text-center text-sm font-semibold text-slate-700">
                    {value}
                </span>

                <button
                    type="button"
                    onClick={onPlus}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:border-blue-500 hover:text-blue-600"
                >
                    <Plus size={14} />
                </button>
            </div>
        </div>
    );
}

function BookingCard({
    tour,
    selectedDate,
    setSelectedDate,
    adults,
    setAdults,
    children,
    setChildren,
}) {
    const startDateOptions = tour.startDates.map((date) => ({
        value: date,
        label: formatDate(date),
    }));

    const childPrice = tour.price * 0.7;

    const totalPrice = useMemo(() => {
        return adults * tour.price + children * childPrice;
    }, [adults, children, tour.price, childPrice]);

    const handleBooking = () => {
        const bookingData = {
            tourId: tour.id,
            tourName: tour.name,
            destination: tour.destination,
            duration: tour.duration,
            image: tour.images?.[0] || tour.heroImage,
            selectedDate,
            adults,
            children,
            totalGuests: adults + children,
            price: tour.price,
            childPrice,
            totalPrice,
        };

        sessionStorage.setItem('bookingData', JSON.stringify(bookingData));
        window.location.href = '/checkout';
    };

    return (
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/70">
            <div className="bg-blue-600 px-5 py-4 text-white">
                <p className="text-xs font-bold uppercase tracking-[2px] text-blue-100">
                    Giá từ
                </p>

                <div className="mt-1 flex flex-wrap items-end gap-2">
                    <span className="text-3xl font-black leading-none">
                        {formatCurrency(tour.price)}
                    </span>
                    <span className="text-sm font-medium text-blue-100">
                        / khách
                    </span>
                </div>

                <div className="mt-2 flex items-center gap-2">
                    <span className="text-sm text-blue-100 line-through">
                        {formatCurrency(tour.oldPrice)}
                    </span>

                    <span className="rounded-full bg-red-500 px-2.5 py-1 text-xs font-bold text-white">
                        -{tour.discount}%
                    </span>
                </div>
            </div>

            <div className="p-5">
                <div className="mb-4 grid grid-cols-2 gap-3">
                    <div className="rounded-2xl bg-slate-50 p-3">
                        <p className="text-xs text-slate-400">Mã tour</p>
                        <p className="mt-1 text-sm font-bold text-slate-800">
                            {tour.code}
                        </p>
                    </div>

                    <div className="rounded-2xl bg-slate-50 p-3">
                        <p className="text-xs text-slate-400">Số chỗ</p>
                        <p className="mt-1 text-sm font-bold text-red-500">
                            Còn {tour.availableSeats} chỗ
                        </p>
                    </div>
                </div>

                <SelectField
                    label="Ngày khởi hành"
                    value={selectedDate}
                    onChange={setSelectedDate}
                    options={startDateOptions}
                    placeholder="Chọn ngày khởi hành"
                    IconComponent={CalendarDays}
                />

                <div className="mt-4 space-y-3">
                    <Counter
                        label="Người lớn"
                        value={adults}
                        min={1}
                        onMinus={() => setAdults((prev) => Math.max(1, prev - 1))}
                        onPlus={() => setAdults((prev) => prev + 1)}
                    />

                    <Counter
                        label="Trẻ em"
                        value={children}
                        min={0}
                        onMinus={() => setChildren((prev) => Math.max(0, prev - 1))}
                        onPlus={() => setChildren((prev) => prev + 1)}
                    />
                </div>

                <div className="mt-5 rounded-2xl bg-slate-50 p-4">
                    <div className="flex justify-between text-sm text-slate-500">
                        <span>Người lớn x {adults}</span>
                        <span>{formatCurrency(tour.price * adults)}</span>
                    </div>

                    {children > 0 && (
                        <div className="mt-2 flex justify-between text-sm text-slate-500">
                            <span>Trẻ em x {children}</span>
                            <span>{formatCurrency(childPrice * children)}</span>
                        </div>
                    )}

                    <div className="my-3 h-px bg-slate-200" />

                    <div className="flex items-center justify-between gap-3">
                        <span className="font-bold text-slate-800">
                            Tổng cộng
                        </span>
                        <span className="text-xl font-black text-blue-600">
                            {formatCurrency(totalPrice)}
                        </span>
                    </div>
                </div>

                <button
                    type="button"
                    onClick={handleBooking}
                    disabled={!selectedDate}
                    className="
                        mt-5 flex w-full items-center justify-center gap-2
                        rounded-2xl bg-red-500 px-5 py-3.5 text-sm font-bold
                        text-white shadow-lg shadow-red-100 transition
                        hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-60
                    "
                >
                    Đặt tour ngay
                    <ArrowRight size={17} />
                </button>

                <div className="mt-4 grid grid-cols-2 gap-3">
                    <a
                        href="tel:0900000000"
                        className="
                            flex items-center justify-center gap-2 rounded-2xl
                            border border-slate-200 px-4 py-3 text-sm font-semibold
                            text-slate-600 transition hover:border-blue-500 hover:text-blue-600
                        "
                    >
                        <Phone size={16} />
                        Gọi tư vấn
                    </a>

                    <a
                        href="mailto:support@example.com"
                        className="
                            flex items-center justify-center gap-2 rounded-2xl
                            border border-slate-200 px-4 py-3 text-sm font-semibold
                            text-slate-600 transition hover:border-blue-500 hover:text-blue-600
                        "
                    >
                        <Mail size={16} />
                        Email
                    </a>
                </div>

                <p className="mt-4 text-center text-xs leading-5 text-slate-400">
                    Giá có thể thay đổi theo ngày khởi hành và số lượng khách.
                </p>
            </div>
        </div>
    );
}

export default function TourDetail() {
    const [loading, setLoading] = useState(true);
    const [tour, setTour] = useState(null);
    const [activeImage, setActiveImage] = useState(0);
    const [selectedDate, setSelectedDate] = useState('');
    const [adults, setAdults] = useState(1);
    const [children, setChildren] = useState(0);

    useEffect(() => {
        const timer = setTimeout(() => {
            setTour(tourDetail);
            setSelectedDate(tourDetail.startDates[0]);
            setLoading(false);
        }, 500);

        return () => clearTimeout(timer);
    }, []);

    if (loading) {
        return (
            <Loading />
        );
    }

    if (!tour) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-white">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-slate-800">
                        Không tìm thấy tour
                    </h2>
                    <p className="mt-2 text-slate-400">
                        Tour có thể đã bị xóa hoặc không còn hoạt động.
                    </p>
                </div>
            </div>
        );
    }

    const breadcrumbItems = [
        { label: 'Trang chủ', href: '/' },
        { label: 'Tours', href: '/tours' },
        { label: tour.name },
    ];

    return (
        <div className="min-h-screen bg-slate-50 mt-20">


            {/* HEADER TOUR */}
            <section className="bg-white">
                {/* BREADCRUMB */}

                <div className="mx-auto max-w-7xl px-4 py-4 md:px-8">
                    <Breadcrumb items={breadcrumbItems} />
                </div>
                <div className="mx-auto max-w-7xl px-4 py-6 md:px-8">
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                        <div className="max-w-4xl">
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="rounded-full bg-blue-600 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
                                    {tour.category}
                                </span>

                                <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-red-500">
                                    Giảm {tour.discount}%
                                </span>

                                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
                                    Mã tour: {tour.code}
                                </span>
                            </div>

                            <h1 className="mt-4 text-2xl font-black leading-tight text-slate-900 md:text-4xl">
                                {tour.name}
                            </h1>

                            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-500">
                                <span className="flex items-center gap-1.5">
                                    <MapPin size={16} />
                                    {tour.destination}
                                </span>

                                <span className="flex items-center gap-1.5">
                                    <Clock size={16} />
                                    {tour.duration}
                                </span>

                                <span className="flex items-center gap-1.5">
                                    <RatingStars value={tour.rating} />
                                    <span>
                                        {tour.rating} / 5 ({tour.reviewCount} đánh giá)
                                    </span>
                                </span>
                            </div>
                        </div>


                    </div>
                </div>
            </section>

            {/* GALLERY + BOOKING */}
            <section className="bg-white pb-8">
                <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 md:px-8 lg:grid-cols-[1fr_380px]">
                    <div>
                        <div className="grid gap-3 lg:grid-cols-[1.4fr_0.6fr]">
                            <div className="overflow-hidden rounded-3xl bg-slate-100">
                                <img
                                    src={tour.images[activeImage]}
                                    alt={tour.name}
                                    className="h-[280px] w-full object-cover md:h-[470px]"
                                />
                            </div>

                            <div className="grid grid-cols-3 gap-3 lg:grid-cols-1">
                                {tour.images.map((image, index) => (
                                    <button
                                        key={image}
                                        type="button"
                                        onClick={() => setActiveImage(index)}
                                        className={`
                                        h-24 overflow-hidden rounded-2xl border bg-slate-100 transition
                                        md:h-36 lg:h-[148px]
                                        ${activeImage === index
                                                ? 'border-blue-500 ring-2 ring-blue-100'
                                                : 'border-transparent hover:border-blue-300'
                                            }
                                    `}
                                    >
                                        <img
                                            src={image}
                                            alt={`${tour.name} ${index + 1}`}
                                            className="h-full w-full object-cover"
                                        />
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                            <TourSummaryItem
                                label="Khởi hành"
                                value={formatDate(selectedDate)}
                            />
                            <TourSummaryItem
                                label="Kết thúc"
                                value={formatDate(tour.endDate)}
                            />
                            <TourSummaryItem
                                label="Nơi khởi hành"
                                value={tour.departureFrom}
                            />
                            <TourSummaryItem
                                label="Phương tiện"
                                value={tour.transport}
                            />
                        </div>
                    </div>

                    <aside className="lg:sticky lg:top-24 lg:self-start">
                        <BookingCard
                            tour={tour}
                            selectedDate={selectedDate}
                            setSelectedDate={setSelectedDate}
                            adults={adults}
                            setAdults={setAdults}
                            children={children}
                            setChildren={setChildren}
                        />
                    </aside>
                </div>
            </section>

            {/* MAIN CONTENT */}
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-8 md:px-8 lg:grid-cols-[1fr_360px]">
                <div className="space-y-6">
                    <SectionBlock title="Tổng quan tour">
                        <p className="text-sm leading-7 text-slate-600 md:text-base">
                            {tour.description}
                        </p>

                        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                            <InfoPill
                                icon={CalendarDays}
                                label="Thời gian"
                                value={tour.duration}
                            />
                            <InfoPill
                                icon={Users}
                                label="Đã đặt"
                                value={`${tour.booked}+ lượt`}
                            />
                            <InfoPill
                                icon={ShieldCheck}
                                label="Bảo hiểm"
                                value="Có hỗ trợ"
                            />
                        </div>
                    </SectionBlock>

                    <SectionBlock title="Điểm nổi bật">
                        <div className="grid gap-3 sm:grid-cols-2">
                            {tour.highlights.map((item) => (
                                <div
                                    key={item}
                                    className="flex gap-3 rounded-2xl bg-slate-50 p-4"
                                >
                                    <CheckCircle2
                                        className="mt-0.5 shrink-0 text-blue-600"
                                        size={18}
                                    />
                                    <p className="text-sm leading-6 text-slate-600">
                                        {item}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </SectionBlock>

                    <SectionBlock title="Chương trình tour">
                        <div className="relative space-y-5">
                            {tour.itinerary.map((item, index) => (
                                <div key={item.day} className="relative flex gap-4">
                                    <div className="flex flex-col items-center">
                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-black text-white">
                                            {index + 1}
                                        </div>

                                        {index !== tour.itinerary.length - 1 && (
                                            <div className="mt-2 h-full w-px bg-blue-100" />
                                        )}
                                    </div>

                                    <div className="flex-1 rounded-3xl border border-slate-100 bg-slate-50 p-5">
                                        <p className="text-sm font-bold text-blue-600">
                                            {item.day}
                                        </p>

                                        <h3 className="mt-1 text-base font-black text-slate-900">
                                            {item.title}
                                        </h3>

                                        <p className="mt-3 text-sm leading-7 text-slate-600">
                                            {item.content}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </SectionBlock>

                    <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
                        <SectionBlock title="Giá tour bao gồm">
                            <div className="space-y-3">
                                {tour.included.map((item) => (
                                    <div key={item} className="flex gap-3">
                                        <CheckCircle2
                                            className="mt-0.5 shrink-0 text-emerald-500"
                                            size={18}
                                        />
                                        <p className="text-sm leading-6 text-slate-600">
                                            {item}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </SectionBlock>

                        <SectionBlock title="Giá tour không bao gồm">
                            <div className="space-y-3">
                                {tour.excluded.map((item) => (
                                    <div key={item} className="flex gap-3">
                                        <XCircle
                                            className="mt-0.5 shrink-0 text-red-500"
                                            size={18}
                                        />
                                        <p className="text-sm leading-6 text-slate-600">
                                            {item}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </SectionBlock>
                    </section>

                    <SectionBlock title="Điều kiện đặt tour">
                        <div className="space-y-3">
                            {tour.policies.map((item) => (
                                <div
                                    key={item}
                                    className="rounded-2xl bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-600"
                                >
                                    {item}
                                </div>
                            ))}
                        </div>
                    </SectionBlock>

                    <SectionBlock title="Đánh giá khách hàng">
                        <div className="mb-5 flex flex-col gap-3 rounded-2xl bg-blue-50 p-4 sm:flex-row sm:items-center sm:justify-between">
                            <div className="flex items-center gap-2">
                                <span className="text-2xl font-black text-blue-600">
                                    {tour.rating}
                                </span>
                                <RatingStars value={tour.rating} />
                            </div>

                            <div className="rounded-full bg-white px-3 py-1.5 text-sm font-bold text-blue-600 shadow-sm">
                                {tour.reviewCount} đánh giá
                            </div>
                        </div>

                        <div className="space-y-4">
                            {tour.reviews.map((review) => (
                                <div
                                    key={review.id}
                                    className="rounded-2xl border border-slate-100 bg-white p-4"
                                >
                                    <div className="flex items-center justify-between gap-3">
                                        <div>
                                            <h3 className="font-bold text-slate-800">
                                                {review.name}
                                            </h3>
                                            <p className="text-xs text-slate-400">
                                                {review.date}
                                            </p>
                                        </div>

                                        <RatingStars value={review.rating} />
                                    </div>

                                    <p className="mt-3 text-sm leading-6 text-slate-600">
                                        {review.content}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </SectionBlock>
                </div>

                <aside className="hidden lg:block">
                    <div className="sticky top-24 space-y-4">
                        <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm">
                            <h3 className="text-base font-black text-slate-900">
                                Vì sao nên đặt tour này?
                            </h3>

                            <div className="mt-4 space-y-3">
                                {[
                                    'Lịch trình rõ ràng, dễ theo dõi',
                                    'Giá tour trọn gói, minh bạch',
                                    'Có tư vấn trước khi thanh toán',
                                    'Hỗ trợ thay đổi thông tin đặt tour',
                                ].map((item) => (
                                    <div key={item} className="flex gap-3">
                                        <CheckCircle2
                                            size={17}
                                            className="mt-0.5 shrink-0 text-blue-600"
                                        />
                                        <p className="text-sm leading-6 text-slate-600">
                                            {item}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>

                       
                    </div>
                </aside>
            </div>

            {/* RELATED */}
            <section className="bg-white">
                <div className="mx-auto max-w-7xl px-4 py-12 md:px-8">
                    <RelatedSection
                        title="Tour liên quan"
                        description="Những hành trình có điểm đến, thời gian hoặc phong cách tương tự tour bạn đang xem."
                        action={
                            <Link
                                to="/tours"
                                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-blue-500 hover:text-blue-600"
                            >
                                Xem tất cả tour
                                <ArrowRight size={16} />
                            </Link>
                        }
                    >
                        <FeaturedCarousel
                            items={relatedTours}
                            renderItem={(item) => <TourCard {...item} />}
                            itemsPerPage={4}
                            gap={30}
                            autoPlayMs={4500}
                        />
                    </RelatedSection>

                    <RelatedSection
                        title="Địa điểm liên quan"
                        description="Các điểm đến được nhiều du khách lựa chọn cùng nhóm hành trình này."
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
                                    id={item.id}
                                    image={item.image || item.img}
                                    name={item.name}
                                    country={item.country}
                                    toursCount={item.tours}
                                    rating={item.rating}
                                    description="Điểm đến được nhiều du khách lựa chọn trong các tour nổi bật."
                                />
                            )}
                            itemsPerPage={4}
                            gap={20}
                            autoPlayMs={5000}
                        />
                    </RelatedSection>
                </div>
            </section>
        </div>
    );
}