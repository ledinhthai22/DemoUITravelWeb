import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    Search,
    X,
    Clock,
    CalendarDays,
    User,
    ArrowRight,
    BookOpen,
    TrendingUp,
    Tag,
    Eye,
} from 'lucide-react';

import Pagination from '~/components/Common/Pagination';
import EmptyState from '~/components/Common/EmptyState';
import Loading from '~/components/Common/Loading';

const PAGE_SIZE = 6;

const CATEGORIES = [
    'Tất cả',
    'Cẩm nang du lịch',
    'Kinh nghiệm',
    'Ẩm thực',
    'Khách sạn',
    'Điểm đến',
    'Ưu đãi',
];

const blogPostsMock = [
    {
        id: 1,
        title: 'Kinh nghiệm du lịch Đà Lạt 3 ngày 2 đêm cho người đi lần đầu',
        excerpt:
            'Gợi ý lịch trình, điểm check-in, món ngon và những lưu ý quan trọng khi đi Đà Lạt tự túc hoặc theo tour.',
        category: 'Cẩm nang du lịch',
        author: 'Lối Riêng Travel',
        date: '12/02/2026',
        readTime: 6,
        views: 2400,
        featured: true,
        image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
    },
    {
        id: 2,
        title: 'Nên đặt khách sạn trung tâm hay resort khi đi Phú Quốc?',
        excerpt:
            'Phân tích ưu nhược điểm của từng loại lưu trú để bạn chọn nơi nghỉ phù hợp với ngân sách và mục đích chuyến đi.',
        category: 'Khách sạn',
        author: 'Travel Expert',
        date: '08/02/2026',
        readTime: 5,
        views: 1800,
        featured: true,
        image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=80',
    },
    {
        id: 3,
        title: 'Checklist chuẩn bị hành lý cho chuyến du lịch nước ngoài',
        excerpt:
            'Danh sách giấy tờ, vật dụng, thuốc men, thiết bị và những thứ dễ quên trước mỗi chuyến đi quốc tế.',
        category: 'Kinh nghiệm',
        author: 'Admin',
        date: '02/02/2026',
        readTime: 7,
        views: 3100,
        featured: true,
        image: 'https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&w=1200&q=80',
    },
    {
        id: 4,
        title: 'Top món ngon nhất định phải thử khi đến Hội An',
        excerpt:
            'Cao lầu, mì Quảng, bánh mì Hội An và các món ăn đường phố làm nên sức hút ẩm thực phố cổ.',
        category: 'Ẩm thực',
        author: 'Food Guide',
        date: '25/01/2026',
        readTime: 4,
        views: 1650,
        featured: false,
        image: 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=1200&q=80',
    },
    {
        id: 5,
        title: 'Du lịch Nha Trang mùa nào đẹp nhất?',
        excerpt:
            'Gợi ý thời điểm lý tưởng để đi biển Nha Trang, tránh mùa mưa và tối ưu trải nghiệm nghỉ dưỡng.',
        category: 'Điểm đến',
        author: 'Lối Riêng Travel',
        date: '20/01/2026',
        readTime: 5,
        views: 1900,
        featured: false,
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    },
    {
        id: 6,
        title: 'Cách săn tour giá tốt nhưng vẫn đảm bảo chất lượng',
        excerpt:
            'Những tiêu chí cần kiểm tra trước khi đặt tour khuyến mãi để tránh phát sinh chi phí không mong muốn.',
        category: 'Ưu đãi',
        author: 'Travel Expert',
        date: '18/01/2026',
        readTime: 6,
        views: 2200,
        featured: false,
        image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=80',
    },
    {
        id: 7,
        title: 'Kinh nghiệm đi tour gia đình có trẻ nhỏ',
        excerpt:
            'Chọn lịch trình, khách sạn, phương tiện và chuẩn bị đồ dùng cần thiết để chuyến đi gia đình thoải mái hơn.',
        category: 'Kinh nghiệm',
        author: 'Admin',
        date: '10/01/2026',
        readTime: 5,
        views: 1320,
        featured: false,
        image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=80',
    },
    {
        id: 8,
        title: 'Gợi ý điểm đến nghỉ dưỡng cuối tuần gần TP.HCM',
        excerpt:
            'Các lựa chọn phù hợp cho kỳ nghỉ ngắn ngày như Vũng Tàu, Hồ Tràm, Mũi Né và Đà Lạt.',
        category: 'Điểm đến',
        author: 'Lối Riêng Travel',
        date: '05/01/2026',
        readTime: 4,
        views: 2780,
        featured: false,
        image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
    },
    {
        id: 9,
        title: 'Lưu ý khi đặt phòng khách sạn mùa cao điểm',
        excerpt:
            'Cách kiểm tra chính sách hoàn hủy, phụ thu, giờ nhận phòng và các tiện ích trước khi thanh toán.',
        category: 'Khách sạn',
        author: 'Hotel Team',
        date: '01/01/2026',
        readTime: 5,
        views: 980,
        featured: false,
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
    },
];

function ArticleMeta({ post, light = false }) {
    const textClass = light ? 'text-white/75' : 'text-slate-400';

    return (
        <div className={`flex flex-wrap items-center gap-3 text-xs ${textClass}`}>
            <span className="flex items-center gap-1">
                <User size={13} />
                {post.author}
            </span>

            <span className="flex items-center gap-1">
                <CalendarDays size={13} />
                {post.date}
            </span>

            <span className="flex items-center gap-1">
                <Clock size={13} />
                {post.readTime} phút đọc
            </span>
        </div>
    );
}

function MainFeaturedArticle({ post }) {
    return (
        <Link
            to={`/blog/${post.id}`}
            className="group relative block min-h-[520px] overflow-hidden bg-slate-900"
        >
            <img
                src={post.image}
                alt={post.title}
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />

            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <span className="mb-4 inline-flex bg-blue-600 px-3 py-1 text-xs font-black uppercase tracking-wide text-white">
                    Tin nổi bật
                </span>

                <h2 className="max-w-3xl text-3xl font-black leading-tight text-white md:text-5xl">
                    {post.title}
                </h2>

                <p className="mt-4 max-w-2xl text-sm leading-7 text-white/75 md:text-base">
                    {post.excerpt}
                </p>

                <div className="mt-5">
                    <ArticleMeta post={post} light />
                </div>
            </div>
        </Link>
    );
}

function SideFeaturedArticle({ post }) {
    return (
        <Link
            to={`/blog/${post.id}`}
            className="group grid grid-cols-[130px_1fr] gap-4 border-b border-slate-100 pb-5 last:border-b-0 last:pb-0"
        >
            <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                <img
                    src={post.image}
                    alt={post.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
            </div>

            <div>
                <span className="text-xs font-bold uppercase tracking-wide text-blue-600">
                    {post.category}
                </span>

                <h3 className="mt-1 line-clamp-2 text-base font-black leading-snug text-slate-900 transition group-hover:text-blue-600">
                    {post.title}
                </h3>

                <p className="mt-2 flex items-center gap-1 text-xs text-slate-400">
                    <Clock size={13} />
                    {post.readTime} phút đọc
                </p>
            </div>
        </Link>
    );
}

function ArticleListItem({ post }) {
    return (
        <Link
            to={`/blog/${post.id}`}
            className="group grid gap-5 border-b border-slate-100 py-6 first:pt-0 md:grid-cols-[230px_1fr]"
        >
            <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
            </div>

            <div className="flex flex-col justify-center">
                <div className="mb-2 flex flex-wrap items-center gap-3">
                    <span className="text-xs font-black uppercase tracking-wide text-blue-600">
                        {post.category}
                    </span>

                    <span className="flex items-center gap-1 text-xs text-slate-400">
                        <Eye size={13} />
                        {post.views.toLocaleString()} lượt đọc
                    </span>
                </div>

                <h3 className="text-xl font-black leading-snug text-slate-900 transition group-hover:text-blue-600 md:text-2xl">
                    {post.title}
                </h3>

                <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-500">
                    {post.excerpt}
                </p>

                <div className="mt-4 flex items-center justify-between gap-4">
                    <ArticleMeta post={post} />

                    <span className="hidden items-center gap-1 text-sm font-bold text-blue-600 md:inline-flex">
                        Đọc tiếp
                        <ArrowRight size={14} />
                    </span>
                </div>
            </div>
        </Link>
    );
}

function CategoryNav({ category, setCategory, setPage }) {
    return (
        <div className="mb-6 border-b border-slate-200">
            <div className="flex gap-6 overflow-x-auto">
                {CATEGORIES.map((item) => (
                    <button
                        key={item}
                        type="button"
                        onClick={() => {
                            setCategory(item);
                            setPage(1);
                        }}
                        className={`whitespace-nowrap border-b-2 pb-3 text-sm font-bold transition ${
                            category === item
                                ? 'border-blue-600 text-blue-600'
                                : 'border-transparent text-slate-500 hover:text-blue-600'
                        }`}
                    >
                        {item}
                    </button>
                ))}
            </div>
        </div>
    );
}
function Sidebar({ posts, search, setSearch, category, setCategory, resetFilters }) {
    const popularPosts = [...posts]
        .sort((a, b) => b.views - a.views)
        .slice(0, 5);

    return (
        <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
            <div className="border border-slate-100 bg-white p-5">
                <h3 className="mb-4 text-sm font-black uppercase tracking-wide text-slate-900">
                    Tìm kiếm
                </h3>

                <div className="relative">
                    <Search
                        size={15}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                        type="text"
                        placeholder="Tìm bài viết..."
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        className="w-full border border-slate-200 bg-white py-2.5 pl-9 pr-8 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500"
                    />

                    {search && (
                        <button
                            type="button"
                            onClick={() => setSearch('')}
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-600"
                        >
                            <X size={13} />
                        </button>
                    )}
                </div>
            </div>

            <div className="border border-slate-100 bg-white p-5">
                <h3 className="mb-5 flex items-center gap-2 text-sm font-black uppercase tracking-wide text-slate-900">
                    <TrendingUp size={16} className="text-blue-600" />
                    Đọc nhiều
                </h3>

                <div className="space-y-5">
                    {popularPosts.map((post, index) => (
                        <Link
                            key={post.id}
                            to={`/blog/${post.id}`}
                            className="group flex gap-4"
                        >
                            <span className="text-2xl font-black leading-none text-slate-200">
                                {String(index + 1).padStart(2, '0')}
                            </span>

                            <div>
                                <h4 className="line-clamp-2 text-sm font-bold leading-snug text-slate-800 group-hover:text-blue-600">
                                    {post.title}
                                </h4>
                                <p className="mt-1 flex items-center gap-1 text-xs text-slate-400">
                                    <Eye size={12} />
                                    {post.views.toLocaleString()} lượt đọc
                                </p>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>

            <div className="border border-slate-100 bg-white p-5">
                <h3 className="mb-4 flex items-center gap-2 text-sm font-black uppercase tracking-wide text-slate-900">
                    <Tag size={16} className="text-blue-600" />
                    Chuyên mục
                </h3>

                <div className="space-y-2">
                    {CATEGORIES.filter((item) => item !== 'Tất cả').map((item) => (
                        <button
                            key={item}
                            type="button"
                            onClick={() => {
                                setCategory(item);
                                window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                            className={`flex w-full items-center justify-between border-b border-slate-100 py-2 text-left text-sm transition last:border-b-0 ${category === item
                                    ? 'font-bold text-blue-600'
                                    : 'text-slate-500 hover:text-blue-600'
                                }`}
                        >
                            <span>{item}</span>
                            <span>
                                {posts.filter((post) => post.category === item).length}
                            </span>
                        </button>
                    ))}
                </div>
            </div>
        </aside>
    );
}
export default function BlogPage() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('Tất cả');
    const [page, setPage] = useState(1);
    useEffect(() => {
        const timer = setTimeout(() => {
            setPosts(blogPostsMock);
            setLoading(false);
        }, 600);

        return () => clearTimeout(timer);
    }, []);
    const featuredPosts = useMemo(() => {
        return posts.filter((post) => post.featured);
    }, [posts]);
    const mainFeaturedPost = featuredPosts[0];
    const sideFeaturedPosts = featuredPosts.slice(1, 3);
    const filtered = useMemo(() => {
        const keyword = search.trim().toLowerCase();

        return posts.filter((post) => {
            const matchSearch =
                !keyword ||
                post.title.toLowerCase().includes(keyword) ||
                post.excerpt.toLowerCase().includes(keyword) ||
                post.category.toLowerCase().includes(keyword);

            const matchCategory =
                category === 'Tất cả' || post.category === category;

            return matchSearch && matchCategory;
        });
    }, [posts, search, category]);
    const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
    const paginated = useMemo(() => {
        return filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    }, [filtered, page]);
    const resetFilters = () => {
        setSearch('');
        setCategory('Tất cả');
        setPage(1);
    };
    if (loading) {
        return (
         <Loading />
        );
    }
    return (
        <div className="min-h-screen bg-white pt-20">
            <section className="border-b border-slate-200 bg-white">
                <div className="mx-auto max-w-7xl px-4 py-10 text-center md:px-8 md:py-14">
                    <p className="text-xs font-black uppercase tracking-[4px] text-blue-600">
                        Lối Riêng Travel
                    </p>
                    <h1 className="mt-3 text-5xl font-black tracking-tight text-slate-950 md:text-7xl">
                        Travel Journal
                    </h1>
                    <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500 md:text-base">
                        Cẩm nang du lịch, kinh nghiệm thực tế, gợi ý điểm đến và các câu chuyện truyền cảm hứng cho hành trình tiếp theo.
                    </p>
                </div>
            </section>
            {mainFeaturedPost && (
                <section className="bg-white py-10">
                    <div className="mx-auto grid max-w-7xl gap-6 px-4 md:px-8 lg:grid-cols-[1.5fr_0.8fr]">
                        <MainFeaturedArticle post={mainFeaturedPost} />

                        <div className="border border-slate-100 bg-white p-5">
                            <div className="mb-5 flex items-center justify-between border-b border-slate-100 pb-4">
                                <h2 className="text-sm font-black uppercase tracking-wide text-slate-900">
                                    Tin mới đáng chú ý
                                </h2>
                                <BookOpen size={17} className="text-blue-600" />
                            </div>

                            <div className="space-y-5">
                                {sideFeaturedPosts.map((post) => (
                                    <SideFeaturedArticle key={post.id} post={post} />
                                ))}

                                {posts
                                    .filter((post) => !post.featured)
                                    .slice(0, 3)
                                    .map((post) => (
                                        <SideFeaturedArticle key={post.id} post={post} />
                                    ))}
                            </div>
                        </div>
                    </div>
                </section>
            )}
            <section className="bg-white py-8">
                <div className="mx-auto grid max-w-7xl gap-10 px-4 md:px-8 lg:grid-cols-[1fr_330px]">
                    <main>
                        <div className="mb-6 flex flex-col gap-4 border-b border-slate-200 pb-5 md:flex-row md:items-center md:justify-between">
                            <div>
                                <p className="text-xs font-black uppercase tracking-[3px] text-blue-600">
                                    Bài viết
                                </p>
                                <h2 className="mt-2 text-3xl font-black text-slate-950">
                                    {category === 'Tất cả' ? 'Mới nhất' : category}
                                </h2>
                            </div>

                            {(search || category !== 'Tất cả') && (
                                <button
                                    type="button"
                                    onClick={resetFilters}
                                    className="inline-flex w-fit items-center gap-2 border border-red-100 bg-red-50 px-4 py-2 text-sm font-bold text-red-500 transition hover:bg-red-100"
                                >
                                    <X size={14} />
                                    Xóa lọc
                                </button>
                            )}
                        </div>
                        <CategoryNav
                            category={category}
                            setCategory={setCategory}
                            setPage={setPage}
                        />
                        {filtered.length === 0 ? (
                            <EmptyState
                                title="Không tìm thấy bài viết"
                                keyword={search}
                                keywordLabel="từ khóa"
                                emptyMessage="Không có bài viết phù hợp với bộ lọc hiện tại."
                                suggestions={[
                                    'Thử từ khóa khác',
                                    'Xóa bớt bộ lọc',
                                    'Chọn chuyên mục khác',
                                ]}
                                buttonText="Xóa bộ lọc"
                                onReset={resetFilters}
                            />
                        ) : (
                            <>
                                <div className="divide-y divide-slate-100">
                                    {paginated.map((post) => (
                                        <ArticleListItem key={post.id} post={post} />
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

                    <Sidebar
                        posts={posts}
                        search={search}
                        setSearch={(value) => {
                            setSearch(value);
                            setPage(1);
                        }}
                        category={category}
                        setCategory={(value) => {
                            setCategory(value);
                            setPage(1);
                        }}
                        resetFilters={resetFilters}
                    />
                </div>
            </section>
        </div>
    );
}