import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    Star,
    Clock,
    ChevronRight,
    ShieldCheck,
    MapPin,
    Flame,
    Quote,
    Sparkles,
    Eye,
    TrendingUp,
    Heart,
    UserRound,
    MousePointerClick,
    Globe,
    ArrowRight,
} from 'lucide-react';

import BlogCard from '~/components/Blog/BlogCard';
import HeroSection from '~/components/Hero/HeroSection';
import FeaturedCarousel from '~/components/Common/FeaturedCarousel';
import TourCard from '~/components/Tours/TourCard';
import SectionTitle from '~/components/Common/SectionTitle';
import {
    destinations,
    bestTours,
    hotDeals,
    testimonials,
    blogPosts,
    partners,
    travelPlaces
} from '~/constants/Home.constants';
import DestinationsCard from '~/components/Destinations/DestinationsCard';

function getAnonymousId() {
    let anonymousId = localStorage.getItem('anonymousId');

    if (!anonymousId) {
        anonymousId = crypto.randomUUID();
        localStorage.setItem('anonymousId', anonymousId);
    }

    return anonymousId;
}

function CountdownDisplay() {
    const [timeLeft, setTimeLeft] = useState(23 * 3600000 + 14 * 60000 + 7000);

    useEffect(() => {
        const id = setInterval(() => {
            setTimeLeft((t) => Math.max(0, t - 1000));
        }, 1000);

        return () => clearInterval(id);
    }, []);

    const h = String(Math.floor(timeLeft / 3600000)).padStart(2, '0');
    const m = String(Math.floor((timeLeft % 3600000) / 60000)).padStart(2, '0');
    const s = String(Math.floor((timeLeft % 60000) / 1000)).padStart(2, '0');

    return (
        <div className="flex items-center gap-2 rounded-2xl bg-red-50 px-4 py-2 text-red-600">
            <Clock size={17} />
            <span className="font-mono text-lg font-black">
                {h}:{m}:{s}
            </span>
        </div>
    );
}

// ─── Tab config ───────────────────────────────────────────────────────────────
const tabConfig = [
    { key: 'domestic', label: 'Trong nước' },
    { key: 'international', label: 'Ngoài nước' },
];

const panelConfig = {
    domestic: {
        accentColor: 'text-blue-600',
        activeBg: 'bg-blue-50 text-blue-700 border-blue-300',
        dotColor: 'bg-blue-400',
        icon: <MapPin size={13} />,
        typeLabel: 'Trong nước',
        title: 'Du lịch Việt Nam',
        description:
            'Những điểm đến quen thuộc, dễ đi, phù hợp cho gia đình, nhóm bạn và nghỉ dưỡng ngắn ngày.',
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80',
        imageAlt: 'Du lịch Việt Nam',
        heroTitle: 'Tìm điểm đến phù hợp với sở thích của bạn',
        heroSub: 'Website ghi nhận hành vi xem để đề xuất hành trình cá nhân hoá hơn.',
        heroLink: '/destinations?type=domestic',
        hoverName: 'group-hover:text-blue-600',
        hoverArrow: 'group-hover:text-blue-400',
    },
    international: {
        accentColor: 'text-purple-600',
        activeBg: 'bg-purple-50 text-purple-700 border-purple-300',
        dotColor: 'bg-purple-400',
        icon: <Globe size={13} />,
        typeLabel: 'Ngoài nước',
        title: 'Du lịch quốc tế',
        description:
            'Khám phá các quốc gia nổi bật với lịch trình trọn gói, phù hợp cho khách mới đi nước ngoài.',
        image: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=800&q=80',
        imageAlt: 'Du lịch quốc tế',
        heroTitle: 'Khám phá thế giới cùng Lối Riêng Travel',
        heroSub: 'Lịch trình trọn gói, thủ tục visa hỗ trợ tận nơi, phù hợp cho mọi đối tượng.',
        heroLink: '/destinations?type=international',
        hoverName: 'group-hover:text-purple-600',
        hoverArrow: 'group-hover:text-purple-400',
    },
};

// ─── PlaceItem ────────────────────────────────────────────────────────────────
function PlaceItem({ item, hoverName, hoverArrow }) {
    return (
        <Link
            to={`/destinations/${item.slug}`}
            className="group flex items-center justify-between border-b border-slate-100 py-3 pr-1 transition-all duration-150 hover:pl-1"
        >
            <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-base">
                    {item.emoji}
                </div>
                <div>
                    <p className={`text-sm font-semibold text-slate-800 transition-colors ${hoverName}`}>
                        {item.name}
                    </p>
                    <p className="text-xs text-slate-400">{item.count} tour</p>
                </div>
            </div>
            <ChevronRight
                size={15}
                className={`text-slate-300 transition-all duration-150 group-hover:translate-x-1 ${hoverArrow}`}
            />
        </Link>
    );
}

// ─── TravelDestinationsSection ────────────────────────────────────────────────
function TravelDestinationsSection({ homeMode }) {
    const [activeTab, setActiveTab] = useState('domestic');
    const config = panelConfig[activeTab];
    const places = travelPlaces[activeTab];

    return (
        <section className="bg-white py-16 md:py-20">
            <div className="mx-auto max-w-7xl px-4 md:px-8">

                {/* Header */}
                <div className="mb-8">
                    <p className="text-xs font-black uppercase tracking-[3px] text-slate-400">
                        Các điểm du lịch của chúng tôi
                    </p>
                    <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-900 md:text-4xl">
                        Khám phá địa điểm trong nước và ngoài nước
                    </h2>
                    <p className="mt-2 text-sm leading-6 text-slate-500">
                        {homeMode === 'popular'
                            ? 'Chọn điểm đến bạn quan tâm để tìm tour nhanh hơn.'
                            : 'Mỗi điểm đến bạn xem cũng là tín hiệu giúp hệ thống gợi ý tour phù hợp với sở thích hơn.'}
                    </p>
                </div>

                {/* Tab Bar */}
                <div className="mb-6 flex gap-2">
                    {tabConfig.map((tab) => {
                        const isActive = activeTab === tab.key;
                        const cfg = panelConfig[tab.key];
                        return (
                            <button
                                key={tab.key}
                                onClick={() => setActiveTab(tab.key)}
                                className={`flex items-center gap-2 rounded-full border px-5 py-2 text-sm font-semibold transition-all duration-150 ${
                                    isActive
                                        ? cfg.activeBg
                                        : 'border-slate-200 text-slate-500 hover:border-slate-300 hover:text-slate-700'
                                }`}
                            >
                                <span
                                    className={`inline-block h-2 w-2 rounded-full ${isActive ? cfg.dotColor : 'bg-slate-300'}`}
                                />
                                {tab.label}
                            </button>
                        );
                    })}
                </div>

                {/* Panel */}
                <div className="grid items-start gap-5 md:grid-cols-[1fr_1.1fr]">

                    {/* Left — Place List */}
                    <div>
                        <div className={`mb-3 flex items-center gap-1.5 text-xs font-black uppercase tracking-[2.5px] ${config.accentColor}`}>
                            {config.icon}
                            {config.typeLabel}
                        </div>
                        <h3 className="text-xl font-black tracking-tight text-slate-900">
                            {config.title}
                        </h3>
                        <p className="mb-4 mt-1 text-sm leading-6 text-slate-500">
                            {config.description}
                        </p>

                        <div className="border-t border-slate-100">
                            {places.map((item) => (
                                <PlaceItem
                                    key={item.slug}
                                    item={item}
                                    hoverName={config.hoverName}
                                    hoverArrow={config.hoverArrow}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Right — Hero Image */}
                    <div className="relative min-h-[380px] overflow-hidden rounded-[2rem] bg-slate-100 shadow-sm">
                        <img
                            src={config.image}
                            alt={config.imageAlt}
                            loading="lazy"
                            className="h-full min-h-[380px] w-full object-cover transition-all duration-500"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />

                        <div className="absolute bottom-0 left-0 right-0 p-6 text-white md:p-8">
                            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-xs font-bold backdrop-blur">
                                <Sparkles size={13} />
                                Gợi ý thông minh
                            </div>

                            <h3 className="max-w-sm text-2xl font-black leading-tight tracking-tight md:text-3xl">
                                {config.heroTitle}
                            </h3>

                            <p className="mt-3 max-w-sm text-sm leading-6 text-white/70">
                                {config.heroSub}
                            </p>

                            <Link
                                to={config.heroLink}
                                className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-black text-slate-900 transition hover:bg-blue-50 hover:text-blue-600"
                            >
                                Xem tất cả địa điểm
                                <ArrowRight size={15} />
                            </Link>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}

// ─── RecommendationReason ─────────────────────────────────────────────────────
function RecommendationReason({ icon: Icon, title, description }) {
    return (
        <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                    <Icon size={22} />
                </div>
                <div>
                    <h3 className="font-black text-slate-900">{title}</h3>
                    <p className="mt-1 text-sm leading-6 text-slate-500">{description}</p>
                </div>
            </div>
        </div>
    );
}

function BehaviorInsightCard({ icon: Icon, label, value }) {
    return (
        <div className="rounded-3xl bg-slate-50 p-5">
            <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-blue-600 shadow-sm">
                    <Icon size={21} />
                </div>
                <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">{label}</p>
                    <p className="mt-1 text-lg font-black text-slate-900">{value}</p>
                </div>
            </div>
        </div>
    );
}

// ─── HomePage ─────────────────────────────────────────────────────────────────
export default function HomePage() {
    const user = null;

    const [anonymousId, setAnonymousId] = useState('');
    const [recentBehaviorCount, setRecentBehaviorCount] = useState(0);

    useEffect(() => {
        const id = getAnonymousId();
        setAnonymousId(id);
        const savedCount = Number(localStorage.getItem('recentBehaviorCount') || 0);
        setRecentBehaviorCount(savedCount);
    }, []);

    const isLoggedIn = Boolean(user);
    const hasAnonymousBehavior = !isLoggedIn && recentBehaviorCount > 0;
    const isNewVisitor = !isLoggedIn && recentBehaviorCount === 0;

    const homeMode = useMemo(() => {
        if (isLoggedIn) return 'personalized';
        if (hasAnonymousBehavior) return 'session';
        return 'popular';
    }, [isLoggedIn, hasAnonymousBehavior]);

    const recommendedTours = useMemo(() => {
        if (homeMode === 'personalized') return bestTours.slice(0, 6);
        if (homeMode === 'session') return bestTours.slice(1, 7);
        return bestTours.slice(0, 6);
    }, [homeMode]);

    const continueTours = useMemo(() => {
        if (homeMode === 'popular') return hotDeals.slice(0, 6);
        return bestTours.slice(1, 5);
    }, [homeMode]);

    const similarUserTours = hotDeals.slice(0, 6);
    const recommendedDestinations = destinations.slice(0, 4);

    const continueTitle = {
        personalized: 'Dựa trên tour bạn đã xem gần đây',
        session: 'Có thể bạn sẽ thích',
        popular: 'Ưu đãi nổi bật cho người mới',
    }[homeMode];

    const continueDescription = {
        personalized: 'Những hành trình tương tự với các tour bạn đã từng xem hoặc tương tác.',
        session: 'Các hành trình liên quan đến những lựa chọn bạn vừa quan tâm trong phiên truy cập này.',
        popular: 'Các tour có mức giá tốt, lịch trình dễ chọn và phù hợp với nhiều nhóm khách.',
    }[homeMode];

    return (
        <div className="min-h-screen bg-white">
            <HeroSection
                title={
                    isNewVisitor
                        ? 'Khám phá hành trình phù hợp với bạn'
                        : 'Tiếp tục khám phá hành trình bạn quan tâm'
                }
                subtitle={
                    isNewVisitor
                        ? 'Xem tour, điểm đến hoặc khách sạn bạn thích. Hệ thống sẽ ghi nhận hành vi để gợi ý phù hợp hơn.'
                        : 'Hệ thống đang dùng hành vi xem, tìm kiếm và tương tác để đề xuất tour, điểm đến, khách sạn phù hợp hơn.'
                }
                background="https://images.unsplash.com/photo-1501785888041-af3ef285b470"
                badge={
                    isLoggedIn
                        ? 'Gợi ý cá nhân hóa bằng ML.NET'
                        : 'Có thể dùng ngay, không cần đăng nhập'
                }
                showSearchBar={true}
                stats={[
                    { value: `24+`, label: 'Quốc gia' },
                    { value: '500+', label: 'Tour gợi ý' },
                    { value: '5.0', label: 'Đánh giá TB' },
                    { value: '10K+', label: 'Hành vi phân tích' },
                ]}
            />

            <section className="bg-white py-16 md:py-20">
                <div className="mx-auto max-w-7xl px-4 md:px-8">
                    <SectionTitle
                        eyebrow={homeMode === 'popular' ? 'Ưu đãi' : 'Tiếp tục hành trình'}
                        title={continueTitle}
                        description={continueDescription}
                        action={
                            <Link
                                to="/tours"
                                className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-5 py-2.5 text-sm font-bold text-slate-600 transition hover:border-blue-500 hover:text-blue-600"
                            >
                                Xem thêm
                                <ChevronRight size={17} />
                            </Link>
                        }
                    />
                    <FeaturedCarousel
                        items={continueTours}
                        renderItem={(tour) => <TourCard {...tour} />}
                        itemsPerPage={4}
                        gap={20}
                        autoPlayMs={5000}
                    />
                </div>
            </section>

            <section className="bg-slate-50 py-16 md:py-20">
                <div className="mx-auto max-w-7xl px-4 md:px-8">
                    <SectionTitle
                        eyebrow={homeMode === 'popular' ? 'Điểm đến nổi bật' : 'Điểm đến đề xuất'}
                        title={
                            homeMode === 'popular'
                                ? 'Bạn muốn đi đâu?'
                                : 'Điểm đến phù hợp với sở thích của bạn'
                        }
                        description={
                            homeMode === 'popular'
                                ? 'Khám phá các điểm đến được nhiều du khách yêu thích nhất.'
                                : 'Các điểm đến được đề xuất dựa trên nhóm hành vi như xem tour biển, nghỉ dưỡng, gia đình hoặc khám phá.'
                        }
                        action={
                            <Link
                                to="/destinations"
                                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-slate-600 transition hover:border-blue-500 hover:text-blue-600"
                            >
                                Xem tất cả
                                <ChevronRight size={17} />
                            </Link>
                        }
                    />
                    <FeaturedCarousel
                        items={recommendedDestinations}
                        itemsPerPage={4}
                        gap={20}
                        autoPlayMs={4500}
                        renderItem={(dest) => (
                            <DestinationsCard
                                id={dest.id || dest.slug}
                                image={dest.image || dest.img}
                                name={dest.name}
                                country={dest.country}
                                description={dest.description || dest.desc || 'Khám phá điểm đến nổi bật với nhiều tour hấp dẫn.'}
                                toursCount={dest.toursCount || dest.tours || 0}
                                rating={dest.rating || '0.0'}
                            />
                        )}
                    />
                </div>
            </section>

            <section className="bg-white py-16 md:py-20">
                <div className="mx-auto max-w-7xl px-4 md:px-8">
                    <div className="overflow-hidden rounded-[2rem] bg-gradient-to-r from-red-50 via-white to-blue-50 p-5 md:p-8">
                        <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                            <div>
                                <div className="flex items-center gap-2">
                                    <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-red-100 text-red-600">
                                        <Flame size={22} />
                                    </span>
                                    <p className="text-xs font-black uppercase tracking-[3px] text-red-500">
                                        {homeMode === 'popular' ? 'Flash Sale' : 'Ưu đãi theo hành vi'}
                                    </p>
                                </div>
                                <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900 md:text-4xl">
                                    {homeMode === 'popular'
                                        ? 'Ưu đãi đặc biệt tuần này'
                                        : 'Tour giá tốt có thể bạn quan tâm'}
                                </h2>
                                <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">
                                    {homeMode === 'popular'
                                        ? 'Giá tốt cho các tour khởi hành sớm. Số lượng chỗ ưu đãi có giới hạn.'
                                        : 'Các ưu đãi được ưu tiên dựa trên loại tour, điểm đến và mức giá người dùng thường xem.'}
                                </p>
                            </div>
                            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                                <span className="text-sm font-medium text-slate-500">Kết thúc sau</span>
                                <CountdownDisplay />
                            </div>
                        </div>
                        <FeaturedCarousel
                            items={hotDeals}
                            itemsPerPage={4}
                            autoPlayMs={5000}
                            gap={20}
                            renderItem={(tour) => (
                                <TourCard
                                    key={tour.id}
                                    {...tour}
                                    category={homeMode === 'popular' ? 'Hot Deal 🔥' : 'Gợi ý ưu đãi 🔥'}
                                />
                            )}
                            className="mt-10 mb-10"
                        />
                    </div>
                </div>
            </section>

            {homeMode !== 'popular' && (
                <section className="bg-slate-50 py-16 md:py-20">
                    <div className="mx-auto max-w-7xl px-4 md:px-8">
                        <SectionTitle
                            eyebrow="Người dùng tương tự"
                            title="Người có sở thích giống bạn cũng xem"
                            description="Nhóm gợi ý này phù hợp với hướng collaborative filtering trong ML.NET."
                            action={
                                <Link
                                    to="/tours"
                                    className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-blue-700"
                                >
                                    Xem thêm tour
                                    <ChevronRight size={17} />
                                </Link>
                            }
                        />
                        <FeaturedCarousel
                            items={similarUserTours}
                            renderItem={(tour) => <TourCard {...tour} />}
                            itemsPerPage={4}
                            gap={20}
                            autoPlayMs={4500}
                        />
                    </div>
                </section>
            )}

            {/* ─── Travel Destinations — Tab Layout ─────────────────────────── */}
            <TravelDestinationsSection homeMode={homeMode} />

            <section className="bg-white py-16 md:py-20">
                <div className="mx-auto max-w-7xl px-4 md:px-8">
                    <SectionTitle
                        eyebrow="Cẩm nang du lịch"
                        title="Kinh nghiệm cho chuyến đi trọn vẹn"
                        description={
                            homeMode === 'popular'
                                ? 'Gợi ý lịch trình, mẹo chuẩn bị hành lý và kinh nghiệm du lịch thực tế.'
                                : 'Nội dung hướng dẫn có thể được đề xuất theo hành vi đọc bài viết và điểm đến người dùng quan tâm.'
                        }
                        action={
                            <Link
                                to="/blog"
                                className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-5 py-2.5 text-sm font-bold text-slate-600 transition hover:border-blue-500 hover:text-blue-600"
                            >
                                Xem tất cả
                                <ChevronRight size={17} />
                            </Link>
                        }
                    />
                    <div className="grid gap-6 md:grid-cols-4">
                        {blogPosts.slice(0, 4).map((post) => (
                            <BlogCard key={post.id} post={post} />
                        ))}
                    </div>
                </div>
            </section>

            {/* <section className="border-y border-slate-100 bg-white py-14">
                <div className="mx-auto max-w-7xl px-4 md:px-8">
                    <div className="mb-8 flex flex-col items-center text-center">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                            <ShieldCheck size={24} />
                        </div>
                        <p className="mt-4 text-xs font-black uppercase tracking-[3px] text-slate-400">
                            Đối tác & chứng nhận uy tín
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-4">
                        {partners.map((partner, index) => (
                            <div
                                key={index}
                                className="rounded-2xl border border-slate-100 bg-slate-50 px-6 py-3 text-sm font-bold text-slate-500 transition hover:border-slate-300 hover:bg-white hover:text-slate-800"
                            >
                                {partner}
                            </div>
                        ))}
                    </div>
                </div>
            </section> */}
        </div>
    );
}