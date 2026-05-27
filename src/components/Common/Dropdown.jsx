import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, Check, Search, X } from 'lucide-react';

export default function Dropdown({
    label,
    IconComponent,
    value,
    options = [],
    onChange,
    multiSelect = false,
    selected = [],
    searchable = false,
    clearable = false,
    placeholder = 'Chọn',
    fullWidth = true,
}) {
    const [open, setOpen] = useState(false);
    const [keyword, setKeyword] = useState('');
    const ref = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (ref.current && !ref.current.contains(event.target)) {
                setOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const normalizedOptions = useMemo(() => {
        return options.map((option) => {
            if (typeof option === 'string') {
                return {
                    value: option,
                    label: option,
                };
            }

            return {
                value: option.value,
                label: option.label,
            };
        });
    }, [options]);

    const selectedOption = normalizedOptions.find(
        (option) => option.value === value
    );

    const isActive = multiSelect
        ? selected.length > 0
        : Boolean(value) && value !== 'Tất cả' && value !== normalizedOptions[0]?.value;

    const displayLabel = multiSelect
        ? selected.length > 0
            ? `${placeholder || label} (${selected.length})`
            : placeholder || label
        : selectedOption?.label || placeholder || label;

    const filteredOptions = useMemo(() => {
        const text = keyword.trim().toLowerCase();

        if (!text) return normalizedOptions;

        return normalizedOptions.filter((option) =>
            option.label.toLowerCase().includes(text)
        );
    }, [keyword, normalizedOptions]);

    const handleClear = (event) => {
        event.stopPropagation();

        if (multiSelect) {
            onChange?.('__clear__');
            return;
        }

        onChange?.(normalizedOptions[0]?.value || '');
    };

    return (
        <div ref={ref} className={`relative ${fullWidth ? 'w-full' : 'w-fit'}`}>
            <button
                type="button"
                onClick={() => setOpen((prev) => !prev)}
                className={`
                    flex w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-all
                    ${
                        isActive
                            ? 'border-blue-600 bg-blue-50 text-blue-700 ring-1 ring-blue-100'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-slate-50'
                    }
                `}
            >
                <span className="flex min-w-0 items-center gap-2">
                    {IconComponent && (
                        <IconComponent
                            size={15}
                            className={isActive ? 'text-blue-600' : 'text-slate-400'}
                        />
                    )}

                    <span className="truncate">
                        {displayLabel}
                    </span>
                </span>

                <span className="flex shrink-0 items-center gap-1">
                    {clearable && isActive && (
                        <span
                            role="button"
                            tabIndex={0}
                            onClick={handleClear}
                            className="rounded-full p-0.5 text-slate-400 transition hover:bg-red-50 hover:text-red-500"
                        >
                            <X size={13} />
                        </span>
                    )}

                    <ChevronDown
                        size={14}
                        className={`text-slate-400 transition-transform ${
                            open ? 'rotate-180' : ''
                        }`}
                    />
                </span>
            </button>

            {open && (
                <div className="absolute left-0 top-full z-50 mt-2 w-full min-w-[220px] overflow-hidden rounded-2xl border border-slate-200 bg-white py-1.5 shadow-xl">
                    <div className="border-b border-slate-100 px-3.5 py-2">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                            {label}
                        </p>
                    </div>

                    {searchable && (
                        <div className="border-b border-slate-100 px-2 py-2">
                            <div className="relative">
                                <Search
                                    size={14}
                                    className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400"
                                />

                                <input
                                    value={keyword}
                                    onChange={(event) => setKeyword(event.target.value)}
                                    placeholder="Tìm..."
                                    className="w-full rounded-xl border border-slate-200 py-2 pl-8 pr-3 text-sm outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                                />
                            </div>
                        </div>
                    )}

                    <div className="max-h-60 overflow-y-auto px-2 py-1">
                        {filteredOptions.length === 0 ? (
                            <p className="px-2 py-3 text-sm text-slate-400">
                                Không có dữ liệu
                            </p>
                        ) : multiSelect ? (
                            filteredOptions.map((option) => {
                                const isChecked = selected.includes(option.value);

                                return (
                                    <button
                                        key={option.value}
                                        type="button"
                                        onClick={() => onChange?.(option.value)}
                                        className={`
                                            flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-sm transition
                                            ${
                                                isChecked
                                                    ? 'bg-blue-50 font-semibold text-blue-700'
                                                    : 'text-slate-600 hover:bg-slate-50'
                                            }
                                        `}
                                    >
                                        <span
                                            className={`
                                                flex h-4 w-4 items-center justify-center rounded-md border
                                                ${
                                                    isChecked
                                                        ? 'border-blue-600 bg-blue-600'
                                                        : 'border-slate-300 bg-white'
                                                }
                                            `}
                                        >
                                            {isChecked && (
                                                <Check size={10} className="text-white" />
                                            )}
                                        </span>

                                        <span className="truncate">
                                            {option.label}
                                        </span>
                                    </button>
                                );
                            })
                        ) : (
                            filteredOptions.map((option) => {
                                const isSelected = value === option.value;

                                return (
                                    <button
                                        key={option.value}
                                        type="button"
                                        onClick={() => {
                                            onChange?.(option.value);
                                            setOpen(false);
                                        }}
                                        className={`
                                            flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-left text-sm transition
                                            ${
                                                isSelected
                                                    ? 'bg-blue-50 font-semibold text-blue-700'
                                                    : 'text-slate-600 hover:bg-slate-50'
                                            }
                                        `}
                                    >
                                        {isSelected ? (
                                            <Check size={13} className="text-blue-600" />
                                        ) : (
                                            <span className="w-[13px]" />
                                        )}

                                        <span className="truncate">
                                            {option.label}
                                        </span>
                                    </button>
                                );
                            })
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}