export default function MiniTourGroup({ title, description, icon: Icon, items }) {
    if (!items.length) return null;

    return (
        <section className="rounded-[2rem] border border-slate-100 bg-white p-5 shadow-sm md:p-7">
            <div className="mb-6 flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                    <Icon size={24} />
                </div>

                <div>
                    <h3 className="text-2xl font-black text-slate-900">
                        {title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-500">
                        {description}
                    </p>
                </div>
            </div>

            <FeaturedCarousel
                items={items}
                renderItem={(tour) => <TourCard {...tour} />}
                itemsPerPage={2}
                gap={22}
                autoPlayMs={4500}
            />
        </section>
    );
}