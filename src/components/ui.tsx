import type { PropsWithChildren, ReactNode } from 'react';
import { AlertCircle, LoaderCircle, Search, X } from 'lucide-react';

export function PageHeader({ eyebrow, title, description, action }: { eyebrow: string; title: string; description: string; action?: ReactNode }) {
  return <div className="page-header"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{description}</p></div>{action}</div>;
}
export function Card({ children, className = '' }: PropsWithChildren<{ className?: string }>) { return <section className={`card ${className}`}>{children}</section>; }
export function ErrorState({ error, compact = false }: { error: unknown; compact?: boolean }) {
  return <div className={`error-state ${compact ? 'compact' : ''}`}><AlertCircle size={20}/><span>{error instanceof Error ? error.message : 'Wystąpił nieznany błąd.'}</span></div>;
}
export function Loading() { return <div className="loading"><LoaderCircle className="spin" size={24}/><span>Ładowanie danych z API…</span></div>; }
export function Empty({ title = 'Brak danych', description = 'Nie znaleziono żadnych rekordów.' }: { title?: string; description?: string }) { return <div className="empty"><div className="empty-icon"><Search size={22}/></div><b>{title}</b><p>{description}</p></div>; }
export function Modal({ title, children, onClose, footer }: PropsWithChildren<{ title: string; onClose: () => void; footer?: ReactNode }>) { return <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}><div className="modal" role="dialog" aria-modal="true" aria-label={title}><div className="modal-header"><h2>{title}</h2><button className="icon-button" onClick={onClose} aria-label="Zamknij"><X size={20}/></button></div><div className="modal-body">{children}</div>{footer && <div className="modal-footer">{footer}</div>}</div></div>; }
export function Input({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) { return <label className="field"><span>{label}</span><input {...props}/></label>; }
export function Select({ label, options, ...props }: { label: string; options: { value: string; label: string }[] } & React.SelectHTMLAttributes<HTMLSelectElement>) { return <label className="field"><span>{label}</span><select {...props}>{options.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}</select></label>; }
export function SearchBox({ value, onChange, placeholder = 'Szukaj...' }: { value: string; onChange: (value: string) => void; placeholder?: string }) { return <label className="search-box"><Search size={17}/><input aria-label="Szukaj" placeholder={placeholder} value={value} onChange={e => onChange(e.target.value)}/></label>; }
