'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { uploadMultipleToCloudinary } from '@/lib/cloudinary'
import { FEATURE_CATEGORIES, COLORS, BODY_TYPES, MAKES, FUEL_TYPES, TRANSMISSIONS } from '@/lib/vehicle-features'
import { useRouter } from 'next/navigation'
import {
  Car, Users, Image as ImageIcon, Plus, Edit, Trash2, X,
  Upload, Check, Loader2, Phone, Mail,
  Search, BarChart3, MessageSquare, InboxIcon, ChevronDown,
  ShoppingBag, TrendingUp,
} from 'lucide-react'

// ─── Types ────────────────────────────────────────────────────
interface UserRow {
  id: string
  email: string
  full_name: string
  role: 'admin' | 'agent'
}
interface Vehicle {
  id: string
  make: string
  model: string
  year: number
  price: number
  status: string
  images: string[]
  created_at: string
  is_non_running?: boolean
}
interface HeroSlide {
  id: string
  title: string
  subtitle: string
  image_url: string
  order_index: number
  active: boolean
}
interface ContactSubmission {
  id: string
  name: string
  email: string
  phone: string | null
  subject: string
  message: string
  replied: boolean
  replied_at: string | null
  created_at: string
}
interface BuyRequest {
  id: string
  seller_name: string
  seller_phone: string
  seller_email: string | null
  vehicle_make: string
  vehicle_model: string
  vehicle_year: number | null
  vehicle_condition: string
  asking_price: number | null
  kk_offer_price: number | null
  status: string
  notes: string | null
  images: string[]
  created_at: string
}

type Tab = 'vehicles' | 'buy-requests' | 'messages' | 'users' | 'hero'

// ─── Shared label component ───────────────────────────────────
function FLabel({ children }: { children: React.ReactNode }) {
  return (
    <label className="block text-xs text-neutral-500 uppercase tracking-widest mb-1.5"
      style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>
      {children}
    </label>
  )
}

function TabLoader() {
  return (
    <div className="text-center py-20">
      <div className="w-8 h-8 border-2 border-brand-red border-t-transparent rounded-full animate-spin mx-auto" />
    </div>
  )
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="text-center py-20 border-2 border-dashed border-neutral-200">
      <p className="text-neutral-400 text-sm font-medium">{message}</p>
    </div>
  )
}

function StatCard({ label, value, color }: { label: string; value: number; color?: string }) {
  return (
    <div className={`card p-5 border-l-4 ${color || 'border-l-neutral-300'}`}>
      <div className="text-3xl font-display font-800 text-neutral-900 mb-1">{value}</div>
      <div className="text-xs text-neutral-500 uppercase tracking-widest font-display font-700">{label}</div>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════
// MAIN DASHBOARD
// ═══════════════════════════════════════════════════════════════
export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [userRole, setUserRole] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<Tab>('vehicles')
  const [unreadMessages, setUnreadMessages] = useState(0)
  const [newBuyRequests, setNewBuyRequests] = useState(0)

  useEffect(() => { checkUser() }, [])

  const checkUser = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { router.push('/auth/login'); return }
    setUser(user)
    const { data } = await supabase.from('users').select('role').eq('id', user.id).single()
    if (data) setUserRole(data.role)
    const { count: msgCount } = await supabase
      .from('contact_submissions')
      .select('*', { count: 'exact', head: true })
      .eq('replied', false)
    setUnreadMessages(msgCount || 0)
    const { count: buyCount } = await supabase
      .from('buy_requests')
      .select('*', { count: 'exact', head: true })
      .eq('status', 'new')
    setNewBuyRequests(buyCount || 0)
    setLoading(false)
  }

  if (loading) return (
    <div className="pt-16 min-h-screen flex items-center justify-center bg-neutral-50">
      <div className="text-center">
        <div className="w-10 h-10 border-2 border-brand-red border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="mt-4 text-neutral-500 text-sm font-medium">Loading dashboard...</p>
      </div>
    </div>
  )

  const tabs: { id: Tab; label: string; Icon: any; adminOnly?: boolean; badge?: number }[] = [
    { id: 'vehicles',     label: 'Vehicles',      Icon: Car },
    { id: 'buy-requests', label: 'Buy Requests',  Icon: ShoppingBag, badge: newBuyRequests },
    { id: 'messages',     label: 'Messages',      Icon: MessageSquare, badge: unreadMessages },
    { id: 'users',        label: 'Users',         Icon: Users, adminOnly: true },
    { id: 'hero',         label: 'Hero Slides',   Icon: ImageIcon, adminOnly: true },
  ]

  return (
    <div className="pt-16 min-h-screen bg-neutral-50">

      {/* Header */}
      <div className="bg-white border-b border-neutral-200 py-8">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between flex-wrap gap-4">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <div className="w-6 h-0.5 bg-brand-red" />
              <span className="section-label">KK Motors</span>
            </div>
            <h1 className="font-display font-800 text-3xl text-neutral-900 uppercase">Dashboard</h1>
            <div className="flex items-center gap-3 mt-1">
              <p className="text-neutral-500 text-sm font-medium">{user?.email}</p>
              {userRole && (
                <span className="badge-red">{userRole}</span>
              )}
            </div>
          </div>
          <BarChart3 className="w-8 h-8 text-brand-red opacity-30" />
        </div>
      </div>

      {/* Tab bar */}
      <div className="bg-white border-b border-neutral-200 sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-0 overflow-x-auto">
            {tabs.map(({ id, label, Icon, adminOnly, badge }) => {
              if (adminOnly && userRole !== 'admin') return null
              const active = activeTab === id
              return (
                <button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  className={`relative flex items-center gap-2 px-5 py-4 text-sm whitespace-nowrap transition-all border-b-2 ${
                    active
                      ? 'text-brand-red border-brand-red bg-brand-red/3'
                      : 'text-neutral-500 border-transparent hover:text-neutral-900 hover:border-neutral-200'
                  }`}
                  style={{ fontFamily: 'var(--font-display)', fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase', fontSize: '0.75rem' }}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                  {badge ? (
                    <span className="absolute top-2.5 right-1 w-5 h-5 bg-brand-red text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                      {badge > 9 ? '9+' : badge}
                    </span>
                  ) : null}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Tab content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {activeTab === 'vehicles'     && <VehiclesTab userRole={userRole} userId={user?.id} />}
        {activeTab === 'buy-requests' && <BuyRequestsTab onBadgeChange={setNewBuyRequests} />}
        {activeTab === 'messages'     && <MessagesTab onBadgeChange={setUnreadMessages} />}
        {activeTab === 'users'        && userRole === 'admin' && <UsersTab />}
        {activeTab === 'hero'         && userRole === 'admin' && <HeroTab />}
      </div>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════
// BUY REQUESTS TAB
// ═══════════════════════════════════════════════════════════════
function BuyRequestsTab({ onBadgeChange }: { onBadgeChange: (n: number) => void }) {
  const [requests, setRequests] = useState<BuyRequest[]>([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState<BuyRequest | null>(null)
  const [filter, setFilter] = useState<string>('all')
  const [search, setSearch] = useState('')
  const [updatingStatus, setUpdatingStatus] = useState(false)
  const [offerInput, setOfferInput] = useState('')

  useEffect(() => { fetchRequests() }, [])

  const fetchRequests = async () => {
    const { data, error } = await supabase
      .from('buy_requests').select('*').order('created_at', { ascending: false })
    if (!error && data) {
      setRequests(data)
      onBadgeChange(data.filter(r => r.status === 'new').length)
    }
    setLoading(false)
  }

  const updateStatus = async (id: string, status: string) => {
    setUpdatingStatus(true)
    await supabase.from('buy_requests').update({ status }).eq('id', id)
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status } : r))
    if (selected?.id === id) setSelected(prev => prev ? { ...prev, status } : prev)
    onBadgeChange(requests.filter(r => r.id !== id && r.status === 'new').length)
    setUpdatingStatus(false)
  }

  const saveOffer = async (id: string) => {
    const val = parseFloat(offerInput)
    if (!val) return
    await supabase.from('buy_requests').update({ kk_offer_price: val, status: 'offer_made' }).eq('id', id)
    setRequests(prev => prev.map(r => r.id === id ? { ...r, kk_offer_price: val, status: 'offer_made' } : r))
    if (selected?.id === id) setSelected(prev => prev ? { ...prev, kk_offer_price: val, status: 'offer_made' } : prev)
    setOfferInput('')
    onBadgeChange(requests.filter(r => r.id !== id && r.status === 'new').length)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this buy request?')) return
    await supabase.from('buy_requests').delete().eq('id', id)
    setRequests(prev => prev.filter(r => r.id !== id))
    if (selected?.id === id) setSelected(null)
    onBadgeChange(requests.filter(r => r.id !== id && r.status === 'new').length)
  }

  const statusColors: Record<string, string> = {
    new:         'badge-red',
    viewed:      'badge-neutral',
    offer_made:  'badge-warning',
    accepted:    'badge-success',
    declined:    'badge-danger',
    closed:      'badge-neutral',
  }

  const filtered = requests.filter(r => {
    if (filter !== 'all' && r.status !== filter) return false
    if (search) {
      const q = search.toLowerCase()
      if (!r.seller_name?.toLowerCase().includes(q) && !r.vehicle_make?.toLowerCase().includes(q) && !r.vehicle_model?.toLowerCase().includes(q)) return false
    }
    return true
  })

  const stats = {
    total:      requests.length,
    new:        requests.filter(r => r.status === 'new').length,
    offer_made: requests.filter(r => r.status === 'offer_made').length,
    accepted:   requests.filter(r => r.status === 'accepted').length,
  }

  if (loading) return <TabLoader />

  return (
    <div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <StatCard label="Total"      value={stats.total}      color="border-l-neutral-300" />
        <StatCard label="New"        value={stats.new}        color="border-l-brand-red" />
        <StatCard label="Offer Made" value={stats.offer_made} color="border-l-amber-400" />
        <StatCard label="Accepted"   value={stats.accepted}   color="border-l-emerald-500" />
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <div className="relative flex-1 min-w-52">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
          <input className="input-field pl-9 py-2 text-sm w-full" placeholder="Search seller or vehicle..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="flex border border-neutral-200 overflow-hidden">
          {(['all', 'new', 'offer_made', 'accepted', 'declined'] as const).map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-3 py-2 text-xs transition-colors ${filter === f ? 'bg-brand-red text-white' : 'bg-white text-neutral-500 hover:text-neutral-900'}`}
              style={{ fontFamily: 'var(--font-display)', fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase' }}
            >
              {f.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? <EmptyState message={requests.length === 0 ? 'No buy requests yet.' : 'No requests match this filter.'} /> : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* List */}
          <div className="space-y-2">
            {filtered.map(req => (
              <button key={req.id} onClick={() => setSelected(req)}
                className={`w-full text-left p-4 border-2 transition-all ${selected?.id === req.id ? 'border-brand-red bg-brand-red/3' : 'border-neutral-200 bg-white hover:border-brand-red/40'}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      {req.status === 'new' && <span className="w-2 h-2 rounded-full bg-brand-red flex-shrink-0" />}
                      <span className="font-display font-700 text-neutral-900 text-sm truncate uppercase">{req.seller_name}</span>
                      <span className={`flex-shrink-0 ${statusColors[req.status] || 'badge-neutral'}`}
                        style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.65rem', letterSpacing: '0.06em', textTransform: 'uppercase', padding: '2px 6px', background: req.status === 'new' ? 'rgba(228,15,7,0.08)' : undefined, border: req.status === 'new' ? '1px solid rgba(228,15,7,0.22)' : '1px solid rgba(0,0,0,0.10)', color: req.status === 'new' ? 'var(--brand-red)' : '#555' }}>
                        {req.status.replace('_', ' ')}
                      </span>
                    </div>
                    <p className="text-xs text-neutral-500 font-medium truncate">
                      {req.vehicle_year} {req.vehicle_make} {req.vehicle_model} — {req.vehicle_condition}
                    </p>
                    {req.asking_price && (
                      <p className="text-xs text-neutral-400 mt-0.5">
                        Asking: R {Number(req.asking_price).toLocaleString('en-ZA')}
                        {req.kk_offer_price && ` · KK Offer: R ${Number(req.kk_offer_price).toLocaleString('en-ZA')}`}
                      </p>
                    )}
                  </div>
                  <span className="text-[10px] text-neutral-400 flex-shrink-0 mt-0.5">
                    {new Date(req.created_at).toLocaleDateString('en-ZA')}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Detail panel */}
          {selected ? (
            <div className="card p-6 h-fit sticky top-28">
              <div className="h-1 bg-brand-red -mx-6 -mt-6 mb-6" />
              <div className="flex items-start justify-between mb-5 gap-3">
                <div>
                  <h3 className="font-display font-800 text-lg text-neutral-900 uppercase">{selected.seller_name}</h3>
                  <div className="flex flex-wrap gap-3 text-xs text-neutral-500 font-medium mt-1">
                    <span>{selected.seller_phone}</span>
                    {selected.seller_email && <span>{selected.seller_email}</span>}
                  </div>
                </div>
                <button onClick={() => setSelected(null)} className="text-neutral-400 hover:text-neutral-900 p-1 transition-colors">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mb-4">
                <FLabel>Vehicle</FLabel>
                <p className="font-display font-700 text-neutral-900 text-sm uppercase">
                  {selected.vehicle_year} {selected.vehicle_make} {selected.vehicle_model}
                </p>
                <p className="text-xs text-neutral-500 font-medium mt-0.5">{selected.vehicle_condition}</p>
              </div>

              {selected.asking_price && (
                <div className="mb-4">
                  <FLabel>Seller Asking Price</FLabel>
                  <p className="font-display font-700 text-neutral-900 text-base">R {Number(selected.asking_price).toLocaleString('en-ZA')}</p>
                </div>
              )}

              {selected.notes && (
                <div className="mb-5">
                  <FLabel>Notes from Seller</FLabel>
                  <div className="bg-neutral-50 border border-neutral-200 p-4">
                    <p className="text-sm text-neutral-600 font-medium leading-relaxed">{selected.notes}</p>
                  </div>
                </div>
              )}

              {/* Images */}
              {selected.images?.length > 0 && (
                <div className="mb-5">
                  <FLabel>Seller Photos</FLabel>
                  <div className="grid grid-cols-3 gap-2">
                    {selected.images.map((url, i) => (
                      <img key={i} src={url} alt="" className="w-full h-20 object-cover border border-neutral-200" />
                    ))}
                  </div>
                </div>
              )}

              {/* KK Offer input */}
              <div className="mb-5">
                <FLabel>KK Motors Offer (ZAR)</FLabel>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 font-medium text-sm">R</span>
                    <input type="number" value={offerInput} onChange={e => setOfferInput(e.target.value)}
                      className="input-field pl-7 py-2 text-sm"
                      placeholder={selected.kk_offer_price ? Number(selected.kk_offer_price).toLocaleString('en-ZA') : '0'} />
                  </div>
                  <button onClick={() => saveOffer(selected.id)} disabled={!offerInput || updatingStatus}
                    className="btn-primary py-2 px-4 text-xs disabled:opacity-50">
                    Save
                  </button>
                </div>
              </div>

              <FLabel>Update Status</FLabel>
              <div className="flex flex-wrap gap-2 mb-5">
                {(['new','viewed','offer_made','accepted','declined','closed'] as const).map(s => (
                  <button key={s} onClick={() => updateStatus(selected.id, s)} disabled={updatingStatus}
                    className={`px-3 py-1.5 text-xs border transition-all disabled:opacity-50 ${selected.status === s ? 'bg-brand-red text-white border-brand-red' : 'bg-white text-neutral-600 border-neutral-200 hover:border-brand-red hover:text-brand-red'}`}
                    style={{ fontFamily: 'var(--font-display)', fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase' }}
                  >
                    {s.replace('_', ' ')}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap gap-2">
                <a href={`https://wa.me/${selected.seller_phone?.replace(/\D/g, '').replace(/^0/, '27')}?text=${encodeURIComponent(`Hi ${selected.seller_name}, this is KK Motors regarding your vehicle (${selected.vehicle_make} ${selected.vehicle_model}). `)}`}
                  target="_blank" rel="noopener noreferrer"
                  className="btn-primary text-xs py-2 px-4 gap-1.5">
                  <Phone className="w-3.5 h-3.5" /> WhatsApp
                </a>
                {selected.seller_email && (
                  <a href={`mailto:${selected.seller_email}?subject=Re: Your ${selected.vehicle_make} ${selected.vehicle_model}`}
                    className="btn-outline text-xs py-2 px-4 gap-1.5">
                    <Mail className="w-3.5 h-3.5" /> Email
                  </a>
                )}
                <button onClick={() => handleDelete(selected.id)}
                  className="flex items-center gap-1.5 text-xs font-display font-700 uppercase text-red-600 bg-red-50 border border-red-200 hover:bg-red-100 px-3 py-2 transition-colors">
                  <Trash2 className="w-3.5 h-3.5" /> Delete
                </button>
              </div>
              <div className="text-xs text-neutral-400 font-medium mt-4">
                Received {new Date(selected.created_at).toLocaleString('en-ZA')}
              </div>
            </div>
          ) : (
            <div className="hidden lg:flex items-center justify-center border-2 border-dashed border-neutral-200 p-12 text-neutral-400 text-sm font-medium">
              Select a request to view details
            </div>
          )}
        </div>
      )}
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════
// MESSAGES TAB
// ═══════════════════════════════════════════════════════════════
function MessagesTab({ onBadgeChange }: { onBadgeChange: (n: number) => void }) {
  const [submissions, setSubmissions] = useState<ContactSubmission[]>([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState<ContactSubmission | null>(null)
  const [filter, setFilter] = useState<'all' | 'unread' | 'replied'>('all')
  const [search, setSearch] = useState('')

  useEffect(() => { fetchSubmissions() }, [])

  const fetchSubmissions = async () => {
    const { data, error } = await supabase
      .from('contact_submissions').select('*').order('created_at', { ascending: false })
    if (!error && data) {
      setSubmissions(data)
      onBadgeChange(data.filter(s => !s.replied).length)
    }
    setLoading(false)
  }

  const markReplied = async (id: string) => {
    await supabase.from('contact_submissions').update({ replied: true, replied_at: new Date().toISOString() }).eq('id', id)
    setSubmissions(prev => prev.map(s => s.id === id ? { ...s, replied: true, replied_at: new Date().toISOString() } : s))
    if (selected?.id === id) setSelected(prev => prev ? { ...prev, replied: true } : prev)
    onBadgeChange(submissions.filter(s => s.id !== id && !s.replied).length)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this message?')) return
    await supabase.from('contact_submissions').delete().eq('id', id)
    setSubmissions(prev => prev.filter(s => s.id !== id))
    if (selected?.id === id) setSelected(null)
    onBadgeChange(submissions.filter(s => s.id !== id && !s.replied).length)
  }

  const filtered = submissions.filter(s => {
    if (filter === 'unread' && s.replied) return false
    if (filter === 'replied' && !s.replied) return false
    if (search) {
      const q = search.toLowerCase()
      if (!s.name?.toLowerCase().includes(q) && !s.email?.toLowerCase().includes(q) && !s.subject?.toLowerCase().includes(q)) return false
    }
    return true
  })

  const stats = {
    total:   submissions.length,
    unread:  submissions.filter(s => !s.replied).length,
    replied: submissions.filter(s => s.replied).length,
  }

  if (loading) return <TabLoader />

  return (
    <div>
      <div className="grid grid-cols-3 gap-4 mb-8">
        <StatCard label="Total"   value={stats.total}   color="border-l-neutral-300" />
        <StatCard label="Unread"  value={stats.unread}  color="border-l-brand-red" />
        <StatCard label="Replied" value={stats.replied} color="border-l-emerald-500" />
      </div>

      <div className="flex flex-wrap gap-3 mb-6">
        <div className="relative flex-1 min-w-52">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
          <input className="input-field pl-9 py-2 text-sm w-full" placeholder="Search messages..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="flex border border-neutral-200 overflow-hidden">
          {(['all', 'unread', 'replied'] as const).map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-4 py-2 text-xs transition-colors ${filter === f ? 'bg-brand-red text-white' : 'bg-white text-neutral-500 hover:text-neutral-900'}`}
              style={{ fontFamily: 'var(--font-display)', fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase' }}
            >{f}</button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <InboxIcon className="w-10 h-10 text-neutral-300 mx-auto mb-3" />
          <p className="text-neutral-400 text-sm font-medium">{submissions.length === 0 ? 'No messages yet.' : 'No messages match this filter.'}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-2">
            {filtered.map(sub => (
              <button key={sub.id} onClick={() => setSelected(sub)}
                className={`w-full text-left p-4 border-2 transition-all ${selected?.id === sub.id ? 'border-brand-red bg-brand-red/3' : 'border-neutral-200 bg-white hover:border-brand-red/40'}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      {!sub.replied && <span className="w-2 h-2 rounded-full bg-brand-red flex-shrink-0" />}
                      <span className="font-display font-700 text-neutral-900 text-sm truncate uppercase">{sub.name}</span>
                      {sub.replied && (
                        <span className="flex-shrink-0 text-[10px] font-display font-700 text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 uppercase tracking-wide">Replied</span>
                      )}
                    </div>
                    <p className="text-xs text-neutral-500 font-medium truncate mb-0.5">{sub.subject}</p>
                    <p className="text-xs text-neutral-400 truncate">{sub.message}</p>
                  </div>
                  <span className="text-[10px] text-neutral-400 flex-shrink-0 mt-0.5">{new Date(sub.created_at).toLocaleDateString('en-ZA')}</span>
                </div>
              </button>
            ))}
          </div>

          {selected ? (
            <div className="card p-6 h-fit sticky top-28">
              <div className="h-1 bg-brand-red -mx-6 -mt-6 mb-6" />
              <div className="flex items-start justify-between mb-5 gap-3">
                <div>
                  <h3 className="font-display font-800 text-lg text-neutral-900 uppercase">{selected.name}</h3>
                  <div className="flex flex-wrap gap-3 text-xs text-neutral-500 font-medium mt-1">
                    <span>{selected.email}</span>
                    {selected.phone && <span>{selected.phone}</span>}
                  </div>
                </div>
                <button onClick={() => setSelected(null)} className="text-neutral-400 hover:text-neutral-900 p-1 transition-colors"><X className="w-4 h-4" /></button>
              </div>

              <div className="mb-4">
                <FLabel>Subject</FLabel>
                <p className="font-display font-700 text-neutral-900 text-sm uppercase">{selected.subject}</p>
              </div>

              <div className="mb-5">
                <FLabel>Message</FLabel>
                <div className="bg-neutral-50 border border-neutral-200 p-4">
                  <p className="text-sm text-neutral-600 font-medium leading-relaxed whitespace-pre-wrap">{selected.message}</p>
                </div>
              </div>

              <div className="text-xs text-neutral-400 font-medium mb-5">
                Received {new Date(selected.created_at).toLocaleString('en-ZA')}
                {selected.replied && selected.replied_at && <span> · Replied {new Date(selected.replied_at).toLocaleString('en-ZA')}</span>}
              </div>

              <div className="flex flex-wrap gap-2">
                <a href={`https://wa.me/${selected.phone?.replace(/\D/g, '').replace(/^0/, '27')}?text=${encodeURIComponent(`Hi ${selected.name}, this is KK Motors regarding your message about "${selected.subject}". `)}`}
                  target="_blank" rel="noopener noreferrer"
                  className={`btn-primary text-xs py-2 px-4 gap-1.5 ${!selected.phone ? 'opacity-40 pointer-events-none' : ''}`}>
                  <Phone className="w-3.5 h-3.5" /> WhatsApp
                </a>
                <a href={`mailto:${selected.email}?subject=Re: ${encodeURIComponent(selected.subject)}&body=${encodeURIComponent(`Hi ${selected.name},\n\n`)}`}
                  className="btn-outline text-xs py-2 px-4 gap-1.5">
                  <Mail className="w-3.5 h-3.5" /> Email
                </a>
                {!selected.replied && (
                  <button onClick={() => markReplied(selected.id)}
                    className="flex items-center gap-1.5 text-xs font-display font-700 uppercase text-emerald-700 bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 px-3 py-2 transition-colors">
                    <Check className="w-3.5 h-3.5" /> Mark Replied
                  </button>
                )}
                <button onClick={() => handleDelete(selected.id)}
                  className="flex items-center gap-1.5 text-xs font-display font-700 uppercase text-red-600 bg-red-50 border border-red-200 hover:bg-red-100 px-3 py-2 transition-colors">
                  <Trash2 className="w-3.5 h-3.5" /> Delete
                </button>
              </div>
            </div>
          ) : (
            <div className="hidden lg:flex items-center justify-center border-2 border-dashed border-neutral-200 p-12 text-neutral-400 text-sm font-medium">
              Select a message to view
            </div>
          )}
        </div>
      )}
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════
// VEHICLES TAB
// ═══════════════════════════════════════════════════════════════
function VehiclesTab({ userRole, userId }: { userRole: string | null; userId: string }) {
  const [vehicles, setVehicles] = useState<Vehicle[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingVehicle, setEditing] = useState<any>(null)
  const [search, setSearch] = useState('')

  useEffect(() => { fetchVehicles() }, [])

  const fetchVehicles = async () => {
    const { data, error } = await supabase.from('vehicles').select('*').order('created_at', { ascending: false })
    if (!error && data) setVehicles(data)
    setLoading(false)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this vehicle listing?')) return
    await supabase.from('vehicles').delete().eq('id', id)
    fetchVehicles()
  }

  const filtered = vehicles.filter(v => {
    if (!search) return true
    const q = search.toLowerCase()
    return v.make.toLowerCase().includes(q) || v.model.toLowerCase().includes(q)
  })

  const stats = {
    total:        vehicles.length,
    available:    vehicles.filter(v => v.status === 'available').length,
    sold:         vehicles.filter(v => v.status === 'sold').length,
    reserved:     vehicles.filter(v => v.status === 'reserved').length,
    non_running:  vehicles.filter(v => v.is_non_running).length,
  }

  if (loading) return <TabLoader />

  return (
    <div>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
        <StatCard label="Total"       value={stats.total}       color="border-l-neutral-300" />
        <StatCard label="Available"   value={stats.available}   color="border-l-emerald-500" />
        <StatCard label="Sold"        value={stats.sold}        color="border-l-brand-red" />
        <StatCard label="Reserved"    value={stats.reserved}    color="border-l-amber-400" />
        <StatCard label="Non-Running" value={stats.non_running} color="border-l-neutral-400" />
      </div>

      <div className="flex items-center gap-3 mb-6 flex-wrap">
        <div className="relative flex-1 min-w-52">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
          <input className="input-field pl-9 py-2 text-sm w-full" placeholder="Search make or model..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <button onClick={() => { setEditing(null); setShowModal(true) }} className="btn-primary gap-2">
          <Plus className="w-4 h-4" /> Add Vehicle
        </button>
      </div>

      {filtered.length === 0 ? <EmptyState message={vehicles.length === 0 ? 'No vehicles yet. Add your first listing.' : 'No vehicles match your search.'} /> : (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-neutral-50 border-b border-neutral-200">
                <tr>
                  {['Vehicle', 'Year', 'Price', 'Status', 'Condition', 'Images', 'Actions'].map(h => (
                    <th key={h} className="px-5 py-4 text-left text-neutral-500 uppercase tracking-widest"
                      style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.7rem' }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {filtered.map(v => (
                  <tr key={v.id} className="hover:bg-neutral-50 transition-colors">
                    <td className="px-5 py-4">
                      <span className="font-display font-700 text-neutral-900 text-sm uppercase">{v.make} {v.model}</span>
                      {v.is_non_running && <span className="ml-2 text-[10px] font-display font-700 uppercase text-amber-700 bg-amber-50 border border-amber-200 px-1.5 py-0.5">Non-Running</span>}
                    </td>
                    <td className="px-5 py-4 text-neutral-500 text-sm font-medium">{v.year}</td>
                    <td className="px-5 py-4 text-neutral-900 text-sm font-display font-700">
                      R {new Intl.NumberFormat('en-ZA').format(v.price)}
                    </td>
                    <td className="px-5 py-4">
                      <span className={`${v.status === 'available' ? 'badge-success' : v.status === 'sold' ? 'badge-danger' : 'badge-warning'}`}>
                        {v.status}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span className="badge-neutral">{(v as any).condition || 'Used'}</span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex gap-1 items-center">
                        {v.images?.length > 0 ? (
                          <>
                            <img src={v.images[0]} alt="" className="w-10 h-10 object-cover border border-neutral-200" />
                            {v.images.length > 1 && (
                              <span className="text-xs font-display font-700 text-neutral-500 bg-neutral-100 border border-neutral-200 px-1.5 py-0.5">+{v.images.length - 1}</span>
                            )}
                          </>
                        ) : (
                          <div className="w-10 h-10 bg-neutral-100 flex items-center justify-center border border-neutral-200">
                            <ImageIcon className="w-4 h-4 text-neutral-400" />
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex gap-2">
                        <button onClick={() => { setEditing(v); setShowModal(true) }}
                          className="p-2 text-brand-red hover:bg-brand-red/10 transition-colors">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleDelete(v.id)}
                          className="p-2 text-red-500 hover:bg-red-50 transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {showModal && (
        <VehicleModal
          vehicle={editingVehicle}
          userId={userId}
          onClose={() => { setShowModal(false); setEditing(null) }}
          onSuccess={() => { fetchVehicles(); setShowModal(false); setEditing(null) }}
        />
      )}
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════
// USERS TAB
// ═══════════════════════════════════════════════════════════════
function UsersTab() {
  const [users, setUsers] = useState<UserRow[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)

  useEffect(() => { fetchUsers() }, [])

  const fetchUsers = async () => {
    const { data, error } = await supabase.from('users').select('*').order('created_at', { ascending: false })
    if (!error && data) setUsers(data)
    setLoading(false)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this user?')) return
    await supabase.from('users').delete().eq('id', id)
    fetchUsers()
  }

  const updateRole = async (id: string, role: 'admin' | 'agent') => {
    await supabase.from('users').update({ role }).eq('id', id)
    setUsers(prev => prev.map(u => u.id === id ? { ...u, role } : u))
  }

  if (loading) return <TabLoader />

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="font-display font-800 text-2xl text-neutral-900 uppercase">Manage Users</h2>
        <button onClick={() => setShowModal(true)} className="btn-primary gap-2">
          <Plus className="w-4 h-4" /> Add User
        </button>
      </div>

      {users.length === 0 ? <EmptyState message="No users found." /> : (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-neutral-50 border-b border-neutral-200">
                <tr>
                  {['Name', 'Email', 'Role', 'Actions'].map(h => (
                    <th key={h} className="px-5 py-4 text-left text-neutral-500 uppercase tracking-widest"
                      style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.7rem' }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {users.map(u => (
                  <tr key={u.id} className="hover:bg-neutral-50 transition-colors">
                    <td className="px-5 py-4 font-display font-700 text-neutral-900 text-sm uppercase">{u.full_name}</td>
                    <td className="px-5 py-4 text-neutral-500 text-sm font-medium">{u.email}</td>
                    <td className="px-5 py-4">
                      <select value={u.role} onChange={e => updateRole(u.id, e.target.value as 'admin' | 'agent')}
                        className="input-field py-1.5 text-xs w-24"
                        style={{ fontFamily: 'var(--font-display)', fontWeight: 700, textTransform: 'uppercase' }}>
                        <option value="agent">Agent</option>
                        <option value="admin">Admin</option>
                      </select>
                    </td>
                    <td className="px-5 py-4">
                      <button onClick={() => handleDelete(u.id)} className="p-2 text-red-500 hover:bg-red-50 transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {showModal && (
        <UserModal onClose={() => setShowModal(false)} onSuccess={() => { fetchUsers(); setShowModal(false) }} />
      )}
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════
// HERO TAB
// ═══════════════════════════════════════════════════════════════
function HeroTab() {
  const [slides, setSlides] = useState<HeroSlide[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingSlide, setEditing] = useState<any>(null)

  useEffect(() => { fetchSlides() }, [])

  const fetchSlides = async () => {
    const { data, error } = await supabase.from('hero_carousel').select('*').order('order_index', { ascending: true })
    if (!error && data) setSlides(data)
    setLoading(false)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this slide?')) return
    await supabase.from('hero_carousel').delete().eq('id', id)
    fetchSlides()
  }

  const toggleActive = async (id: string, current: boolean) => {
    await supabase.from('hero_carousel').update({ active: !current }).eq('id', id)
    fetchSlides()
  }

  if (loading) return <TabLoader />

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="font-display font-800 text-2xl text-neutral-900 uppercase">Hero Carousel</h2>
        <button onClick={() => { setEditing(null); setShowModal(true) }} className="btn-primary gap-2">
          <Plus className="w-4 h-4" /> Add Slide
        </button>
      </div>

      {slides.length === 0 ? <EmptyState message="No slides yet. Add your first hero slide." /> : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {slides.map(slide => (
            <div key={slide.id} className="card overflow-hidden">
              <div className="relative h-44 bg-neutral-100">
                <img src={slide.image_url} alt={slide.title} className="w-full h-full object-cover" />
                {/* Red left bar */}
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand-red" />
                <div className="absolute top-3 right-3">
                  <span className={slide.active ? 'badge-success' : 'badge-neutral'}>{slide.active ? 'Active' : 'Inactive'}</span>
                </div>
                <div className="absolute top-3 left-4">
                  <span className="badge-neutral">#{slide.order_index}</span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display font-700 text-base text-neutral-900 uppercase mb-1">{slide.title}</h3>
                <p className="text-xs text-neutral-500 font-medium mb-4 line-clamp-2">{slide.subtitle}</p>
                <div className="flex gap-2 flex-wrap">
                  <button onClick={() => toggleActive(slide.id, slide.active)}
                    className={`text-xs px-3 py-1.5 transition-colors border ${slide.active ? 'border-neutral-200 text-neutral-500 hover:text-neutral-900' : 'btn-primary py-1.5 px-3 text-xs'}`}
                    style={slide.active ? { fontFamily: 'var(--font-display)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' } : {}}
                  >
                    {slide.active ? 'Deactivate' : 'Activate'}
                  </button>
                  <button onClick={() => { setEditing(slide); setShowModal(true) }}
                    className="p-2 text-brand-red hover:bg-brand-red/10 transition-colors">
                    <Edit className="w-4 h-4" />
                  </button>
                  <button onClick={() => handleDelete(slide.id)}
                    className="p-2 text-red-500 hover:bg-red-50 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <HeroModal
          slide={editingSlide}
          onClose={() => { setShowModal(false); setEditing(null) }}
          onSuccess={() => { fetchSlides(); setShowModal(false); setEditing(null) }}
        />
      )}
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════
// VEHICLE MODAL
// ═══════════════════════════════════════════════════════════════
function VehicleModal({ vehicle, userId, onClose, onSuccess }: any) {
  const [customMakes, setCustomMakes] = useState<string[]>([])
  const [showCustomMakeInput, setShowCustomMakeInput] = useState(false)
  const [customMakeInput, setCustomMakeInput] = useState('')
  const [savingMake, setSavingMake] = useState(false)

  useEffect(() => {
    supabase.from('custom_makes').select('name').order('name').then(({ data }) => {
      if (data) setCustomMakes(data.map((r: any) => r.name))
    })
    if (vehicle?.make && !MAKES.includes(vehicle.make)) {
      setShowCustomMakeInput(true)
      setCustomMakeInput(vehicle.make)
    }
  }, [])

  const allMakes = [...MAKES.filter((m: string) => m !== 'Other'), ...customMakes, 'Other']

  const handleMakeChange = (val: string) => {
    if (val === 'Other') { setShowCustomMakeInput(true); sf('make', '') }
    else { setShowCustomMakeInput(false); setCustomMakeInput(''); sf('make', val) }
  }

  const handleSaveCustomMake = async () => {
    const trimmed = customMakeInput.trim()
    if (!trimmed) return
    sf('make', trimmed)
    const alreadyExists = [...MAKES, ...customMakes].map((m: string) => m.toLowerCase()).includes(trimmed.toLowerCase())
    if (alreadyExists) return
    setSavingMake(true)
    await supabase.from('custom_makes').insert([{ name: trimmed }])
    setCustomMakes((prev: string[]) => [...prev, trimmed].sort())
    setSavingMake(false)
  }

  const [formData, setFormData] = useState({
    make: vehicle?.make || '', model: vehicle?.model || '',
    year: vehicle?.year || new Date().getFullYear(), price: vehicle?.price || 0,
    mileage: vehicle?.mileage || 0, description: vehicle?.description || '',
    transmission: vehicle?.transmission || 'Automatic', fuel_type: vehicle?.fuel_type || 'Petrol',
    drivetrain: vehicle?.drivetrain || '4x2', color: vehicle?.color || '',
    interior_color: vehicle?.interior_color || '', condition: vehicle?.condition || 'Used',
    body_type: vehicle?.body_type || '', engine_size: vehicle?.engine_size || '',
    doors: vehicle?.doors || 4, seats: vehicle?.seats || 5, cylinders: vehicle?.cylinders || 4,
    airbags: vehicle?.airbags || 0, vin: vehicle?.vin || '', license_plate: vehicle?.license_plate || '',
    registration_date: vehicle?.registration_date || '', warranty: vehicle?.warranty || false,
    warranty_expiry: vehicle?.warranty_expiry || '', service_history: vehicle?.service_history || false,
    status: vehicle?.status || 'available', owners_count: vehicle?.owners_count || 0,
    // KK-specific
    is_non_running: vehicle?.is_non_running || false,
    non_running_reason: vehicle?.non_running_reason || '',
    buy_price: vehicle?.buy_price || '',
    acquired_date: vehicle?.acquired_date || '',
    acquisition_notes: vehicle?.acquisition_notes || '',
  })

  const [features, setFeatures] = useState({
    abs: vehicle?.abs||false, traction_control: vehicle?.traction_control||false,
    stability_control: vehicle?.stability_control||false, hill_assist: vehicle?.hill_assist||false,
    lane_assist: vehicle?.lane_assist||false, blind_spot_monitor: vehicle?.blind_spot_monitor||false,
    rear_cross_traffic: vehicle?.rear_cross_traffic||false, adaptive_cruise: vehicle?.adaptive_cruise||false,
    auto_emergency_brake: vehicle?.auto_emergency_brake||false, alarm_system: vehicle?.alarm_system||false,
    immobilizer: vehicle?.immobilizer||false, central_locking: vehicle?.central_locking||false,
    isofix: vehicle?.isofix||false, aircon: vehicle?.aircon||false,
    climate_control: vehicle?.climate_control||false, rear_ac: vehicle?.rear_ac||false,
    cruise_control: vehicle?.cruise_control||false, power_steering: vehicle?.power_steering||false,
    electric_seats: vehicle?.electric_seats||false, memory_seats: vehicle?.memory_seats||false,
    heated_seats: vehicle?.heated_seats||false, leather_seats: vehicle?.leather_seats||false,
    bluetooth: vehicle?.bluetooth||false, usb_port: vehicle?.usb_port||false,
    aux_input: vehicle?.aux_input||false, touchscreen: vehicle?.touchscreen||false,
    navigation: vehicle?.navigation||false, multimedia_system: vehicle?.multimedia_system||false,
    apple_carplay: vehicle?.apple_carplay||false, android_auto: vehicle?.android_auto||false,
    reverse_camera: vehicle?.reverse_camera||false, parking_sensors: vehicle?.parking_sensors||false,
    electric_windows: vehicle?.electric_windows||false, electric_mirrors: vehicle?.electric_mirrors||false,
    keyless_entry: vehicle?.keyless_entry||false, keyless_start: vehicle?.keyless_start||false,
    sunroof: vehicle?.sunroof||false, panoramic_roof: vehicle?.panoramic_roof||false,
    paddle_shifters: vehicle?.paddle_shifters||false, sport_mode: vehicle?.sport_mode||false,
    eco_mode: vehicle?.eco_mode||false, alloy_wheels: vehicle?.alloy_wheels||false,
    fog_lights: vehicle?.fog_lights||false, xenon_lights: vehicle?.xenon_lights||false,
    led_lights: vehicle?.led_lights||false, daytime_running_lights: vehicle?.daytime_running_lights||false,
    tow_bar: vehicle?.tow_bar||false, roof_rails: vehicle?.roof_rails||false,
    warranty_remaining: vehicle?.warranty_remaining||false,
  })

  const [uploadedImages, setUploadedImages] = useState<string[]>(vehicle?.images || [])
  const [uploading, setUploading] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const fd = formData
  const sf = (k: string, v: any) => setFormData(p => ({ ...p, [k]: v }))

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.length) return
    setUploading(true)
    try {
      const urls = await uploadMultipleToCloudinary(e.target.files)
      setUploadedImages(p => [...p, ...urls])
    } catch { alert('Image upload failed.') }
    setUploading(false)
  }

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault()
    if (!uploadedImages.length) { alert('Please upload at least one image'); return }
    setSubmitting(true)
    const data = {
      ...formData, ...features, images: uploadedImages,
      price:        parseFloat(String(fd.price)) || 0,
      mileage:      parseFloat(String(fd.mileage)) || 0,
      year:         parseInt(String(fd.year)) || new Date().getFullYear(),
      doors:        parseInt(String(fd.doors)) || 4,
      seats:        parseInt(String(fd.seats)) || 5,
      cylinders:    parseInt(String(fd.cylinders)) || 4,
      airbags:      parseInt(String(fd.airbags)) || 0,
      owners_count: parseInt(String(fd.owners_count)) || 0,
      buy_price:    fd.buy_price ? parseFloat(String(fd.buy_price)) : null,
      engine_size:       fd.engine_size       || null,
      warranty_expiry:   fd.warranty_expiry   || null,
      registration_date: fd.registration_date || null,
      acquired_date:     fd.acquired_date     || null,
      vin:               fd.vin               || null,
      license_plate:     fd.license_plate     || null,
      interior_color:    fd.interior_color    || null,
      non_running_reason: fd.non_running_reason || null,
      acquisition_notes:  fd.acquisition_notes  || null,
      created_by: userId,
    }
    const { error } = vehicle
      ? await supabase.from('vehicles').update(data).eq('id', vehicle.id)
      : await supabase.from('vehicles').insert([data])
    if (!error) onSuccess()
    else { alert('Error: ' + error.message); console.error(error) }
    setSubmitting(false)
  }

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
      <div className="bg-white border border-neutral-200 max-w-6xl w-full max-h-[90vh] flex flex-col shadow-2xl">
        {/* Red top bar */}
        <div className="h-1 bg-brand-red flex-shrink-0" />
        {/* Header */}
        <div className="px-6 py-5 border-b border-neutral-200 flex-shrink-0 flex justify-between items-center">
          <h2 className="font-display font-800 text-xl text-neutral-900 uppercase">
            {vehicle ? 'Edit Vehicle' : 'Add New Vehicle'}
          </h2>
          <button onClick={onClose} className="text-neutral-400 hover:text-neutral-900 p-1 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto flex-1 px-6 py-6">
          <form onSubmit={handleSubmit} className="space-y-8">

            {/* Images */}
            <FormSection title="Vehicle Images *">
              {uploadedImages.length > 0 && (
                <div className="grid grid-cols-3 md:grid-cols-5 gap-2 mb-4">
                  {uploadedImages.map((url, i) => (
                    <div key={i} className="relative group">
                      <img src={url} alt="" className="w-full h-24 object-cover border border-neutral-200" />
                      <button type="button" onClick={() => setUploadedImages(p => p.filter((_, j) => j !== i))}
                        className="absolute top-1 right-1 bg-brand-red text-white w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <X className="w-3 h-3" />
                      </button>
                      {i === 0 && <div className="absolute bottom-1 left-1 bg-brand-red text-white px-1.5 py-0.5 text-[10px] font-display font-700 uppercase">Main</div>}
                    </div>
                  ))}
                </div>
              )}
              <div className={`border-2 border-dashed transition-colors ${uploading ? 'border-brand-red bg-brand-red/3' : 'border-neutral-200 hover:border-brand-red/40'}`}>
                <input type="file" multiple accept="image/*" onChange={handleImageUpload} className="hidden" id="img-upload" disabled={uploading} />
                <label htmlFor="img-upload" className="cursor-pointer flex flex-col items-center py-8">
                  {uploading
                    ? <><Loader2 className="w-8 h-8 text-brand-red animate-spin mb-2" /><span className="text-sm text-neutral-500 font-medium">Uploading...</span></>
                    : <><Upload className="w-8 h-8 mx-auto text-neutral-400 mb-2" /><div className="text-sm font-display font-700 text-neutral-500 uppercase">Click to upload images</div><div className="text-xs text-neutral-400 mt-1">PNG, JPG, WEBP · First image becomes main photo</div></>
                  }
                </label>
              </div>
            </FormSection>

            {/* KK-specific: Non-Running */}
            <FormSection title="Vehicle Condition — KK Internal">
              <div className="space-y-4">
                <CheckboxField label="This vehicle is non-running" checked={fd.is_non_running} onChange={v => sf('is_non_running', v)} />
                {fd.is_non_running && (
                  <Field label="Reason / Known Issues">
                    <textarea value={fd.non_running_reason} onChange={e => sf('non_running_reason', e.target.value)} rows={2} className="input-field resize-none" placeholder="Engine fault, accident damage, etc." />
                  </Field>
                )}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-neutral-100">
                  <Field label="KK Buy Price (ZAR) — Internal">
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 text-sm font-medium">R</span>
                      <input type="number" value={fd.buy_price} onChange={e => sf('buy_price', e.target.value)} className="input-field pl-7" placeholder="0" />
                    </div>
                  </Field>
                  <Field label="Acquired Date">
                    <input type="date" value={fd.acquired_date} onChange={e => sf('acquired_date', e.target.value)} className="input-field" />
                  </Field>
                  <Field label="Acquisition Notes">
                    <input value={fd.acquisition_notes} onChange={e => sf('acquisition_notes', e.target.value)} className="input-field" placeholder="Source, notes..." />
                  </Field>
                </div>
              </div>
            </FormSection>

            {/* Basic Info */}
            <FormSection title="Basic Information">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Field label="Make *">
                  <select value={showCustomMakeInput ? 'Other' : fd.make} onChange={e => handleMakeChange(e.target.value)} required={!showCustomMakeInput} className="input-field">
                    <option value="">Select make</option>
                    {allMakes.map((m: string) => <option key={m}>{m}</option>)}
                  </select>
                  {showCustomMakeInput && (
                    <div className="mt-2 flex gap-2">
                      <input value={customMakeInput} onChange={e => { setCustomMakeInput(e.target.value); sf('make', e.target.value.trim()) }}
                        className="input-field flex-1" placeholder="e.g. Subaru" autoFocus required />
                      <button type="button" onClick={handleSaveCustomMake} disabled={savingMake || !customMakeInput.trim()}
                        className="btn-primary px-3 py-2 text-xs gap-1.5 disabled:opacity-50 whitespace-nowrap">
                        {savingMake ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Plus className="w-3.5 h-3.5" />} Save
                      </button>
                    </div>
                  )}
                </Field>
                <Field label="Model *">
                  <input value={fd.model} onChange={e => sf('model', e.target.value)} required className="input-field" placeholder="Hilux" />
                </Field>
                <Field label="Year *">
                  <input type="number" value={fd.year} onChange={e => sf('year', e.target.value)} required className="input-field" min="1900" max={new Date().getFullYear() + 1} />
                </Field>
                <Field label="Body Type *">
                  <select value={fd.body_type} onChange={e => sf('body_type', e.target.value)} required className="input-field">
                    <option value="">Select type</option>
                    {BODY_TYPES.map(t => <option key={t}>{t}</option>)}
                  </select>
                </Field>
                <Field label="Condition">
                  <select value={fd.condition} onChange={e => sf('condition', e.target.value)} className="input-field">
                    <option>New</option><option>Used</option><option>Demo</option>
                  </select>
                </Field>
                <Field label="Status">
                  <select value={fd.status} onChange={e => sf('status', e.target.value)} className="input-field">
                    <option value="available">Available</option>
                    <option value="sold">Sold</option>
                    <option value="reserved">Reserved</option>
                  </select>
                </Field>
              </div>
            </FormSection>

            {/* Pricing */}
            <FormSection title="Pricing & Mileage">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Field label="Asking Price (ZAR) *">
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 text-sm font-medium">R</span>
                    <input type="number" value={fd.price} onChange={e => sf('price', e.target.value)} required className="input-field pl-7" />
                  </div>
                </Field>
                <Field label="Mileage (km) *">
                  <input type="number" value={fd.mileage} onChange={e => sf('mileage', e.target.value)} required className="input-field" />
                </Field>
              </div>
            </FormSection>

            {/* Technical */}
            <FormSection title="Technical Specifications">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Field label="Transmission">
                  <select value={fd.transmission} onChange={e => sf('transmission', e.target.value)} className="input-field">
                    {TRANSMISSIONS.map(t => <option key={t}>{t}</option>)}
                  </select>
                </Field>
                <Field label="Fuel Type">
                  <select value={fd.fuel_type} onChange={e => sf('fuel_type', e.target.value)} className="input-field">
                    {FUEL_TYPES.map(f => <option key={f}>{f}</option>)}
                  </select>
                </Field>
                <Field label="Drivetrain">
                  <select value={fd.drivetrain} onChange={e => sf('drivetrain', e.target.value)} className="input-field">
                    <option value="4x2">4x2 (2WD)</option>
                    <option value="4x4">4x4 (4WD)</option>
                    <option value="AWD">AWD</option>
                  </select>
                </Field>
                <Field label="Engine Size (L)">
                  <input value={fd.engine_size} onChange={e => sf('engine_size', e.target.value)} className="input-field" placeholder="2.8" />
                </Field>
                <Field label="Cylinders">
                  <input type="number" value={fd.cylinders} onChange={e => sf('cylinders', e.target.value)} className="input-field" min="2" max="12" />
                </Field>
                <Field label="Doors">
                  <input type="number" value={fd.doors} onChange={e => sf('doors', e.target.value)} required className="input-field" min="2" max="5" />
                </Field>
                <Field label="Seats">
                  <input type="number" value={fd.seats} onChange={e => sf('seats', e.target.value)} required className="input-field" min="2" max="9" />
                </Field>
                <Field label="Airbags">
                  <input type="number" value={fd.airbags} onChange={e => sf('airbags', e.target.value)} className="input-field" min="0" max="12" />
                </Field>
              </div>
            </FormSection>

            {/* Colours */}
            <FormSection title="Colours">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Field label="Exterior Colour *">
                  <select value={fd.color} onChange={e => sf('color', e.target.value)} required className="input-field">
                    <option value="">Select colour</option>
                    {COLORS.map(c => <option key={c}>{c}</option>)}
                  </select>
                </Field>
                <Field label="Interior Colour">
                  <select value={fd.interior_color} onChange={e => sf('interior_color', e.target.value)} className="input-field">
                    <option value="">Select colour</option>
                    {COLORS.map(c => <option key={c}>{c}</option>)}
                  </select>
                </Field>
              </div>
            </FormSection>

            {/* Identification */}
            <FormSection title="Vehicle Identification">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Field label="VIN Number">
                  <input value={fd.vin} onChange={e => sf('vin', e.target.value)} className="input-field font-mono" placeholder="1HGBH41JXMN109186" />
                </Field>
                <Field label="License Plate">
                  <input value={fd.license_plate} onChange={e => sf('license_plate', e.target.value)} className="input-field font-mono" placeholder="ABC 123 MP" />
                </Field>
                <Field label="Registration Date">
                  <input type="date" value={fd.registration_date} onChange={e => sf('registration_date', e.target.value)} className="input-field" />
                </Field>
              </div>
            </FormSection>

            {/* History */}
            <FormSection title="Warranty & Service History">
              <div className="space-y-4">
                <Field label="Previous Owners">
                  <input type="number" value={fd.owners_count} onChange={e => sf('owners_count', e.target.value)} className="input-field w-32" min="0" max="10" />
                </Field>
                <div className="flex flex-col gap-3">
                  <CheckboxField label="Warranty Available" checked={fd.warranty} onChange={v => sf('warranty', v)} />
                  {fd.warranty && (
                    <Field label="Warranty Expiry">
                      <input type="date" value={fd.warranty_expiry} onChange={e => sf('warranty_expiry', e.target.value)} className="input-field max-w-xs" />
                    </Field>
                  )}
                  <CheckboxField label="Factory Warranty Remaining" checked={features.warranty_remaining} onChange={v => setFeatures(p => ({ ...p, warranty_remaining: v }))} />
                  <CheckboxField label="Full Service History" checked={fd.service_history} onChange={v => sf('service_history', v)} />
                </div>
              </div>
            </FormSection>

            {/* Description */}
            <FormSection title="Description *">
              <textarea value={fd.description} onChange={e => sf('description', e.target.value)} required rows={5} className="input-field resize-none" placeholder="Describe the vehicle condition, notable features..." />
            </FormSection>

            {/* Features */}
            <FormSection title="Features & Equipment">
              <div className="space-y-4">
                {Object.entries(FEATURE_CATEGORIES).map(([catKey, cat]) => (
                  <div key={catKey} className="border border-neutral-200 p-4">
                    <h4 className="font-display font-700 text-sm text-neutral-900 uppercase tracking-wide mb-3 flex items-center gap-2">
                      <span className="w-1 h-4 bg-brand-red inline-block" />
                      {cat.title}
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                      {cat.features.map(f => (
                        <label key={f.key} className="flex items-center gap-2 p-1.5 hover:bg-neutral-50 cursor-pointer transition-colors">
                          <input type="checkbox"
                            checked={features[f.key as keyof typeof features] as boolean}
                            onChange={e => setFeatures(p => ({ ...p, [f.key]: e.target.checked }))}
                            className="w-4 h-4 accent-brand-red" />
                          <span className="text-xs text-neutral-600 font-medium">{f.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </FormSection>
          </form>
        </div>

        {/* Footer */}
        <div className="px-6 py-5 border-t border-neutral-200 flex-shrink-0 bg-neutral-50 flex items-center gap-3 flex-wrap">
          <button onClick={handleSubmit} disabled={submitting || uploading}
            className="btn-primary disabled:opacity-50 gap-2">
            {submitting ? <><Loader2 className="w-4 h-4 animate-spin" />Saving...</> : <><Check className="w-4 h-4" />{vehicle ? 'Update Vehicle' : 'Add Vehicle'}</>}
          </button>
          <button onClick={onClose} disabled={submitting || uploading} className="btn-outline-dark disabled:opacity-50">Cancel</button>
          <span className="text-xs text-neutral-400 font-medium ml-auto">* Required · Images via Cloudinary</span>
        </div>
      </div>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════
// USER MODAL
// ═══════════════════════════════════════════════════════════════
function UserModal({ onClose, onSuccess }: any) {
  const [formData, setFormData] = useState({ email: '', password: '', full_name: '', role: 'agent' as 'admin' | 'agent' })
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    const { data: authData, error: authError } = await supabase.auth.signUp({ email: formData.email, password: formData.password })
    if (authError) { alert(authError.message); setSubmitting(false); return }
    if (authData.user) {
      const { error } = await supabase.from('users').insert([{ id: authData.user.id, email: formData.email, full_name: formData.full_name, role: formData.role }])
      if (!error) onSuccess()
      else alert(error.message)
    }
    setSubmitting(false)
  }

  return (
    <ModalShell title="Add User" onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-5">
        <Field label="Full Name *">
          <input value={formData.full_name} onChange={e => setFormData(p => ({ ...p, full_name: e.target.value }))} required className="input-field" placeholder="Jane Doe" />
        </Field>
        <Field label="Email *">
          <input type="email" value={formData.email} onChange={e => setFormData(p => ({ ...p, email: e.target.value }))} required className="input-field" />
        </Field>
        <Field label="Password *">
          <input type="password" value={formData.password} onChange={e => setFormData(p => ({ ...p, password: e.target.value }))} required className="input-field" minLength={6} placeholder="••••••••" />
        </Field>
        <Field label="Role">
          <select value={formData.role} onChange={e => setFormData(p => ({ ...p, role: e.target.value as any }))} className="input-field">
            <option value="agent">Agent</option>
            <option value="admin">Admin</option>
          </select>
        </Field>
        <div className="flex gap-3 pt-2">
          <button type="submit" disabled={submitting} className="btn-primary disabled:opacity-50">{submitting ? 'Creating...' : 'Create User'}</button>
          <button type="button" onClick={onClose} className="btn-outline-dark">Cancel</button>
        </div>
      </form>
    </ModalShell>
  )
}

// ═══════════════════════════════════════════════════════════════
// HERO MODAL
// ═══════════════════════════════════════════════════════════════
function HeroModal({ slide, onClose, onSuccess }: any) {
  const [formData, setFormData] = useState({
    title: slide?.title || '', subtitle: slide?.subtitle || '',
    image_url: slide?.image_url || '', order_index: slide?.order_index || 0, active: slide?.active ?? true,
  })
  const [uploading, setUploading] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.length) return
    setUploading(true)
    try {
      const urls = await uploadMultipleToCloudinary(e.target.files)
      if (urls.length) setFormData(p => ({ ...p, image_url: urls[0] }))
    } catch { alert('Upload failed') }
    setUploading(false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.image_url) { alert('Please upload an image'); return }
    setSubmitting(true)
    const { error } = slide
      ? await supabase.from('hero_carousel').update(formData).eq('id', slide.id)
      : await supabase.from('hero_carousel').insert([formData])
    if (!error) onSuccess()
    else alert('Error: ' + error.message)
    setSubmitting(false)
  }

  return (
    <ModalShell title={slide ? 'Edit Slide' : 'Add Slide'} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="border border-neutral-200 p-4">
          <div className="font-display font-700 text-sm text-neutral-900 uppercase mb-3">Hero Image *</div>
          {formData.image_url ? (
            <div className="relative group">
              <img src={formData.image_url} alt="" className="w-full h-48 object-cover border border-neutral-200" />
              <button type="button" onClick={() => setFormData(p => ({ ...p, image_url: '' }))}
                className="absolute top-2 right-2 bg-brand-red text-white w-8 h-8 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className={`border-2 border-dashed transition-colors ${uploading ? 'border-brand-red bg-brand-red/3' : 'border-neutral-200 hover:border-brand-red/40'}`}>
              <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" id="hero-upload" disabled={uploading} />
              <label htmlFor="hero-upload" className="cursor-pointer flex flex-col items-center py-8">
                {uploading ? <Loader2 className="w-8 h-8 mx-auto text-brand-red animate-spin" />
                  : <><Upload className="w-8 h-8 mx-auto text-neutral-400 mb-2" /><div className="text-sm font-display font-700 text-neutral-500 uppercase">Upload · 1920×1080 recommended</div></>
                }
              </label>
            </div>
          )}
        </div>
        <Field label="Title *">
          <input value={formData.title} onChange={e => setFormData(p => ({ ...p, title: e.target.value }))} required className="input-field" placeholder="We Buy. We Sell. We Deal." />
        </Field>
        <Field label="Subtitle *">
          <textarea value={formData.subtitle} onChange={e => setFormData(p => ({ ...p, subtitle: e.target.value }))} required rows={2} className="input-field resize-none" />
        </Field>
        <Field label="Display Order">
          <input type="number" value={formData.order_index} onChange={e => setFormData(p => ({ ...p, order_index: parseInt(e.target.value) || 0 }))} className="input-field w-28" min="0" />
        </Field>
        <CheckboxField label="Active (show on homepage)" checked={formData.active} onChange={v => setFormData(p => ({ ...p, active: v }))} />
        <div className="flex gap-3 pt-2">
          <button type="submit" disabled={submitting || uploading} className="btn-primary disabled:opacity-50 gap-2">
            {submitting ? <><Loader2 className="w-4 h-4 animate-spin" />Saving...</> : <><Check className="w-4 h-4" />{slide ? 'Update' : 'Add Slide'}</>}
          </button>
          <button type="button" onClick={onClose} disabled={submitting || uploading} className="btn-outline-dark disabled:opacity-50">Cancel</button>
        </div>
      </form>
    </ModalShell>
  )
}

// ═══════════════════════════════════════════════════════════════
// SHARED MICRO-COMPONENTS
// ═══════════════════════════════════════════════════════════════
function ModalShell({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
      <div className="bg-white border border-neutral-200 max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="h-1 bg-brand-red" />
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="font-display font-800 text-xl text-neutral-900 uppercase">{title}</h2>
            <button onClick={onClose} className="text-neutral-400 hover:text-neutral-900 p-1 transition-colors"><X className="w-5 h-5" /></button>
          </div>
          {children}
        </div>
      </div>
    </div>
  )
}

function FormSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="font-display font-800 text-sm text-neutral-900 uppercase tracking-wide mb-4 pb-2 border-b border-brand-red/20 flex items-center gap-2">
        <span className="w-1 h-4 bg-brand-red inline-block" />
        {title}
      </h3>
      {children}
    </div>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <FLabel>{label}</FLabel>
      {children}
    </div>
  )
}

function CheckboxField({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex items-center gap-3 cursor-pointer group">
      <input type="checkbox" checked={checked} onChange={e => onChange(e.target.checked)} className="w-4 h-4 accent-brand-red" />
      <span className="text-sm text-neutral-600 font-medium group-hover:text-neutral-900 transition-colors">{label}</span>
    </label>
  )
}