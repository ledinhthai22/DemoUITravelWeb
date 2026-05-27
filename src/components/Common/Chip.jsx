import { X } from 'lucide-react';

export default function Chip({ label, IconComponent, onRemove }) {
    return (
        <span className="inline-flex items-center gap-1.5 pl-2.5 pr-1.5 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-lg border border-blue-100">
            {IconComponent && <IconComponent size={11} />}
            {label}
            <button 
                onClick={onRemove} 
                className="ml-0.5 hover:bg-blue-100 rounded p-0.5 transition-colors"
            >
                <X size={10} />
            </button>
        </span>
    );
}