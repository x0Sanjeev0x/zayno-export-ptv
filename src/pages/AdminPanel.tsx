import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
    LayoutDashboard, Users, Package, ShieldCheck, ScrollText,
    Settings, X, Menu, ArrowLeft, CheckCircle2,
    AlertCircle, Search, PlusCircle, Clock, RefreshCw,
    Lock, Check, Trash2, Edit2, ChevronRight
} from 'lucide-react';

// ─── Theme constants ──────────────────────────────────────────────────────────
const S = {
    shell: 'bg-[#0F172A] min-h-screen flex',
    sidebar: 'bg-[#080E1A] border-r border-slate-800 flex flex-col p-5',
    card: 'bg-[#1E293B] border border-slate-700/50 rounded-xl',
    input: 'bg-[#0F172A] border border-slate-700 text-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-cyan-500 w-full placeholder-slate-500',
    select: 'bg-[#0F172A] border border-slate-700 text-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-cyan-500',
    btnPrimary: 'bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs uppercase tracking-widest px-4 py-2.5 rounded-lg transition-all',
    btnSecondary: 'border border-slate-600 hover:border-slate-500 text-slate-300 font-bold text-xs uppercase tracking-widest px-4 py-2.5 rounded-lg transition-all',
    btnDanger: 'bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-400 font-bold text-xs uppercase tracking-widest px-4 py-2.5 rounded-lg transition-all',
    label: 'block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1.5',
    th: 'text-left px-4 py-3 text-[9px] font-bold uppercase tracking-widest text-slate-500',
    td: 'px-4 py-3.5 text-sm',
};

// ─── Helpers (stable, no closures) ───────────────────────────────────────────
const vBadge = (s: string) => {
    const m: Record<string, string> = { VERIFIED: 'text-emerald-400 bg-emerald-400/10', UNDER_REVIEW: 'text-amber-400 bg-amber-400/10', REJECTED: 'text-red-400 bg-red-400/10', PENDING: 'text-slate-400 bg-slate-400/10' };
    return `px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-widest ${m[s] ?? 'text-slate-400 bg-slate-400/10'}`;
};
const oBadge = (s: string) => {
    const m: Record<string, string> = { PAID: 'text-emerald-400 bg-emerald-400/10', SHIPPED: 'text-blue-400 bg-blue-400/10', VERIFYING: 'text-amber-400 bg-amber-400/10', CANCELLED: 'text-red-400 bg-red-400/10', PENDING: 'text-slate-400 bg-slate-400/10' };
    return `px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-widest ${m[s] ?? 'text-slate-400 bg-slate-400/10'}`;
};
const actionIcon = (action: string) => {
    if (action.includes('VERIFIED')) return '✅';
    if (action.includes('REJECTED')) return '❌';
    if (action.includes('ORDER_STATUS')) return '🔄';
    if (action.includes('ORDER_CREATED')) return '📦';
    if (action.includes('PROFILE')) return '👤';
    if (action.includes('COMPANY')) return '🏢';
    if (action.includes('LOGIN')) return '🔑';
    return '📝';
};
const fmtDate = (d: string) => new Date(d).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
const fmtMeta = (m: any) => m ? Object.entries(m).filter(([, v]) => v !== null).map(([k, v]) => `${k}: ${v}`).join(' · ') : '';

const ORDER_STATUSES = ['PENDING', 'VERIFYING', 'PAID', 'SHIPPED', 'CANCELLED'];

// ─── Types ────────────────────────────────────────────────────────────────────
interface AdminPanelPageProps { onBack: () => void; onLogout: () => void; }

// ─── TAB COMPONENTS — defined OUTSIDE AdminPanelPage to prevent remounting ───

// OverviewTab
interface OverviewTabProps { stats: Record<string, number>; users: any[]; loading: boolean; onRefresh: () => void; onUserClick: (u: any) => void; }
const OverviewTab = React.memo(({ stats, users, loading, onRefresh, onUserClick }: OverviewTabProps) => (
    <div className="space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            {[
                { label: 'Total Users', val: stats.totalUsers, color: 'border-t-cyan-500' },
                { label: 'Total Orders', val: stats.totalOrders, color: 'border-t-blue-500' },
                { label: 'Pending Orders', val: stats.pendingOrders, color: 'border-t-amber-500' },
                { label: 'Under Verification', val: stats.verifyingOrders, color: 'border-t-purple-500' },
                { label: 'Verified Companies', val: stats.verifiedCompanies, color: 'border-t-emerald-500' },
                { label: 'Under Review', val: stats.underReviewUsers, color: 'border-t-orange-500' },
            ].map((c, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                    className={`${S.card} p-5 border-t-2 ${c.color}`}>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-2">{c.label}</p>
                    <p className="text-3xl font-black text-white">{loading ? '—' : (c.val ?? 0)}</p>
                </motion.div>
            ))}
        </div>
        <div className={`${S.card} p-5`}>
            <div className="flex justify-between items-center mb-4">
                <p className="text-[10px] text-cyan-400 font-bold uppercase tracking-widest">Recent Users</p>
                <button onClick={onRefresh} className="text-slate-500 hover:text-slate-300 transition-colors"><RefreshCw size={13} /></button>
            </div>
            {users.slice(0, 6).map(u => (
                <div key={u.id} className="flex items-center justify-between py-2.5 border-b border-slate-700/50 last:border-0 cursor-pointer hover:bg-white/[0.03] -mx-2 px-2 rounded transition-colors"
                    onClick={() => onUserClick(u)}>
                    <div><p className="text-sm font-semibold text-slate-200">{u.name}</p><p className="text-[10px] text-slate-500">{u.email}</p></div>
                    <span className={vBadge(u.verificationStatus)}>{u.verificationStatus}</span>
                </div>
            ))}
            {!loading && users.length === 0 && <p className="text-xs text-slate-600 text-center py-4">No users yet.</p>}
        </div>
    </div>
));

// UsersTab — owns its own search/filter state
interface UsersTabProps { users: any[]; loading: boolean; onUserClick: (u: any) => void; }
const UsersTab = React.memo(({ users, loading, onUserClick }: UsersTabProps) => {
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('ALL');

    const filtered = useMemo(() => users.filter(u => {
        const q = search.toLowerCase();
        const matchQ = !q || u.name?.toLowerCase().includes(q) || u.email?.toLowerCase().includes(q) || u.companyName?.toLowerCase().includes(q);
        const matchF = filter === 'ALL' || u.verificationStatus === filter || u.role === filter;
        return matchQ && matchF;
    }), [users, search, filter]);

    return (
        <div className="space-y-4">
            <div className="flex flex-wrap gap-3">
                <div className="relative flex-1 min-w-[200px]">
                    <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                    <input
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        placeholder="Search name, email, company…"
                        className={`${S.input} pl-8`}
                    />
                </div>
                <div className="flex gap-1.5 flex-wrap">
                    {['ALL', 'VERIFIED', 'UNDER_REVIEW', 'RETAIL', 'WHOLESALE'].map(f => (
                        <button key={f} onClick={() => setFilter(f)}
                            className={`px-3 py-2 text-[9px] font-bold uppercase tracking-widest rounded-lg transition-all ${filter === f ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40' : 'text-slate-500 border border-slate-700 hover:text-slate-300'}`}>
                            {f}
                        </button>
                    ))}
                </div>
            </div>
            <div className={`${S.card} overflow-hidden`}>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="border-b border-slate-700/50">
                            <tr>{['Name', 'Email', 'Role', 'Status', 'Company', 'Joined'].map(h => <th key={h} className={S.th}>{h}</th>)}</tr>
                        </thead>
                        <tbody>
                            {filtered.map(u => (
                                <tr key={u.id} onClick={() => onUserClick(u)} className="border-b border-slate-800/60 hover:bg-white/[0.03] cursor-pointer transition-colors">
                                    <td className={S.td}><span className="font-semibold text-slate-200">{u.name}</span></td>
                                    <td className={`${S.td} text-slate-400 text-xs`}>{u.email}</td>
                                    <td className={`${S.td} text-[9px] font-bold uppercase text-slate-500 tracking-widest`}>{u.role}</td>
                                    <td className={S.td}><span className={vBadge(u.verificationStatus)}>{u.verificationStatus}</span></td>
                                    <td className={`${S.td} text-slate-400 text-xs`}>{u.companyName ?? '—'}</td>
                                    <td className={`${S.td} text-slate-500 text-xs`}>{new Date(u.createdAt).toLocaleDateString()}</td>
                                </tr>
                            ))}
                            {filtered.length === 0 && !loading && (
                                <tr><td colSpan={6} className="text-center py-12 text-slate-600 text-sm">No users match your filter.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
});

// UserDetailTab
interface UserDetailTabProps {
    user: any; activity: any[]; activityLoading: boolean;
    onBack: () => void; onVerify: (id: string, s: string, n?: string) => void;
}
const UserDetailTab = React.memo(({ user: u, activity, activityLoading, onBack, onVerify }: UserDetailTabProps) => {
    const [rejectOpen, setRejectOpen] = useState(false);
    const [rejectNote, setRejectNote] = useState('');
    return (
        <div className="space-y-6">
            <button onClick={onBack} className="flex items-center gap-2 text-slate-400 hover:text-slate-200 text-xs font-bold uppercase tracking-widest transition-colors">
                <ArrowLeft size={13} /> Back to Users
            </button>
            <div className="grid lg:grid-cols-3 gap-5">
                <div className={`${S.card} p-5 space-y-4`}>
                    <p className="text-[10px] text-cyan-400 font-bold uppercase tracking-widest">Basic Info</p>
                    <div className="w-12 h-12 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400 font-black text-xl">{u.name?.[0]?.toUpperCase()}</div>
                    {[{ l: 'Name', v: u.name }, { l: 'Email', v: u.email }, { l: 'Role', v: u.role }, { l: 'Country', v: u.country ?? '—' }, { l: 'Phone', v: u.phone ?? '—' }, { l: 'Joined', v: new Date(u.createdAt).toLocaleDateString() }].map(f => (
                        <div key={f.l}><p className={S.label}>{f.l}</p><p className="text-sm text-slate-200 font-medium">{f.v}</p></div>
                    ))}
                    <div><p className={S.label}>Verification</p><span className={vBadge(u.verificationStatus)}>{u.verificationStatus}</span></div>
                    {u.verificationNote && <div><p className={S.label}>Admin Note</p><p className="text-xs text-red-400">{u.verificationNote}</p></div>}
                </div>
                <div className={`${S.card} p-5 space-y-4`}>
                    <p className="text-[10px] text-cyan-400 font-bold uppercase tracking-widest">Company Details</p>
                    {[{ l: 'Company', v: u.companyName ?? '—' }, { l: 'Business Type', v: u.businessType ?? '—' }, { l: 'Reg #', v: u.registrationNumber ?? '—' }, { l: 'Tax ID', v: u.taxId ?? '—' }, { l: 'Website', v: u.website ?? '—' }, { l: 'Address', v: [u.address, u.city, u.state].filter(Boolean).join(', ') || '—' }].map(f => (
                        <div key={f.l}><p className={S.label}>{f.l}</p><p className="text-sm text-slate-200 font-medium break-words">{f.v}</p></div>
                    ))}
                    <div className="pt-3 border-t border-slate-700/50 space-y-3">
                        <div className="flex gap-2 flex-wrap">
                            {u.verificationStatus !== 'VERIFIED' && <button onClick={() => onVerify(u.id, 'VERIFIED')} className={S.btnPrimary}>Approve</button>}
                            {u.verificationStatus !== 'REJECTED' && <button onClick={() => setRejectOpen(o => !o)} className={S.btnDanger}>Reject</button>}
                        </div>
                        {rejectOpen && (
                            <div className="space-y-2">
                                <input value={rejectNote} onChange={e => setRejectNote(e.target.value)} placeholder="Reason for rejection…" className={S.input} />
                                <div className="flex gap-2">
                                    <button disabled={!rejectNote.trim()} onClick={() => { onVerify(u.id, 'REJECTED', rejectNote); setRejectOpen(false); setRejectNote(''); }} className={`${S.btnDanger} disabled:opacity-40`}>Confirm</button>
                                    <button onClick={() => { setRejectOpen(false); setRejectNote(''); }} className={S.btnSecondary}>Cancel</button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
                <div className={`${S.card} p-5`}>
                    <p className="text-[10px] text-cyan-400 font-bold uppercase tracking-widest mb-4">Activity Timeline</p>
                    {activityLoading ? <p className="text-xs text-slate-500 text-center py-8">Loading…</p> : (
                        <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                            {activity.map(log => (
                                <div key={log.id} className="flex gap-3 items-start">
                                    <span className="text-base mt-0.5 flex-shrink-0">{actionIcon(log.action)}</span>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-xs font-semibold text-slate-300">{log.action.replace(/_/g, ' ')}</p>
                                        {log.metadata && <p className="text-[10px] text-slate-500 truncate">{fmtMeta(log.metadata)}</p>}
                                        <p className="text-[10px] text-slate-600 mt-0.5 flex items-center gap-1"><Clock size={9} />{fmtDate(log.createdAt)}</p>
                                    </div>
                                </div>
                            ))}
                            {activity.length === 0 && <p className="text-xs text-slate-600 text-center py-4">No activity recorded.</p>}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
});

// OrdersTab — owns its own form state
interface OrdersTabProps { orders: any[]; users: any[]; loading: boolean; onStatusChange: (id: string, s: string) => void; jh: HeadersInit; onOrderCreated: () => void; onToast: (t: 'ok' | 'err', m: string) => void; }
const DEFAULT_ORDER_FORM = { userId: '', orderType: 'RETAIL', productName: '', quantity: '1', unitPrice: '', shippingMode: '', exportNotes: '', paymentMethod: 'ADMIN_MANUAL', status: 'PENDING', notes: '' };

const OrdersTab = React.memo(({ orders, users, loading, onStatusChange, jh, onOrderCreated, onToast }: OrdersTabProps) => {
    const [showCreate, setShowCreate] = useState(false);
    const [form, setForm] = useState(DEFAULT_ORDER_FORM);
    const f = (k: string, v: string) => setForm(p => ({ ...p, [k]: v }));

    const retailOrders = orders.filter(o => o.orderType === 'RETAIL');
    const intlOrders = orders.filter(o => o.orderType === 'WHOLESALE');
    const total = parseFloat(form.unitPrice || '0') * parseInt(form.quantity || '1');

    const handleCreate = async () => {
        const notes = [form.shippingMode && `Shipping: ${form.shippingMode}`, form.exportNotes, form.notes].filter(Boolean).join('. ');
        const res = await fetch('/api/admin/order', { method: 'POST', headers: jh, body: JSON.stringify({ userId: form.userId, orderType: form.orderType, productName: form.productName, totalAmount: total, paymentMethod: form.paymentMethod, status: form.status, notes }) });
        const d = await res.json();
        if (res.ok) { onToast('ok', d.message); setShowCreate(false); setForm(DEFAULT_ORDER_FORM); onOrderCreated(); }
        else onToast('err', d.error);
    };

    const OrderTable = ({ rows, label }: { rows: any[]; label: string }) => (
        <div className={S.card}>
            <div className="p-4 border-b border-slate-700/50"><p className="text-[10px] text-cyan-400 font-bold uppercase tracking-widest">{label}</p></div>
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead className="border-b border-slate-800"><tr>{['ID', 'Customer', 'Product', 'Amount', 'Status', 'Date', 'Action'].map(h => <th key={h} className={S.th}>{h}</th>)}</tr></thead>
                    <tbody>
                        {rows.map(o => (
                            <tr key={o.id} className="border-b border-slate-800/60 hover:bg-white/[0.02] transition-colors">
                                <td className={`${S.td} font-mono text-slate-500 text-xs`}>{o.id.slice(0, 8)}…</td>
                                <td className={S.td}><p className="text-slate-200 font-semibold text-xs">{o.user?.name ?? '—'}</p><p className="text-[10px] text-slate-500">{o.user?.email}</p></td>
                                <td className={`${S.td} text-slate-300 text-xs`}>{o.productName ?? '—'}</td>
                                <td className={`${S.td} text-slate-200 font-semibold`}>${o.totalAmount?.toFixed(2)}</td>
                                <td className={S.td}><span className={oBadge(o.status)}>{o.status}</span></td>
                                <td className={`${S.td} text-slate-500 text-xs`}>{new Date(o.createdAt).toLocaleDateString()}</td>
                                <td className={S.td}>
                                    <select value={o.status} onChange={e => onStatusChange(o.id, e.target.value)} className={`${S.select} text-xs py-1.5 px-2`}>
                                        {ORDER_STATUSES.map(s => <option key={s}>{s}</option>)}
                                    </select>
                                </td>
                            </tr>
                        ))}
                        {rows.length === 0 && !loading && <tr><td colSpan={7} className="text-center py-10 text-slate-600 text-sm">No orders found for {label.split(' ')[0]} buyers.</td></tr>}
                    </tbody>
                </table>
            </div>
        </div>
    );

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{orders.length} orders total</p>
                <button onClick={() => setShowCreate(true)} className={`${S.btnPrimary} flex items-center gap-2`}><PlusCircle size={13} /> Create Order</button>
            </div>
            <OrderTable rows={retailOrders} label="Retail Orders" />
            <OrderTable rows={intlOrders} label="International Orders" />

            <AnimatePresence>
                {showCreate && (
                    <>
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowCreate(false)} className="fixed inset-0 bg-black/70 z-40" />
                        <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-[#0F172A] border-l border-slate-700 z-50 p-6 overflow-y-auto">
                            <div className="flex justify-between items-center mb-6">
                                <div><h3 className="text-white font-black text-lg">Create Order</h3><p className="text-slate-500 text-xs mt-0.5">Manually assign an order to a user</p></div>
                                <button onClick={() => setShowCreate(false)} className="text-slate-500 hover:text-white"><X size={20} /></button>
                            </div>
                            <div className="space-y-4">
                                <div><label className={S.label}>Customer</label>
                                    <select value={form.userId} onChange={e => f('userId', e.target.value)} className={`${S.select} w-full`}>
                                        <option value="">Select user…</option>
                                        {users.map(u => <option key={u.id} value={u.id}>{u.name} ({u.email})</option>)}
                                    </select>
                                </div>
                                <div><label className={S.label}>Order Type</label>
                                    <div className="flex gap-2">
                                        {['RETAIL', 'WHOLESALE'].map(t => (
                                            <button key={t} onClick={() => f('orderType', t)} className={`flex-1 py-2.5 text-xs font-bold uppercase tracking-widest rounded-lg border transition-all ${form.orderType === t ? 'bg-cyan-500/20 text-cyan-400 border-cyan-500/50' : 'text-slate-500 border-slate-700'}`}>
                                                {t === 'RETAIL' ? 'Retail' : 'International'}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <div><label className={S.label}>Product Name</label><input value={form.productName} onChange={e => f('productName', e.target.value)} placeholder="e.g. Premium Basmati Rice" className={S.input} /></div>
                                <div className="grid grid-cols-2 gap-3">
                                    <div><label className={S.label}>Quantity</label><input type="number" min="1" value={form.quantity} onChange={e => f('quantity', e.target.value)} className={S.input} /></div>
                                    <div><label className={S.label}>Unit Price (USD)</label><input type="number" min="0" step="0.01" value={form.unitPrice} onChange={e => f('unitPrice', e.target.value)} placeholder="0.00" className={S.input} /></div>
                                </div>
                                {form.orderType === 'WHOLESALE' && <>
                                    <div><label className={S.label}>Shipping Mode</label><input value={form.shippingMode} onChange={e => f('shippingMode', e.target.value)} placeholder="e.g. Sea Freight / Air" className={S.input} /></div>
                                    <div><label className={S.label}>Export Notes</label><input value={form.exportNotes} onChange={e => f('exportNotes', e.target.value)} placeholder="e.g. HS Code, documents required…" className={S.input} /></div>
                                </>}
                                <div><label className={S.label}>Payment Method</label>
                                    <select value={form.paymentMethod} onChange={e => f('paymentMethod', e.target.value)} className={`${S.select} w-full`}>
                                        {['ADMIN_MANUAL', 'WHATSAPP_MANUAL', 'BANK_TRANSFER', 'STRIPE'].map(m => <option key={m}>{m}</option>)}
                                    </select>
                                </div>
                                <div><label className={S.label}>Initial Status</label>
                                    <select value={form.status} onChange={e => f('status', e.target.value)} className={`${S.select} w-full`}>
                                        {['PENDING', 'VERIFYING', 'PAID', 'SHIPPED'].map(s => <option key={s}>{s}</option>)}
                                    </select>
                                </div>
                                <div><label className={S.label}>Internal Notes</label><input value={form.notes} onChange={e => f('notes', e.target.value)} placeholder="Optional admin notes…" className={S.input} /></div>
                                {form.unitPrice && (
                                    <div className={`${S.card} p-4 flex justify-between items-center`}>
                                        <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">Total</span>
                                        <span className="text-white font-black text-xl">${isNaN(total) ? '0.00' : total.toFixed(2)}</span>
                                    </div>
                                )}
                                <button onClick={handleCreate} disabled={!form.userId || !form.productName || !form.unitPrice} className={`${S.btnPrimary} w-full justify-center py-3.5 disabled:opacity-40`}>
                                    Create &amp; Assign Order
                                </button>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
});

// VerificationsTab
interface VerificationsTabProps { users: any[]; loading: boolean; onVerify: (id: string, s: string, n?: string) => void; }
const VerificationsTab = React.memo(({ users, loading, onVerify }: VerificationsTabProps) => {
    const [rejectId, setRejectId] = useState<string | null>(null);
    const [rejectNote, setRejectNote] = useState('');
    const pending = users.filter(u => u.verificationStatus === 'UNDER_REVIEW');
    return (
        <div className="space-y-4">
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{pending.length} awaiting review</p>
            {pending.map(u => (
                <div key={u.id} className={`${S.card} p-5`}>
                    <div className="flex justify-between items-start flex-wrap gap-4">
                        <div>
                            <h3 className="text-white font-bold text-base">{u.companyName ?? '(No company name)'}</h3>
                            <p className="text-slate-400 text-xs mt-1">{u.name} · {u.email}</p>
                            <div className="flex flex-wrap gap-5 mt-4">
                                {[{ l: 'Type', v: u.businessType }, { l: 'Country', v: u.country }, { l: 'Phone', v: u.phone }].filter(f => f.v).map(ff => (
                                    <div key={ff.l}><p className={S.label}>{ff.l}</p><p className="text-slate-200 text-xs font-medium">{ff.v}</p></div>
                                ))}
                            </div>
                        </div>
                        <div className="flex gap-2.5">
                            <button onClick={() => { onVerify(u.id, 'VERIFIED'); }} className={S.btnPrimary}>Approve</button>
                            <button onClick={() => setRejectId(rejectId === u.id ? null : u.id)} className={S.btnDanger}>Reject</button>
                        </div>
                    </div>
                    {rejectId === u.id && (
                        <motion.div initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="mt-4 pt-4 border-t border-slate-700/50 space-y-3">
                            <input value={rejectNote} onChange={e => setRejectNote(e.target.value)} placeholder="Reason for rejection…" className={S.input} />
                            <div className="flex gap-2">
                                <button disabled={!rejectNote.trim()} onClick={() => { onVerify(u.id, 'REJECTED', rejectNote); setRejectId(null); setRejectNote(''); }} className={`${S.btnDanger} disabled:opacity-40`}>Confirm</button>
                                <button onClick={() => { setRejectId(null); setRejectNote(''); }} className={S.btnSecondary}>Cancel</button>
                            </div>
                        </motion.div>
                    )}
                </div>
            ))}
            {pending.length === 0 && !loading && (
                <div className={`${S.card} p-12 text-center`}>
                    <ShieldCheck size={36} className="text-emerald-500 mx-auto mb-3" />
                    <p className="text-slate-300 font-semibold">All clear — no pending verifications.</p>
                </div>
            )}
        </div>
    );
});

// LogsTab — owns its own filter state
interface LogsTabProps { authHeader: HeadersInit; }
const LogsTab = React.memo(({ authHeader }: LogsTabProps) => {
    const [logType, setLogType] = useState('ADMIN');
    const [search, setSearch] = useState('');
    const [from, setFrom] = useState('');
    const [to, setTo] = useState('');
    const [logs, setLogs] = useState<any[]>([]);

    const fetchLogs = useCallback(async () => {
        const params = new URLSearchParams({ type: logType });
        if (search) params.set('q', search);
        if (from) params.set('from', from);
        if (to) params.set('to', to);
        try {
            const r = await fetch(`/api/admin/logs?${params}`, { headers: authHeader });
            if (r.ok) setLogs((await r.json()).logs ?? []);
        } catch { /* silent */ }
    }, [logType, search, from, to, authHeader]);

    useEffect(() => { fetchLogs(); }, [fetchLogs]);

    return (
        <div className="space-y-4">
            <div className="flex flex-wrap gap-3 items-center">
                <div className="flex gap-1">
                    {['ADMIN', 'USER'].map(t => (
                        <button key={t} onClick={() => setLogType(t)} className={`px-4 py-2 text-xs font-bold uppercase tracking-widest rounded-lg border transition-all ${logType === t ? 'bg-cyan-500/20 text-cyan-400 border-cyan-500/40' : 'text-slate-500 border-slate-700 hover:text-slate-300'}`}>{t} Logs</button>
                    ))}
                </div>
                <div className="relative flex-1 min-w-[160px]">
                    <Search size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                    <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search action…" className={`${S.input} pl-8`} />
                </div>
                <input type="date" value={from} onChange={e => setFrom(e.target.value)} className={`${S.input} w-36`} />
                <input type="date" value={to} onChange={e => setTo(e.target.value)} className={`${S.input} w-36`} />
            </div>
            <div className={`${S.card} p-5`}>
                <div className="space-y-4 max-h-[600px] overflow-y-auto">
                    {logs.map(log => (
                        <div key={log.id} className="flex gap-4 items-start border-b border-slate-800/60 pb-4 last:border-0 last:pb-0">
                            <span className="text-xl flex-shrink-0 mt-0.5">{actionIcon(log.action)}</span>
                            <div className="flex-1 min-w-0">
                                <div className="flex flex-wrap gap-2 items-baseline">
                                    <p className="text-sm font-semibold text-slate-200">{log.action.replace(/_/g, ' ')}</p>
                                    <span className={`text-[9px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded ${log.type === 'ADMIN' ? 'text-cyan-400 bg-cyan-400/10' : 'text-purple-400 bg-purple-400/10'}`}>{log.type}</span>
                                </div>
                                <p className="text-xs text-slate-400 mt-0.5">{log.user?.name ?? '—'} <span className="text-slate-600">·</span> {log.user?.email}</p>
                                {log.admin && <p className="text-[10px] text-slate-500 mt-0.5">By admin: {log.admin.name}</p>}
                                {log.metadata && <p className="text-[10px] text-slate-600 mt-1 truncate">{fmtMeta(log.metadata)}</p>}
                                <p className="text-[10px] text-slate-600 mt-1 flex items-center gap-1"><Clock size={9} />{fmtDate(log.createdAt)}</p>
                            </div>
                        </div>
                    ))}
                    {logs.length === 0 && <p className="text-center text-slate-600 text-sm py-8">No logs found.</p>}
                </div>
            </div>
        </div>
    );
});

// ─── Settings / PIN & SubTabs ────────────────────────────────────────────────

interface SettingsTabProps { authHeader: HeadersInit; jsonHeader: HeadersInit; onToast: (t: 'ok' | 'err', m: string) => void; }
const SettingsTab = React.memo(({ authHeader, jsonHeader, onToast }: SettingsTabProps) => {
    // We lift the PIN state here so it survives sub-tab unmounts, but session survival requires it higher up
    // Actually, AdminPanelPage holds `settingsUnlocked` so this component just shows subtabs
    return null; // Implemented inside AdminPanelPage directly to manage the state easier
});

// Category Tab Component
const CategoriesSubTab = React.memo(({ categories, loading, jh, onRefresh, onToast }: { categories: any[], loading: boolean, jh: HeadersInit, onRefresh: () => void, onToast: (t: 'ok' | 'err', m: string) => void }) => {
    const [search, setSearch] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [editId, setEditId] = useState<string | null>(null);
    const [form, setForm] = useState<any>({ name: '', description: '', status: 'ACTIVE', imageUrl: '' });

    // Derived
    const filtered = categories.filter(c => c.name.toLowerCase().includes(search.toLowerCase()) || (c.description || '').toLowerCase().includes(search.toLowerCase()));

    const handleSave = async () => {
        try {
            const url = editId ? `/api/admin/category/${editId}` : '/api/admin/category';
            const method = editId ? 'PATCH' : 'POST';
            const res = await fetch(url, { method, headers: jh, body: JSON.stringify(form) });
            const data = await res.json();
            if (res.ok) {
                onToast('ok', editId ? 'Category updated' : 'Category created');
                setShowModal(false);
                onRefresh();
            } else {
                onToast('err', data.error || 'Failed to save');
            }
        } catch (e: any) {
            onToast('err', e.message);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this category?')) return;
        try {
            const res = await fetch(`/api/admin/category/${id}`, { method: 'DELETE', headers: jh });
            const data = await res.json();
            if (res.ok) { onToast('ok', 'Category deleted'); onRefresh(); }
            else onToast('err', data.error || 'Delete failed');
        } catch (e: any) { onToast('err', e.message); }
    };

    const openEdit = (c: any) => {
        setForm({ name: c.name, description: c.description || '', status: c.status, imageUrl: c.imageUrl || '' });
        setEditId(c.id);
        setShowModal(true);
    };

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center bg-[#0F172A] p-4 rounded-xl border border-slate-800">
                <div className="relative flex-1 max-w-sm">
                    <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                    <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search categories…" className={`${S.input} pl-9`} />
                </div>
                <button onClick={() => { setEditId(null); setForm({ name: '', description: '', status: 'ACTIVE', imageUrl: '' }); setShowModal(true); }} className={`${S.btnPrimary} flex items-center gap-2`}><PlusCircle size={14} /> Add Category</button>
            </div>

            <div className={`${S.card} overflow-hidden`}>
                <table className="w-full">
                    <thead className="border-b border-slate-700/50">
                        <tr>{['Name', 'Slug', 'Products', 'Status', 'Actions'].map(h => <th key={h} className={S.th}>{h}</th>)}</tr>
                    </thead>
                    <tbody>
                        {filtered.map(c => (
                            <tr key={c.id} className="border-b border-slate-800/60 hover:bg-white/[0.02] transition-colors">
                                <td className={S.td}>
                                    <p className="font-bold text-slate-200">{c.name}</p>
                                    <p className="text-[10px] text-slate-500 truncate max-w-[200px]">{c.description || 'No description'}</p>
                                </td>
                                <td className={`${S.td} font-mono text-slate-500 text-xs`}>{c.slug}</td>
                                <td className={`${S.td} font-bold text-cyan-400`}>{c._count?.products || 0}</td>
                                <td className={S.td}><span className={c.status === 'ACTIVE' ? 'text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded text-[9px] font-bold tracking-widest' : 'text-slate-400 bg-slate-400/10 px-2 py-0.5 rounded text-[9px] font-bold tracking-widest'}>{c.status}</span></td>
                                <td className={S.td}>
                                    <div className="flex gap-2">
                                        <button onClick={() => openEdit(c)} className="p-1.5 text-slate-400 hover:text-cyan-400 hover:bg-cyan-400/10 rounded transition-colors"><Edit2 size={14} /></button>
                                        <button onClick={() => handleDelete(c.id)} className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded transition-colors"><Trash2 size={14} /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {filtered.length === 0 && !loading && <tr><td colSpan={5} className="text-center py-8 text-slate-500 text-sm">No categories found.</td></tr>}
                    </tbody>
                </table>
            </div>

            {showModal && (
                <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
                    <div className="bg-[#0F172A] border border-slate-700 rounded-xl p-6 w-full max-w-md shadow-2xl">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-white font-bold">{editId ? 'Edit Category' : 'Add Category'}</h3>
                            <button onClick={() => setShowModal(false)} className="text-slate-500 hover:text-white"><X size={18} /></button>
                        </div>
                        <div className="space-y-4">
                            <div><label className={S.label}>Category Name</label><input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} className={S.input} placeholder="e.g. Spices" /></div>
                            <div><label className={S.label}>Description</label><input value={form.description} onChange={e => setForm((p: any) => ({ ...p, description: e.target.value }))} className={S.input} placeholder="Optional detail" /></div>


                            <div><label className={S.label}>Status</label>
                                <select value={form.status} onChange={e => setForm(p => ({ ...p, status: e.target.value }))} className={S.select} style={{ width: '100%' }}>
                                    <option value="ACTIVE">ACTIVE</option><option value="INACTIVE">INACTIVE</option>
                                </select>
                            </div>
                            <button onClick={handleSave} disabled={!form.name} className={`${S.btnPrimary} w-full py-3 mt-2 disabled:opacity-50`}>Save Category</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
});

// Products Tab Component
const ProductsSubTab = React.memo(({ products, categories, loading, jh, onRefresh, onToast, onViewDetail }: { products: any[], categories: any[], loading: boolean, jh: HeadersInit, onRefresh: () => void, onToast: (t: 'ok' | 'err', m: string) => void, onViewDetail: (id: string) => void }) => {
    const [search, setSearch] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [editId, setEditId] = useState<string | null>(null);
    const INITIAL_PROD = { name: '', categoryId: '', description: '', fullDescription: '', imageUrl: '', basePrice: '', moq: '1', type: 'RETAIL', status: 'DRAFT', featured: false, retailPrice: '', stockQuantity: '', exportNotes: '', shippingInfo: '', weightOptions: [] };
    const [form, setForm] = useState<any>(INITIAL_PROD);

    const filtered = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.category?.name.toLowerCase().includes(search.toLowerCase()));

    const handleSave = async () => {
        try {
            const url = editId ? `/api/admin/product/${editId}` : '/api/admin/product';
            const method = editId ? 'PATCH' : 'POST';
            const res = await fetch(url, { method, headers: jh, body: JSON.stringify(form) });
            const data = await res.json();
            if (res.ok) {
                onToast('ok', editId ? 'Product updated' : 'Product created');
                setShowForm(false);
                onRefresh();
            } else {
                onToast('err', data.error || 'Failed to save');
            }
        } catch (e: any) { onToast('err', e.message); }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this product?')) return;
        try {
            const res = await fetch(`/api/admin/product/${id}`, { method: 'DELETE', headers: jh });
            const data = await res.json();
            if (res.ok) { onToast('ok', 'Product deleted'); onRefresh(); }
            else onToast('err', data.error || 'Delete failed');
        } catch (e: any) { onToast('err', e.message); }
    };

    const openEdit = (p: any) => {
        setForm({
            name: p.name, categoryId: p.categoryId, description: p.description, fullDescription: p.fullDescription || '',
            basePrice: p.basePrice?.toString() || '', moq: p.moq?.toString() || '1', type: p.type, status: p.status, featured: p.featured,
            retailPrice: p.retailPrice?.toString() || '', stockQuantity: p.stockQuantity?.toString() || '', exportNotes: p.exportNotes || '', shippingInfo: p.shippingInfo || '',
            weightOptions: p.weightOptions || []
        });
        setEditId(p.id);
        setShowForm(true);
    };

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center bg-[#0F172A] p-4 rounded-xl border border-slate-800">
                <div className="relative flex-1 max-w-sm">
                    <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                    <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products…" className={`${S.input} pl-9`} />
                </div>
                <button onClick={() => { setEditId(null); setForm(INITIAL_PROD); setShowForm(true); }} className={`${S.btnPrimary} flex items-center gap-2`}><PlusCircle size={14} /> Add Product</button>
            </div>

            <div className={`${S.card} overflow-hidden`}>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="border-b border-slate-700/50">
                            <tr>{['Product', 'Category', 'Price', 'Type', 'Status', 'Actions'].map(h => <th key={h} className={S.th}>{h}</th>)}</tr>
                        </thead>
                        <tbody>
                            {filtered.map(p => (
                                <tr key={p.id} className="border-b border-slate-800/60 hover:bg-white/[0.02] transition-colors">
                                    <td className={S.td}>
                                        <div className="flex items-center gap-2">
                                            <p className="font-bold text-slate-200">{p.name}</p>
                                        </div>
                                    </td>
                                    <td className={`${S.td} text-xs text-slate-400`}>{p.category?.name || '—'}</td>
                                    <td className={`${S.td} font-semibold text-white`}>{p.type === 'RETAIL' ? '₹' : '$'}{p.basePrice?.toFixed(2)}</td>
                                    <td className={S.td}><span className="text-[9px] font-bold uppercase tracking-widest text-slate-500 bg-slate-800 px-2 py-0.5 rounded">{p.type}</span></td>
                                    <td className={S.td}><span className={p.status === 'ACTIVE' ? 'text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded text-[9px] font-bold tracking-widest' : 'text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded text-[9px] font-bold tracking-widest'}>{p.status}</span></td>
                                    <td className={S.td}>
                                        <div className="flex gap-2">
                                            <button onClick={() => onViewDetail(p.id)} className="p-1.5 text-slate-400 hover:text-white hover:bg-white/10 rounded transition-colors" title="View Detail"><LayoutDashboard size={14} /></button>
                                            <button onClick={() => openEdit(p)} className="p-1.5 text-slate-400 hover:text-cyan-400 hover:bg-cyan-400/10 rounded transition-colors" title="Edit"><Edit2 size={14} /></button>
                                            <button onClick={() => handleDelete(p.id)} className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded transition-colors" title="Delete"><Trash2 size={14} /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {filtered.length === 0 && !loading && <tr><td colSpan={6} className="text-center py-8 text-slate-500 text-sm">No products found.</td></tr>}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Slide-over Form */}
            <AnimatePresence>
                {showForm && (
                    <>
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowForm(false)} className="fixed inset-0 bg-black/70 z-40" />
                        <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} className="fixed right-0 top-0 bottom-0 w-full max-w-lg bg-[#0F172A] border-l border-slate-700 z-50 p-6 overflow-y-auto">
                            <div className="flex justify-between items-center mb-6">
                                <div><h3 className="text-white font-black text-lg">{editId ? 'Edit Product' : 'Add Product'}</h3></div>
                                <button onClick={() => setShowForm(false)} className="text-slate-500 hover:text-white"><X size={20} /></button>
                            </div>

                            <div className="space-y-5">
                                <div className="grid grid-cols-2 gap-3">
                                    <div className="col-span-2"><label className={S.label}>Product Name</label><input value={form.name} onChange={e => setForm((p: any) => ({ ...p, name: e.target.value }))} className={S.input} /></div>
                                    <div className="col-span-2">
                                        <label className={S.label}>Category</label>
                                        <select value={form.categoryId} onChange={e => setForm((p: any) => ({ ...p, categoryId: e.target.value }))} className={S.select} style={{ width: '100%' }}>
                                            <option value="">Select Category…</option>
                                            {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                                        </select>
                                    </div>
                                    <div className="col-span-2"><label className={S.label}>Short Description</label><textarea value={form.description} onChange={e => setForm((p: any) => ({ ...p, description: e.target.value }))} rows={2} className={S.input} /></div>
                                    <div className="col-span-2"><label className={S.label}>Full Description (Rich text content)</label><textarea value={form.fullDescription} onChange={e => setForm((p: any) => ({ ...p, fullDescription: e.target.value }))} rows={4} className={S.input} /></div>

                                    <div><label className={S.label}>Base Price ({form.type === 'RETAIL' ? '₹' : '$'})</label><input type="number" step="0.01" value={form.basePrice} onChange={e => setForm((p: any) => ({ ...p, basePrice: e.target.value }))} className={S.input} /></div>
                                    <div><label className={S.label}>Min Order Qty (MOQ)</label><input type="number" value={form.moq} onChange={e => setForm((p: any) => ({ ...p, moq: e.target.value }))} className={S.input} /></div>

                                    <div>
                                        <label className={S.label}>Product Type</label>
                                        <select value={form.type} onChange={e => setForm((p: any) => ({ ...p, type: e.target.value }))} className={S.select} style={{ width: '100%' }}>
                                            <option value="RETAIL">Retail</option><option value="INTERNATIONAL">International</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className={S.label}>Status</label>
                                        <select value={form.status} onChange={e => setForm((p: any) => ({ ...p, status: e.target.value }))} className={S.select} style={{ width: '100%' }}>
                                            <option value="DRAFT">Draft</option><option value="ACTIVE">Active</option>
                                        </select>
                                    </div>

                                </div>

                                {form.type === 'RETAIL' && (
                                    <div className="p-4 bg-slate-800/50 border border-slate-700 rounded-lg space-y-3">
                                        <p className="text-[10px] text-cyan-400 font-bold uppercase tracking-widest">Retail Specific</p>
                                        <div className="grid grid-cols-2 gap-3">
                                            <div><label className={S.label}>Retail Price (₹)</label><input type="number" step="0.01" value={form.retailPrice} onChange={e => setForm((p: any) => ({ ...p, retailPrice: e.target.value }))} className={S.input} /></div>
                                            <div><label className={S.label}>Stock Quantity</label><input type="number" value={form.stockQuantity} onChange={e => setForm((p: any) => ({ ...p, stockQuantity: e.target.value }))} className={S.input} /></div>
                                        </div>

                                        <div className="pt-2">
                                            <div className="flex justify-between items-center mb-2">
                                                <p className="text-xs font-semibold text-slate-300">Weight Options</p>
                                                <button onClick={() => setForm((p: any) => ({ ...p, weightOptions: [...(p.weightOptions || []), { label: '', price: '', stock: '', isActive: true }] }))} className="text-[10px] bg-cyan-500/10 text-cyan-400 px-2 flex items-center gap-1 py-1 rounded hover:bg-cyan-500/20"><PlusCircle size={10} /> Add Option</button>
                                            </div>
                                            <div className="space-y-2">
                                                {(form.weightOptions || []).map((opt: any, i: number) => (
                                                    <div key={i} className="flex items-center gap-2 bg-slate-900 border border-slate-700 p-2 rounded">
                                                        <input value={opt.label} onChange={e => { const wo = [...form.weightOptions]; wo[i].label = e.target.value; setForm((p: any) => ({ ...p, weightOptions: wo })); }} placeholder="e.g. 100g" className="bg-transparent text-xs text-white outline-none w-16" />
                                                        <input type="number" value={opt.price} onChange={e => { const wo = [...form.weightOptions]; wo[i].price = e.target.value; setForm((p: any) => ({ ...p, weightOptions: wo })); }} placeholder="₹ Price" className="bg-transparent text-xs text-white outline-none w-20 border-l border-slate-700 pl-2" />
                                                        <input type="number" value={opt.stock} onChange={e => { const wo = [...form.weightOptions]; wo[i].stock = e.target.value; setForm((p: any) => ({ ...p, weightOptions: wo })); }} placeholder="Stock" className="bg-transparent text-xs text-white outline-none w-16 border-l border-slate-700 pl-2" />
                                                        <label className="flex items-center gap-1 text-[9px] text-slate-400 ml-auto border-l border-slate-700 pl-2 pr-1">
                                                            <input type="checkbox" checked={opt.isActive} onChange={e => { const wo = [...form.weightOptions]; wo[i].isActive = e.target.checked; setForm((p: any) => ({ ...p, weightOptions: wo })); }} className="w-3 h-3 accent-cyan-500" /> Act
                                                        </label>
                                                        <button onClick={() => { const wo = [...form.weightOptions]; wo.splice(i, 1); setForm((p: any) => ({ ...p, weightOptions: wo })); }} className="text-slate-500 hover:text-red-400"><X size={12} /></button>
                                                    </div>
                                                ))}
                                                {(!form.weightOptions || form.weightOptions.length === 0) && <p className="text-[10px] text-slate-500 italic">No weight options added.</p>}
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {form.type === 'INTERNATIONAL' && (
                                    <div className="p-4 bg-slate-800/50 border border-slate-700 rounded-lg space-y-3">
                                        <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest">Intl Specific</p>
                                        <div><label className={S.label}>Export Notes (HS Codes, docs)</label><input value={form.exportNotes} onChange={e => setForm((p: any) => ({ ...p, exportNotes: e.target.value }))} className={S.input} /></div>
                                        <div><label className={S.label}>Shipping Information</label><input value={form.shippingInfo} onChange={e => setForm((p: any) => ({ ...p, shippingInfo: e.target.value }))} className={S.input} /></div>
                                    </div>
                                )}

                                <div className="pt-4 border-t border-slate-700">
                                    <button onClick={handleSave} disabled={!form.name || !form.categoryId || !form.basePrice} className={`${S.btnPrimary} w-full justify-center py-3.5 disabled:opacity-40`}>
                                        {editId ? 'Save Changes' : 'Create Product'}
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
});

// Product Detail Admin View Component
const ProductDetailView = React.memo(({ productId, onBack, jh }: { productId: string, onBack: () => void, jh: HeadersInit }) => {
    const [d, setD] = useState<any>(null);
    const [logs, setLogs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDetail = async () => {
            setLoading(true);
            try {
                const r = await fetch(`/api/admin/product/${productId}`, { headers: jh });
                if (r.ok) {
                    const data = await r.json();
                    setD(data.product);
                    setLogs(data.logs);
                }
            } catch { /* */ }
            setLoading(false);
        };
        fetchDetail();
    }, [productId, jh]);

    if (loading) return <p className="text-slate-500 py-10 text-center">Loading details…</p>;
    if (!d) return <p className="text-red-400 py-10\">Failed to load product</p>;

    return (
        <div className="space-y-6">
            <button onClick={onBack} className="flex items-center gap-2 text-slate-400 hover:text-white text-xs font-bold uppercase tracking-widest transition-colors mb-2">
                <ArrowLeft size={13} /> Back to Products
            </button>

            <div className="grid lg:grid-cols-3 gap-5">
                <div className={`${S.card} p-5 space-y-4 lg:col-span-2`}>
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-[10px] text-cyan-400 font-bold uppercase tracking-widest">{d.category?.name}</p>
                            <h2 className="text-2xl font-black text-white mt-1">{d.name} {d.featured && <span className="inline-block translate-y-[-4px] ml-1 px-2py-0.5text-[8px] bg-amber-500/20 text-amber-400 rounded-full font-bold uppercase">Featured</span>}</h2>
                        </div>
                        <span className={d.status === 'ACTIVE' ? 'text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded text-[10px] font-bold tracking-widest' : 'text-slate-400 bg-slate-400/10 px-2 py-1 rounded text-[10px] font-bold tracking-widest'}>{d.status}</span>
                    </div>

                    <p className="text-sm text-slate-300">{d.description}</p>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-slate-700/50">
                        <div><p className={S.label}>Type</p><p className="font-semibold text-white">{d.type}</p></div>
                        <div><p className={S.label}>Base Price</p><p className="font-semibold text-emerald-400">${d.basePrice?.toFixed(2)}</p></div>
                        <div><p className={S.label}>MOQ</p><p className="font-semibold text-white">{d.moq}</p></div>
                        {d.type === 'RETAIL' ? (
                            <div><p className={S.label}>Stock</p><p className="font-semibold text-white">{d.stockQuantity ?? '—'}</p></div>
                        ) : (
                            <div className="col-span-1 md:col-span-2"><p className={S.label}>Export Notes</p><p className="font-semibold text-white text-xs truncate">{d.exportNotes || '—'}</p></div>
                        )}
                    </div>

                    {d.fullDescription && (
                        <div className="pt-4 border-t border-slate-700/50">
                            <p className={S.label}>Full Description</p>
                            <p className="text-slate-400 text-sm whitespace-pre-wrap">{d.fullDescription}</p>
                        </div>
                    )}
                </div>

                <div className="space-y-5">
                    <div className={`${S.card} p-5 space-y-4`}>
                        <p className="text-[10px] text-cyan-400 font-bold uppercase tracking-widest">Metadata</p>
                        <div><p className={S.label}>Created</p><p className="text-xs text-white">{new Date(d.createdAt).toLocaleString()} by {d.createdByAdmin?.name || 'System'}</p></div>
                        <div><p className={S.label}>Last Updated</p><p className="text-xs text-white">{new Date(d.updatedAt).toLocaleString()} {d.updatedByAdmin ? `by ${d.updatedByAdmin.name}` : ''}</p></div>
                    </div>

                    <div className={`${S.card} p-5`}>
                        <p className="text-[10px] text-cyan-400 font-bold uppercase tracking-widest mb-4">Product Audit Log</p>
                        <div className="space-y-3 max-h-60 overflow-y-auto">
                            {logs.map(log => (
                                <div key={log.id} className="flex gap-2 items-start border-b border-slate-800/50 pb-2 last:border-0">
                                    <div className="flex-1">
                                        <p className="text-[10px] font-bold text-slate-300">{log.action.replace(/_/g, ' ')}</p>
                                        <p className="text-[9px] text-slate-500">{log.admin?.name || 'Admin'} - {new Date(log.createdAt).toLocaleDateString()}</p>
                                    </div>
                                </div>
                            ))}
                            {logs.length === 0 && <p className="text-xs text-slate-500 italic">No logs found.</p>}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
});


// ─── Sidebar — defined outside to avoid remounting ───────────────────────────
const NAV_ITEMS = [
    { id: 'overview', icon: LayoutDashboard, label: 'Overview' },
    { id: 'users', icon: Users, label: 'Users' },
    { id: 'orders', icon: Package, label: 'Orders' },
    { id: 'verifications', icon: ShieldCheck, label: 'Verifications' },
    { id: 'logs', icon: ScrollText, label: 'Logs' },
    { id: 'settings', icon: Settings, label: 'Settings' },
];

interface SidebarProps { view: string; onNav: (id: string) => void; onBack: () => void; onLogout: () => void; }
const Sidebar = React.memo(({ view, onNav, onBack, onLogout }: SidebarProps) => (
    <>
        <div className="mb-8">
            <div className="text-lg font-black text-white tracking-tight">ZAYNO</div>
            <div className="text-[9px] text-cyan-400 font-bold tracking-[0.3em] uppercase mt-0.5">Ops Console</div>
        </div>
        <nav className="flex-1 space-y-0.5">
            {NAV_ITEMS.map(item => {
                const active = view === item.id || (view === 'userDetail' && item.id === 'users');
                return (
                    <button key={item.id} onClick={() => onNav(item.id)}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 text-[11px] font-semibold tracking-wide rounded-lg transition-all ${active ? 'text-cyan-400 bg-cyan-500/10 border-l-2 border-cyan-500 pl-[10px]' : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'}`}>
                        <item.icon size={14} />{item.label}
                    </button>
                );
            })}
        </nav>
        <div className="pt-4 border-t border-slate-800 space-y-0.5">
            <button onClick={onBack} className="w-full flex items-center gap-3 px-3 py-2.5 text-[11px] text-slate-500 hover:text-slate-300 hover:bg-white/5 rounded-lg transition-all">
                <ArrowLeft size={13} /> Back to Site
            </button>
            <button onClick={onLogout} className="w-full flex items-center gap-3 px-3 py-2.5 text-[11px] text-red-500 hover:text-red-400 hover:bg-red-500/5 rounded-lg transition-all">
                <X size={13} /> Logout
            </button>
        </div>
    </>
));

// ─── Main AdminPanelPage — only manages global state ─────────────────────────
export const AdminPanelPage: React.FC<AdminPanelPageProps> = ({ onBack, onLogout }) => {
    const [view, setView] = useState('overview');
    const [mobileOpen, setMobileOpen] = useState(false);

    const [stats, setStats] = useState<Record<string, number>>({});
    const [users, setUsers] = useState<any[]>([]);
    const [orders, setOrders] = useState<any[]>([]);
    // Settings state
    const [categories, setCategories] = useState<any[]>([]);
    const [products, setProducts] = useState<any[]>([]);
    const [settingsTab, setSettingsTab] = useState('products');
    const [viewProductId, setViewProductId] = useState<string | null>(null);

    const [loading, setLoading] = useState(true);

    const [selectedUser, setSelectedUser] = useState<any>(null);
    const [userActivity, setUserActivity] = useState<any[]>([]);
    const [activityLoading, setActivityLoading] = useState(false);

    const [toast, setToast] = useState<{ type: 'ok' | 'err'; msg: string } | null>(null);

    const token = localStorage.getItem('token');
    const ah: HeadersInit = useMemo(() => ({ Authorization: `Bearer ${token ?? ''}` }), [token]);
    const jh: HeadersInit = useMemo(() => ({ ...ah, 'Content-Type': 'application/json' }), [ah]);

    const showToast = useCallback((type: 'ok' | 'err', msg: string) => {
        setToast({ type, msg });
        setTimeout(() => setToast(null), 4000);
    }, []);

    const fetchAll = useCallback(async () => {
        setLoading(true);
        try {
            const [sR, uR, oR, cR, pR] = await Promise.all([
                fetch('/api/admin/dashboard-stats', { headers: ah }),
                fetch('/api/admin/users', { headers: ah }),
                fetch('/api/admin/orders', { headers: ah }),
                fetch('/api/admin/categories', { headers: ah }),
                fetch('/api/admin/products', { headers: ah }),
            ]);
            if (sR.ok) setStats(await sR.json());
            if (uR.ok) setUsers((await uR.json()).users ?? []);
            if (oR.ok) setOrders((await oR.json()).orders ?? []);
            if (cR.ok) setCategories((await cR.json()).categories ?? []);
            if (pR.ok) setProducts((await pR.json()).products ?? []);
        } catch { /* silent */ }
        setLoading(false);
    }, [ah]);

    useEffect(() => { fetchAll(); }, [fetchAll]);

    // PIN verification removed — authenticateToken + requireAdmin is sufficient


    const openUserDetail = useCallback(async (u: any) => {
        setSelectedUser(u);
        setView('userDetail');
        setActivityLoading(true);
        try {
            const r = await fetch(`/api/admin/user/${u.id}/activity`, { headers: ah });
            if (r.ok) setUserActivity((await r.json()).logs ?? []);
        } catch { /* silent */ }
        setActivityLoading(false);
    }, [ah]);

    const handleNav = useCallback((id: string) => {
        setView(id);
        setMobileOpen(false);
        if (id !== 'users') setSelectedUser(null);
    }, []);

    const handleVerify = useCallback(async (id: string, status: string, note?: string) => {
        const r = await fetch(`/api/admin/user/${id}/verify`, { method: 'PATCH', headers: jh, body: JSON.stringify({ status, note }) });
        const d = await r.json();
        if (r.ok) { showToast('ok', d.message); fetchAll(); }
        else showToast('err', d.error);
    }, [jh, showToast, fetchAll]);

    const handleOrderStatus = useCallback(async (id: string, status: string) => {
        const r = await fetch(`/api/admin/order/${id}/status`, { method: 'PATCH', headers: jh, body: JSON.stringify({ status }) });
        if (r.ok) { showToast('ok', 'Status updated.'); fetchAll(); }
        else showToast('err', 'Update failed.');
    }, [jh, showToast, fetchAll]);

    const viewTitle = NAV_ITEMS.find(n => n.id === (view === 'userDetail' ? 'users' : view))?.label ?? view;

    return (
        <div className={S.shell}>
            {/* Mobile overlay */}
            <AnimatePresence>
                {mobileOpen && (
                    <>
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMobileOpen(false)} className="fixed inset-0 bg-black/70 z-40 lg:hidden" />
                        <motion.aside initial={{ x: -240 }} animate={{ x: 0 }} exit={{ x: -240 }} className={`${S.sidebar} fixed inset-y-0 left-0 w-56 z-50 lg:hidden`}>
                            <Sidebar view={view} onNav={handleNav} onBack={onBack} onLogout={onLogout} />
                        </motion.aside>
                    </>
                )}
            </AnimatePresence>

            {/* Desktop sidebar */}
            <aside className={`${S.sidebar} w-56 hidden lg:flex sticky top-0 h-screen`}>
                <Sidebar view={view} onNav={handleNav} onBack={onBack} onLogout={onLogout} />
            </aside>

            {/* Main content */}
            <main className="flex-1 overflow-y-auto bg-[#0A1120]">
                <header className="sticky top-0 z-30 bg-[#0A1120]/90 backdrop-blur-md border-b border-slate-800 px-6 lg:px-8 py-4 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <button onClick={() => setMobileOpen(true)} className="lg:hidden text-slate-500 hover:text-slate-300 p-1"><Menu size={20} /></button>
                        <div>
                            <h1 className="text-white font-black text-base tracking-tight">
                                {viewTitle}
                                {view === 'userDetail' && selectedUser && <span className="text-slate-500 font-normal text-sm ml-2">→ {selectedUser.name}</span>}
                            </h1>
                            <p className="text-[9px] text-slate-600 font-bold uppercase tracking-widest">Zayno Ops Console</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
                        <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                        <span className="text-[10px] font-bold uppercase tracking-widest text-cyan-400">Admin</span>
                    </div>
                </header>

                <div className="p-6 lg:p-8">
                    <AnimatePresence>
                        {toast && (
                            <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl border text-xs font-semibold mb-6 ${toast.type === 'ok' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-red-500/10 border-red-500/30 text-red-400'}`}>
                                {toast.type === 'ok' ? <CheckCircle2 size={14} /> : <AlertCircle size={14} />}
                                {toast.msg}
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {view === 'overview' && <OverviewTab stats={stats} users={users} loading={loading} onRefresh={fetchAll} onUserClick={openUserDetail} />}
                    {view === 'users' && <UsersTab users={users} loading={loading} onUserClick={openUserDetail} />}
                    {view === 'userDetail' && selectedUser && <UserDetailTab user={selectedUser} activity={userActivity} activityLoading={activityLoading} onBack={() => setView('users')} onVerify={handleVerify} />}
                    {view === 'orders' && <OrdersTab orders={orders} users={users} loading={loading} onStatusChange={handleOrderStatus} jh={jh} onOrderCreated={fetchAll} onToast={showToast} />}
                    {view === 'verifications' && <VerificationsTab users={users} loading={loading} onVerify={handleVerify} />}
                    {view === 'logs' && <LogsTab authHeader={ah} />}
                    {view === 'settings' && (
                        <div className="space-y-6">
                            {/* Settings SubTabs */}
                            <div className="flex gap-2 p-1 bg-[#1E293B] rounded-lg max-w-fit">
                                <button onClick={() => { setSettingsTab('products'); setViewProductId(null); }} className={`px-5 py-2 text-xs font-bold uppercase tracking-widest rounded-md transition-all ${settingsTab === 'products' ? 'bg-cyan-500 text-black shadow-lg shadow-cyan-500/20' : 'text-slate-400 hover:text-white'}`}>Products</button>
                                <button onClick={() => { setSettingsTab('categories'); setViewProductId(null); }} className={`px-5 py-2 text-xs font-bold uppercase tracking-widest rounded-md transition-all ${settingsTab === 'categories' ? 'bg-cyan-500 text-black shadow-lg shadow-cyan-500/20' : 'text-slate-400 hover:text-white'}`}>Categories</button>
                            </div>

                            {/* Subviews */}
                            {settingsTab === 'categories' && <CategoriesSubTab categories={categories} loading={loading} jh={jh} onRefresh={fetchAll} onToast={showToast} />}

                            {settingsTab === 'products' && (
                                viewProductId ? (
                                    <ProductDetailView productId={viewProductId} onBack={() => setViewProductId(null)} jh={jh} />
                                ) : (
                                    <ProductsSubTab products={products} categories={categories} loading={loading} jh={jh} onRefresh={fetchAll} onToast={showToast} onViewDetail={setViewProductId} />
                                )
                            )}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};
