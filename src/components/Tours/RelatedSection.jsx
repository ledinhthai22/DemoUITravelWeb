export default function RelatedSection({ title, description, action, children }) {
    return (
        <section className="py-10">
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <span className="text-xs font-bold uppercase tracking-[3px] text-blue-600">
                        Gợi ý thêm
                    </span>

                    <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
                        {title}
                    </h2>

                    {description && (
                        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
                            {description}
                        </p>
                    )}
                </div>

                {action && (
                    <div className="shrink-0">
                        {action}
                    </div>
                )}
            </div>

            <div className="relative">
                {children}
            </div>
        </section>
    );
}