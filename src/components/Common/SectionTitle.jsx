export default function SectionTitle({ eyebrow, title, description, action }) {
  return (
    <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        {eyebrow && (
          <p className="text-xs font-black uppercase tracking-[3px] text-blue-600">
            {eyebrow}
          </p>
        )}

        <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-900 md:text-4xl">
          {title}
        </h2>

        {description && (
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">
            {description}
          </p>
        )}
      </div>

      {action}
    </div>
  );
}