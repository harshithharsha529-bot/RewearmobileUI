import { useRef, useState, type FormEvent, type ReactNode } from 'react'

const icons = {
  loop: <><path d="M20 8A8 8 0 0 0 6 5L3 8m0-5v5h5m-4 8a8 8 0 0 0 14 3l3-3m0 5v-5h-5"/><path d="M9 14c0-3 2-5 6-5 0 4-2 6-5 6m-1 1 4-4"/></>,
  search: <><circle cx="10.8" cy="10.8" r="6.3"/><path d="m16 16 4 4"/></>,
  heart: <path d="M20.8 8.8c0 4.3-8.8 9.5-8.8 9.5S3.2 13.1 3.2 8.8a4.5 4.5 0 0 1 8.8-1 4.5 4.5 0 0 1 8.8 1Z"/>,
  chat: <path d="M20.5 11.2a8.5 8.5 0 0 1-8.5 8.5 8 8 0 0 1-3.8-.9l-4.7 1.4 1.4-4.4a8.5 8.5 0 1 1 15.6-4.6Z"/>,
  user: <><circle cx="12" cy="8" r="3.3"/><path d="M5 20v-2a7 7 0 0 1 14 0v2"/></>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
  back: <path d="M20 12H5m6-6-6 6 6 6"/>,
  spark: <><path d="M11 3c0 5-3 8-8 8 5 0 8 3 8 8 0-5 3-8 8-8-5 0-8-3-8-8Z"/><path d="M19 3v5m-2.5-2.5h5"/></>,
  grid: <><rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/></>,
  shirt: <path d="m8 4-5 3 2 5 3-1v9h8v-9l3 1 2-5-5-3a4 4 0 0 1-8 0Z"/>,
  pants: <path d="M7 3h10l2 18h-5l-2-12-2 12H5L7 3Zm0 4h10"/>,
  dress: <path d="m8 3 4 3 4-3 1 4-2 4 5 9H4l5-9-2-4 1-4Zm1 8h6"/>,
  shoe: <path d="m3 13 4 1 3-7 4 1 2 5 4 2c1 .5 1 1.5 1 3H3v-5Zm0 2v3m11-7 2-1"/>,
  bag: <><rect x="4" y="8" width="16" height="13" rx="2"/><path d="M8 9V6a4 4 0 0 1 8 0v3"/></>,
  glasses: <><circle cx="6.5" cy="13" r="4"/><circle cx="17.5" cy="13" r="4"/><path d="M10.5 13c.8-1 2.2-1 3 0"/></>,
  plus: <path d="M12 5v14M5 12h14"/>,
  filter: <><path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2" fill="var(--color-paper)"/><circle cx="15" cy="17" r="2" fill="var(--color-paper)"/></>,
  image: <><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8" cy="9" r="1"/><path d="m4 17 5-5 3 3 3-4 5 6"/></>,
  shield: <><path d="M12 3 4 6v5c0 5 3 8 8 10 5-2 8-5 8-10V6l-8-3Z"/><path d="m8.5 12 2.3 2.3 4.7-4.7"/></>,
  truck: <><path d="M3 6h11v11H3zM14 10h4l3 4v3h-7"/><circle cx="7" cy="18" r="2" fill="var(--color-paper)"/><circle cx="18" cy="18" r="2" fill="var(--color-paper)"/></>,
  check: <path d="m5 12 4 4L19 6"/>,
  send: <path d="m3 4 18 8-18 8 4-8-4-8Zm4 8h14"/>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  star: <path d="m12 3 2.7 5.7 6.3.9-4.5 4.4 1.1 6.3-5.6-3-5.6 3 1.1-6.3L3 9.6l6.3-.9L12 3Z"/>,
}

function Icon({ name, size = 22, filled = false }: { name: keyof typeof icons; size?: number; filled?: boolean }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">{icons[name]}</svg>
}

const categories = [
  { name: 'All Items', icon: 'grid' }, { name: 'Clothing', icon: 'shirt' }, { name: 'Bottoms', icon: 'pants' },
  { name: 'Dresses', icon: 'dress' }, { name: 'Shoes', icon: 'shoe' }, { name: 'Bags', icon: 'bag' }, { name: 'Accessories', icon: 'glasses' },
] as const
const sizes = ['XS', 'S', 'M', 'L', 'XL', 'US 7', 'US 8', 'US 9', 'One Size']
const conditions = ['Like New', 'Good', 'Used']
type Product = {
  id: number; name: string; brand: string; category: string; size: string; condition: string; price: number;
  original?: number; photos: string[]; seller: string; description: string; own?: boolean
}
const asset = (name: string) => `/rewear/${name}.webp`
const initial: Product[] = [
  { id: 1, name: 'Vintage Denim Jacket', brand: "Levi’s", category: 'Clothing', size: 'M', condition: 'Like New', price: 42, original: 85, photos: [asset('denim')], seller: 'Maya Chen', description: 'A classic washed blue trucker with an easy, slightly oversized fit. Worn a handful of times and kept in great shape, with no visible stains or tears.' },
  { id: 2, name: 'The Everyday Shoulder Bag', brand: 'Mango', category: 'Bags', size: 'One Size', condition: 'Good', price: 28, original: 59, photos: [asset('bag')], seller: 'Nina Patel', description: 'A compact black shoulder bag with a curved strap and enough room for your daily essentials. Light wear on the hardware; lining is clean.' },
  { id: 3, name: 'Retro Court Sneakers', brand: 'Adidas', category: 'Shoes', size: 'US 7', condition: 'Like New', price: 55, original: 95, photos: [asset('sneakers')], seller: 'Jamie Reed', description: 'Cream low-tops with a warm gum sole. Only worn indoors; the uppers and soles show very little wear.' },
  { id: 4, name: 'Chunky Knit Sweater', brand: 'H&M', category: 'Clothing', size: 'S', condition: 'Good', price: 24, original: 45, photos: [asset('knit')], seller: 'Lena Brooks', description: 'A soft ivory knit with a relaxed fit and ribbed cuffs. There is some light pilling from normal wear.' },
  { id: 5, name: 'Sage Linen Midi Dress', brand: 'Everlane', category: 'Dresses', size: 'M', condition: 'Like New', price: 38, original: 78, photos: [asset('dress')], seller: 'Maya Chen', description: 'An airy sage dress with a softly gathered waist. Worn once and freshly cleaned.' },
  { id: 6, name: 'Tortoiseshell Cat-Eye Sunglasses', brand: 'Le Specs', category: 'Accessories', size: 'One Size', condition: 'Good', price: 19, original: 49, photos: [asset('glasses')], seller: 'Nina Patel', description: 'Glossy tortoiseshell frames with only minor signs of wear. Includes a soft pouch.' },
  { id: 7, name: 'Relaxed Tailored Blazer', brand: 'Zara', category: 'Clothing', size: 'L', condition: 'Like New', price: 46, original: 89, photos: [asset('blazer')], seller: 'Lena Brooks', description: 'A sand-colored blazer with a relaxed, structured cut. No marks or alterations.' },
  { id: 8, name: 'Classic Straight Jeans', brand: 'Madewell', category: 'Bottoms', size: 'M', condition: 'Used', price: 26, original: 92, photos: [asset('jeans')], seller: 'Jamie Reed', description: 'Mid-wash straight jeans with comfortable, broken-in denim. Some fading around the knees.' },
]
const money = (amount: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: Number.isInteger(amount) ? 0 : 2 }).format(amount)
const dateFrom = (offset: number, from = Date.now()) => {
  const date = new Date(from)
  date.setDate(date.getDate() + offset)
  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
}
const primary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-moss px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#263e2e]'
const secondary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-line bg-white px-5 py-2.5 text-sm font-semibold text-moss hover:bg-sage'
const field = 'min-h-11 w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm text-ink'
const iconButton = 'relative inline-flex size-11 shrink-0 items-center justify-center rounded-full text-moss hover:bg-sage'
const sectionTitle = 'font-display text-[30px] leading-tight font-semibold sm:text-[36px]'
type View = 'home' | 'browse' | 'detail' | 'sell' | 'chat' | 'saved' | 'orders' | 'checkout'
type Sort = 'featured' | 'new' | 'low' | 'high'
type Message = { from: 'seller' | 'you'; text: string; offer?: number; status?: 'accepted' | 'declined' }
type Order = { item: Product; amount: number; time: number; id: string; progress: number[] }

function Photo({ src, alt, className = '' }: { src?: string; alt: string; className?: string }) {
  return <div className={`relative isolate overflow-hidden bg-[#eae5da] ${className}`}>
    <div className="absolute inset-0 grid place-items-center text-moss" aria-hidden="true"><Icon name="image" size={30}/></div>
    {src && <img key={src} src={src} alt={alt} className="relative size-full object-cover" onError={event => { event.currentTarget.hidden = true }} />}
  </div>
}

function ProductCard({ item, saved, onSave, onOpen }: { item: Product; saved: boolean; onSave: () => void; onOpen: () => void }) {
  return <article className="relative min-w-0">
    <button type="button" onClick={onOpen} className="group block w-full min-w-0 rounded-xl text-left">
      <div className="relative overflow-hidden rounded-xl">
        <Photo src={item.photos[0]} alt={item.name} className="aspect-[1.04] transition-transform duration-300 group-hover:scale-[1.035]"/>
        <span className="absolute top-3 left-3 rounded-full bg-paper px-2.5 py-1 text-xs font-bold text-moss">{item.condition}</span>
      </div>
      <div className="pt-3">
        <p className="text-sm text-muted">{item.brand} <span aria-hidden="true">·</span> {item.size}</p>
        <h3 className="mt-0.5 text-[15px] font-bold leading-snug">{item.name}</h3>
        <p className="mt-1 flex flex-wrap items-center gap-x-2 text-sm"><span className="font-bold text-moss">{money(item.price)}</span>{item.original && <span className="text-muted line-through">{money(item.original)}</span>}{item.original && <span className="rounded-full bg-sage px-2 py-0.5 text-xs font-bold text-leaf">{Math.round(100 * (1 - item.price / item.original))}% off</span>}</p>
      </div>
    </button>
    <button className={`${iconButton} absolute top-2 right-2 bg-paper shadow-sm`} onClick={onSave} aria-label={`${saved ? 'Remove from' : 'Add to'} wishlist: ${item.name}`} aria-pressed={saved}><Icon name="heart" size={19} filled={saved}/></button>
  </article>
}

function Empty({ icon, title, detail, action }: { icon: keyof typeof icons; title: string; detail: string; action?: ReactNode }) {
  return <div className="grid justify-items-center gap-3 rounded-2xl border border-line bg-white px-5 py-12 text-center"><span className="grid size-12 place-items-center rounded-full bg-sage text-moss"><Icon name={icon}/></span><h2 className="font-display text-2xl font-semibold">{title}</h2><p className="max-w-sm text-sm text-muted">{detail}</p>{action}</div>
}

function SellForm({ onPublish }: { onPublish: (item: Product) => void }) {
  const [photos, setPhotos] = useState<string[]>([])
  const [error, setError] = useState('')
  const select = (name: string, options: readonly string[]) => <select name={name} defaultValue="" required className={field}><option value="" disabled>Select {name.toLowerCase()}</option>{options.map(option => <option key={option}>{option}</option>)}</select>
  function publish(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!photos.length) { setError('Add at least one product photo.'); return }
    const data = new FormData(event.currentTarget)
    const get = (key: string) => String(data.get(key) ?? '').trim()
    if (!get('name') || !get('brand') || !get('description')) { setError('Enter a product name, brand, and description.'); return }
    onPublish({ id: Date.now(), name: get('name'), brand: get('brand'), description: get('description'), category: get('category'), size: get('size'), condition: get('condition'), price: Number(get('price')), photos, seller: 'You', own: true })
  }
  return <form onSubmit={publish} className="grid gap-5 rounded-2xl border border-line bg-white p-5 sm:p-7">
    <div><h2 className="mb-2 font-semibold">Product photos</h2>
      <label className="relative flex min-h-28 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-[#a8b2a4] bg-sage px-3 text-center text-moss focus-within:outline-2 focus-within:outline-offset-2">
        <Icon name="image"/><span className="text-sm font-bold">Choose photos</span><span className="text-sm">Up to 4 images, 8 MB each</span>
        <input className="absolute inset-0 size-full cursor-pointer opacity-0" type="file" accept="image/*" multiple aria-label="Choose product photos" onChange={event => {
          const files = Array.from(event.target.files ?? [])
          const valid = files.filter(file => file.type.startsWith('image/') && file.size <= 8 * 1024 * 1024)
          setError(valid.length !== files.length ? 'Only image files up to 8 MB were added.' : photos.length + valid.length > 4 ? 'You can add up to four photos.' : '')
          setPhotos([...photos, ...valid.slice(0, Math.max(0, 4 - photos.length)).map(file => URL.createObjectURL(file))])
          event.target.value = ''
        }}/>
      </label>
      {!!photos.length && <div className="mt-3 grid grid-cols-4 gap-2">{photos.map((photo, i) => <div key={photo} className="relative"><Photo src={photo} alt={`Upload ${i + 1}`} className="aspect-square rounded-lg"/><button type="button" className={`${iconButton} absolute top-0 right-0 bg-paper`} aria-label={`Remove photo ${i + 1}`} onClick={() => { URL.revokeObjectURL(photo); setPhotos(photos.filter(p => p !== photo)) }}><Icon name="close" size={16}/></button></div>)}</div>}
    </div>
    <div className="grid gap-4 sm:grid-cols-2">
      <label className="grid gap-1.5 text-sm font-semibold">Product name<input name="name" required maxLength={75} placeholder="e.g. Vintage denim jacket" className={field}/></label>
      <label className="grid gap-1.5 text-sm font-semibold">Brand<input name="brand" required maxLength={45} placeholder="e.g. Levi’s" className={field}/></label>
      <label className="grid gap-1.5 text-sm font-semibold">Category{select('category', categories.slice(1).map(category => category.name))}</label>
      <label className="grid gap-1.5 text-sm font-semibold">Size{select('size', sizes)}</label>
      <label className="grid gap-1.5 text-sm font-semibold">Condition{select('condition', conditions)}</label>
      <label className="grid gap-1.5 text-sm font-semibold">Selling price ($)<input name="price" required type="number" min="1" max="10000" step=".01" placeholder="0.00" className={field}/></label>
    </div>
    <label className="grid gap-1.5 text-sm font-semibold">Description<textarea name="description" required maxLength={600} rows={3} className={field} placeholder="Tell buyers about the fit, materials, and any signs of wear." /></label>
    {error && <p role="alert" className="text-sm text-[#982c27]">{error}</p>}
    <button type="submit" className={`${primary} justify-self-start`}>Publish listing <Icon name="arrow" size={17}/></button>
  </form>
}

export default function App() {
  const [view, setView] = useState<View>('home')
  const [products, setProducts] = useState(initial)
  const [saved, setSaved] = useState<number[]>([])
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All Items')
  const [size, setSize] = useState('')
  const [budget, setBudget] = useState('')
  const [sort, setSort] = useState<Sort>('featured')
  const [filters, setFilters] = useState(false)
  const [active, setActive] = useState(initial[0].id)
  const [gallery, setGallery] = useState(0)
  const [detailBack, setDetailBack] = useState<View>('home')
  const [notice, setNotice] = useState('')
  const [orders, setOrders] = useState<Order[]>([])
  const [orderId, setOrderId] = useState('')
  const [conversation, setConversation] = useState<number | null>(null)
  const [messages, setMessages] = useState<Record<number, Message[]>>({})
  const [draft, setDraft] = useState('')
  const [makingOffer, setMakingOffer] = useState(false)
  const [offerValue, setOfferValue] = useState('')
  const main = useRef<HTMLElement>(null)
  const item = products.find(product => product.id === active) ?? initial[0]
  const chatting = products.find(product => product.id === conversation)
  const order = orders.find(entry => entry.id === orderId) ?? orders[0]
  const sold = (id: number) => orders.some(entry => entry.item.id === id)

  function go(next: View, message = '') {
    setNotice(message)
    setView(next)
    window.scrollTo(0, 0)
    requestAnimationFrame(() => main.current?.focus({ preventScroll: true }))
  }
  function browse(nextCategory = 'All Items', nextSort: Sort = 'featured') {
    setQuery(''); setCategory(nextCategory); setSize(''); setBudget(''); setSort(nextSort); setFilters(false)
    go('browse')
  }
  function updateSearch(next: string) {
    setQuery(next)
    if (view !== 'browse' && next.trim()) {
      setCategory('All Items'); setSize(''); setBudget(''); setSort('featured'); setFilters(false); setNotice(''); setView('browse')
      window.scrollTo(0, 0)
    }
  }
  function open(product: Product) {
    if (view !== 'detail') setDetailBack(view)
    setActive(product.id); setGallery(0); go('detail')
  }
  function toggle(id: number) { setSaved(list => list.includes(id) ? list.filter(value => value !== id) : [...list, id]) }
  function openChat(product: Product) {
    setConversation(product.id); setDraft(''); setMakingOffer(false)
    setMessages(current => current[product.id] ? current : { ...current, [product.id]: [{ from: 'seller', text: `Hi! Happy to answer any questions about the ${product.name.toLowerCase()}.` }] })
    go('chat')
  }
  function addMessage(id: number, ...entries: Message[]) { setMessages(current => ({ ...current, [id]: [...(current[id] ?? []), ...entries] })) }
  const acceptedOffer = (product: Product) => [...(messages[product.id] ?? [])].reverse().find(message => message.offer && message.status === 'accepted')?.offer
  function placeOrder() {
    if (item.own || sold(item.id)) return
    const time = Date.now()
    const newOrder = { item, amount: (acceptedOffer(item) ?? item.price) + 4.99, time, id: `RW-${time.toString().slice(-7)}`, progress: [time] }
    setOrders(current => [newOrder, ...current]); setOrderId(newOrder.id); go('orders', 'Demo order placed. No payment was collected.')
  }
  const matches = products.filter(product => !sold(product.id)
    && (category === 'All Items' || product.category === category)
    && (!size || product.size === size)
    && (!budget || product.price <= Number(budget))
    && query.trim().toLowerCase().split(/\s+/).every(term => `${product.name} ${product.brand} ${product.category} ${product.condition}`.toLowerCase().replaceAll('’', "'").includes(term.replaceAll('’', "'"))))
    .sort((a, b) => sort === 'new' ? b.id - a.id : sort === 'low' ? a.price - b.price : sort === 'high' ? b.price - a.price : 0)
  const available = products.filter(product => !sold(product.id))
  const grid = (items: Product[]) => <div className="grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-5 lg:grid-cols-4">{items.map(product => <ProductCard key={product.id} item={product} saved={saved.includes(product.id)} onSave={() => toggle(product.id)} onOpen={() => open(product)}/>)}</div>
  const heading = (title: string, subtitle: string) => <div className="mb-6"><h1 className={sectionTitle}>{title}</h1><p className="mt-2 text-sm text-muted sm:text-base">{subtitle}</p></div>
  const back = (label: string, onClick: () => void) => <button onClick={onClick} className="mb-3 inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-semibold text-moss"><Icon name="back" size={18}/>{label}</button>
  const categoriesBar = <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 lg:grid-cols-7 lg:gap-3">{categories.map(entry => {
    const selected = view === 'home' ? entry.name === 'All Items' : category === entry.name
    return <button key={entry.name} aria-pressed={selected} onClick={() => view === 'home' ? browse(entry.name) : setCategory(entry.name)} className={`flex min-h-19 min-w-0 flex-col items-center justify-center gap-1.5 rounded-xl border px-1.5 py-2 text-center text-sm font-semibold transition-colors ${selected ? 'border-moss bg-moss text-white' : 'border-line bg-white text-moss hover:bg-sage'}`}><Icon name={entry.icon} size={23}/>{entry.name}</button>
  })}</div>

  return <>
    <header className="border-b border-line bg-paper">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center gap-x-2 gap-y-1 px-4 pt-2 pb-2 sm:px-8 lg:min-h-[78px] lg:flex-nowrap lg:gap-x-6 lg:px-12 lg:py-0">
        <button onClick={() => { setQuery(''); go('home') }} className="mr-auto inline-flex min-h-11 shrink-0 items-center gap-2 rounded-md text-moss lg:mr-1" aria-label="ReWear home">
          <span className="grid size-9 place-items-center rounded-full bg-moss text-white"><Icon name="loop" size={22}/></span><span className="font-display text-[27px] leading-none font-bold tracking-[-0.06em]">ReWear</span>
        </button>
        <nav aria-label="Main navigation" className="order-4 flex basis-full items-center gap-5 sm:order-0 sm:basis-auto lg:gap-6">
          {[['home', 'Discover'], ['browse', 'Browse'], ['sell', 'Sell']].map(([target, label]) => <button key={target} aria-current={view === target ? 'page' : undefined} onClick={() => target === 'browse' ? browse() : (setQuery(''), go(target as View))} className={`relative min-h-11 rounded-sm text-sm whitespace-nowrap ${view === target ? 'font-bold text-moss after:absolute after:inset-x-0 after:bottom-1 after:h-0.5 after:rounded after:bg-moss' : 'font-medium text-muted hover:text-moss'}`}>{label}</button>)}
        </nav>
        <form role="search" className="relative order-3 w-full sm:order-4 lg:order-0 lg:ml-auto lg:w-full lg:max-w-[365px]" onSubmit={event => { event.preventDefault(); if (view !== 'browse') browse(); else go('browse') }}>
          <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-moss"><Icon name="search" size={18}/></span>
          <input type="search" aria-label="Search marketplace" value={query} onChange={event => updateSearch(event.target.value)} placeholder="Search items, brands, and more" className="min-h-11 w-full rounded-full border border-line bg-[#f1f0ea] pr-4 pl-10 text-sm placeholder:text-muted"/>
        </form>
        <nav aria-label="Your activity" className="flex shrink-0 items-center gap-0.5 sm:ml-auto lg:ml-0 lg:gap-1.5">
          <button className={`${iconButton} ${view === 'saved' ? 'bg-sage' : ''}`} aria-label={`Wishlist${saved.length ? ` (${saved.length} saved)` : ''}`} aria-current={view === 'saved' ? 'page' : undefined} onClick={() => go('saved')}><Icon name="heart" size={21}/>{saved.length > 0 && <span aria-hidden="true" className="absolute top-2 right-2 size-2 rounded-full bg-moss ring-2 ring-paper"/>}</button>
          <button className={`${iconButton} ${view === 'chat' ? 'bg-sage' : ''}`} aria-label="Messages" aria-current={view === 'chat' ? 'page' : undefined} onClick={() => go('chat')}><Icon name="chat" size={21}/></button>
          <button className={`${iconButton} bg-sage`} aria-label="My orders" aria-current={view === 'orders' ? 'page' : undefined} onClick={() => go('orders')}><Icon name="user" size={20}/></button>
        </nav>
      </div>
    </header>

    <main ref={main} tabIndex={-1} className="mx-auto min-h-[65vh] max-w-[1440px] px-4 pt-5 pb-12 outline-none sm:px-8 sm:pt-7 lg:px-12">
      <p role="status" className={notice ? 'mb-4 rounded-xl bg-sage px-4 py-3 text-sm font-semibold text-moss' : 'sr-only'}>{notice}</p>
      {view === 'home' && <>
        <section className="relative isolate flex min-h-[380px] items-end overflow-hidden rounded-[20px] bg-[#e9d9be] sm:min-h-[365px] sm:items-center lg:min-h-[382px]">
          <Photo src={asset('hero')} alt="Woman in a tan blazer and vintage jeans leaning against a sunlit wall" className="absolute! inset-0 [&_img]:object-[70%_38%] sm:[&_img]:object-[center_40%]"/>
          <div className="absolute inset-0 bg-[linear-gradient(0deg,#efe2ca_0%,#efe2ca_20%,#efe2cadb_42%,#efe2ca00_77%)] sm:bg-[linear-gradient(90deg,#f0e4ce_0%,#f0e4cef0_20%,#f0e4ce9c_43%,#f0e4ce00_68%)]"/>
          <div className="relative px-6 pt-30 pb-6 sm:max-w-[600px] sm:px-10 sm:py-9 lg:px-13">
            <p className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-[#f6edda] px-3 py-1.5 text-xs font-bold tracking-[0.12em] text-moss uppercase"><Icon name="spark" size={14}/> The secondhand edit</p>
            <h1 className="font-display text-[41px] leading-[1.04] font-semibold tracking-[-0.045em] sm:text-[55px] lg:text-[68px]">Good style.<br/><em className="font-medium text-leaf">Better footprint.</em></h1>
            <p className="mt-3 max-w-[340px] text-sm leading-relaxed text-[#41483a] sm:mt-4 sm:text-base">Discover pre-loved fashion worth wearing again. Shop someone’s closet, or give yours a second life.</p>
            <div className="mt-4 flex flex-wrap gap-2 sm:mt-6 sm:gap-3">
              <button className={primary} onClick={() => browse()}>Explore the marketplace <Icon name="arrow" size={17}/></button>
              <button className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[#818775] bg-[#f1e5cf] px-4 text-sm font-bold text-moss hover:bg-paper" onClick={() => go('sell')}><Icon name="plus" size={17}/> Sell an item</button>
            </div>
          </div>
        </section>
        <section className="mt-7 sm:mt-8" aria-label="Shop by category">
          <h2 className={`${sectionTitle} mb-3 sm:mb-4`}>Shop by category</h2>
          {categoriesBar}
        </section>
        {[
          { title: 'Featured finds', copy: 'Standout pieces ready for a second life.', entries: available.filter(product => !product.own).slice(0, 4), sort: 'featured' },
          { title: 'Recently listed', copy: 'Fresh finds from other closets.', entries: [...available].sort((a, b) => b.id - a.id).slice(0, 4), sort: 'new' },
          { title: 'Recommended for you', copy: 'Easy-to-wear pieces under $45.', entries: available.filter(product => !product.own && product.price < 45).slice(-4), sort: 'low' },
        ].filter(section => section.entries.length).map(section => <section key={section.title} className="mt-7 sm:mt-9">
          <div className="mb-3 flex flex-wrap items-end justify-between gap-x-4 sm:mb-4"><div><h2 className={sectionTitle}>{section.title}</h2><p className="mt-1 text-sm text-muted">{section.copy}</p></div><button className="inline-flex min-h-11 items-center gap-1.5 rounded-md text-sm font-bold text-moss hover:underline" onClick={() => { browse('All Items', section.sort as Sort); if (section.sort === 'low') setBudget('44.99') }}>View all <Icon name="arrow" size={17}/></button></div>
          {grid(section.entries)}
        </section>)}
      </>}

      {view === 'browse' && <>
        {heading('Browse the marketplace', 'Find your next favorite piece in someone else’s closet.')}
        {categoriesBar}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <p role="status" className="min-w-0 text-sm wrap-break-word text-muted">{matches.length} {matches.length === 1 ? 'item' : 'items'}{query.trim() && <> matching “{query.trim()}”</>}</p>
          <div className="flex flex-wrap gap-2"><button className={secondary} aria-expanded={filters} aria-controls="market-filters" onClick={() => setFilters(!filters)}><Icon name="filter" size={18}/> Filters{(size || budget) && ` (${Number(Boolean(size)) + Number(Boolean(budget))})`}</button>
            <select className={`${field} w-auto max-w-full rounded-full`} aria-label="Sort products" value={sort} onChange={event => setSort(event.target.value as Sort)}><option value="featured">Featured</option><option value="new">Newest first</option><option value="low">Price: Low to high</option><option value="high">Price: High to low</option></select>
          </div>
        </div>
        <div id="market-filters" hidden={!filters} className="mt-4 rounded-xl border border-line bg-sage p-4">
          <div className="flex flex-wrap items-end gap-3">
            <label className="grid gap-1.5 text-sm font-semibold">Size<select className={`${field} min-w-32`} value={size} onChange={event => setSize(event.target.value)}><option value="">Any size</option>{sizes.map(entry => <option key={entry}>{entry}</option>)}</select></label>
            <label className="grid max-w-40 gap-1.5 text-sm font-semibold">Max price ($)<input className={field} type="number" step=".01" min="0" value={budget} placeholder="Any price" onChange={event => setBudget(event.target.value === '' ? '' : String(Math.max(0, Number(event.target.value))))}/></label>
            <button className={secondary} onClick={() => { setSize(''); setBudget('') }}>Clear filters</button>
          </div>
        </div>
        <div className="mt-5">{matches.length ? grid(matches) : <Empty icon="search" title="No matching items" detail="Try a different search or clear your filters." action={<button className={primary} onClick={() => browse()}>Reset search</button>}/>}</div>
      </>}

      {view === 'saved' && <>
        {heading('Your wishlist', 'Keep the pieces you love close at hand.')}
        {saved.length ? grid(products.filter(product => saved.includes(product.id))) : <Empty icon="heart" title="Nothing saved yet" detail="Tap the heart on any listing to save it here." action={<button className={primary} onClick={() => browse()}>Browse marketplace</button>}/>}
      </>}

      {view === 'detail' && <>
        {back('Back to previous view', () => go(detailBack))}
        <div className="grid gap-6 lg:grid-cols-[1.08fr_1fr] lg:gap-10">
          <div>
            <Photo src={item.photos[gallery]} alt={`${item.name}, photo ${gallery + 1} of ${item.photos.length}`} className="aspect-[1.12] rounded-2xl"/>
            {item.photos.length > 1 && <div className="mt-3 flex flex-wrap gap-2" aria-label="Product gallery">{item.photos.map((photo, i) => <button key={`${photo}-${i}`} className={`size-16 rounded-lg p-1 ${gallery === i ? 'ring-2 ring-moss' : 'ring-1 ring-line'}`} aria-label={`View photo ${i + 1}`} aria-pressed={gallery === i} onClick={() => setGallery(i)}><Photo src={photo} alt="" className="size-full rounded-md"/></button>)}</div>}
            <p className="mt-2 text-sm text-muted">Photo {gallery + 1} of {item.photos.length}</p>
          </div>
          <div className="lg:py-3">
            <div className="flex items-center justify-between gap-2"><p className="font-semibold text-leaf">{item.brand}</p><button className={`${iconButton} bg-white ring-1 ring-line`} aria-label={saved.includes(item.id) ? 'Remove from wishlist' : 'Add to wishlist'} aria-pressed={saved.includes(item.id)} onClick={() => toggle(item.id)}><Icon name="heart" filled={saved.includes(item.id)}/></button></div>
            <h1 className={`${sectionTitle} mt-1`}>{item.name}</h1>
            <p className="mt-3 flex items-center gap-2 text-xl font-bold text-moss">{money(acceptedOffer(item) ?? item.price)} {acceptedOffer(item) ? <span className="rounded-full bg-sage px-2 py-1 text-xs">Offer accepted</span> : item.original && <span className="text-sm font-normal text-muted line-through">{money(item.original)}</span>}</p>
            <p className="mt-4 flex flex-wrap gap-2 text-sm"><span className="rounded-full bg-sage px-3 py-1 font-semibold text-moss">{item.condition}</span><span className="rounded-full border border-line px-3 py-1">Size: {item.size}</span><span className="rounded-full border border-line px-3 py-1">{item.category}</span></p>
            <h2 className="mt-6 font-bold">About this item</h2><p className="mt-2 text-base wrap-break-word text-muted">{item.description}</p>
            <div className="mt-5 flex items-center gap-3 rounded-xl border border-line bg-white p-3"><span className="grid size-11 shrink-0 place-items-center rounded-full bg-sage text-moss"><Icon name="user" size={20}/></span><div><p className="text-sm font-bold">{item.seller}</p><p className="text-sm text-muted">{item.own ? 'Your listing' : 'Sample ReWear seller'}</p></div></div>
            {!item.own && <div className="mt-5 flex flex-wrap gap-2"><button className={`${primary} disabled:cursor-not-allowed disabled:bg-muted`} disabled={sold(item.id)} onClick={() => go('checkout')}>{sold(item.id) ? 'Already purchased' : 'Buy now'}{!sold(item.id) && <Icon name="arrow" size={18}/>}</button><button className={secondary} onClick={() => openChat(item)}><Icon name="chat" size={18}/> Chat with seller</button></div>}
            <p className="mt-4 flex items-center gap-2 text-sm text-muted"><Icon name="shield" size={18}/> Prototype only. No real payment or delivery.</p>
          </div>
        </div>
      </>}

      {view === 'sell' && <div className="mx-auto max-w-2xl">
        {heading('Sell an item', 'Give something you no longer wear a second life. Listings only appear in this session.')}
        <SellForm onPublish={product => { setProducts(list => [product, ...list]); setActive(product.id); setGallery(0); setDetailBack('home'); go('detail', 'Listing published in this preview.') }}/>
      </div>}

      {view === 'chat' && <>
        {heading('Messages', 'Ask a question or make an offer in a simulated seller conversation.')}
        {!Object.keys(messages).length ? <Empty icon="chat" title="No messages yet" detail="Open a listing and choose Chat with seller to start a conversation." action={<button className={primary} onClick={() => browse()}>Explore listings</button>}/> :
          <div className="grid gap-3 lg:grid-cols-[270px_1fr]">
            <div aria-label="Conversations" className="flex max-h-48 flex-wrap content-start gap-2 overflow-auto rounded-xl border border-line bg-white p-2 lg:max-h-none lg:flex-col">
              {products.filter(product => messages[product.id]).map(product => <button key={product.id} aria-pressed={conversation === product.id} className={`flex min-h-12 w-full items-center gap-2 rounded-lg px-2 text-left text-sm text-moss ${conversation === product.id ? 'bg-sage font-bold' : 'hover:bg-sage'}`} onClick={() => openChat(product)}><Icon name="chat" size={17}/><span>{product.seller}<span className="block font-normal text-muted">{product.name}</span></span></button>)}
            </div>
            {chatting && <section aria-label={`Conversation with ${chatting.seller}`} className="overflow-hidden rounded-xl border border-line bg-white">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line p-3 sm:p-4">
                <button className="flex min-h-11 min-w-0 items-center gap-2 rounded-md text-left" onClick={() => open(chatting)}><Photo src={chatting.photos[0]} alt="" className="size-12 shrink-0 rounded-lg"/><span className="text-sm font-bold wrap-break-word">{chatting.name}<span className="block font-normal text-muted">{money(acceptedOffer(chatting) ?? chatting.price)} · {chatting.seller}</span></span></button>
                <button className={secondary} aria-expanded={makingOffer} onClick={() => setMakingOffer(!makingOffer)} disabled={sold(chatting.id)}>Make an offer</button>
              </div>
              {makingOffer && !sold(chatting.id) && <form className="flex flex-wrap items-end gap-2 border-b border-line bg-sage p-3 sm:p-4" onSubmit={event => {
                event.preventDefault()
                const amount = Number(offerValue)
                const counter = Math.min(chatting.price, Math.round((amount + chatting.price) * 50) / 100)
                addMessage(chatting.id, { from: 'you', text: `I’d like to offer ${money(amount)}.`, offer: amount }, amount >= chatting.price * 0.9 ? { from: 'seller', text: `Deal! I’ll accept ${money(amount)}.`, offer: amount, status: 'accepted' } : { from: 'seller', text: `Thanks for the offer! Could you do ${money(counter)}?`, offer: counter })
                setOfferValue(''); setMakingOffer(false)
              }}><label className="grid max-w-40 gap-1 text-sm font-semibold">Offer amount ($)<input type="number" required min="1" max={chatting.price} step=".01" value={offerValue} onChange={event => setOfferValue(event.target.value)} className={field}/></label><button className={primary}>Send offer</button></form>}
              <div aria-label="Conversation history" role="log" className="grid min-h-52 content-start gap-3 p-3 sm:p-4">
                {(messages[chatting.id] ?? []).map((message, index, all) => <div key={index} className={`max-w-[90%] rounded-xl px-3 py-2.5 text-sm wrap-break-word ${message.from === 'you' ? 'justify-self-end bg-moss text-white' : 'justify-self-start bg-sage text-ink'}`}>
                  <p>{message.text}</p>
                  {message.status && <p className="mt-1 font-bold">{message.status === 'accepted' ? 'Offer accepted' : 'Offer declined'}</p>}
                  {message.from === 'seller' && message.offer && !message.status && !all.slice(index + 1).some(entry => entry.offer) && !sold(chatting.id) && <div className="mt-2 flex flex-wrap gap-2">
                    {(['accepted', 'declined'] as const).map(status => <button key={status} className={status === 'accepted' ? primary : secondary} onClick={() => setMessages(current => ({ ...current, [chatting.id]: current[chatting.id].map((entry, i) => i === index ? { ...entry, status } : entry) }))}>{status === 'accepted' ? 'Accept' : 'Decline'}</button>)}
                  </div>}
                </div>)}
              </div>
              <form className="flex gap-2 border-t border-line p-3 sm:p-4" onSubmit={event => {
                event.preventDefault(); if (!draft.trim()) return
                addMessage(chatting.id, { from: 'you', text: draft.trim() }, { from: 'seller', text: `Thanks for reaching out! You can find the size, condition, and wear notes on the listing. If the price isn’t quite right, feel free to make an offer.` })
                setDraft('')
              }}><input className={`${field} min-w-0`} aria-label="Message" maxLength={500} placeholder="Write a message…" value={draft} onChange={event => setDraft(event.target.value)}/><button className={`${iconButton} bg-sage`} aria-label="Send message"><Icon name="send" size={19}/></button></form>
            </section>}
          </div>}
      </>}

      {view === 'checkout' && <div className="mx-auto max-w-xl">
        {back('Back to item', () => go('detail'))}
        {heading('Review your order', 'This is a demo checkout. No payment or shipping information is needed.')}
        <div className="rounded-2xl border border-line bg-white p-5">
          <div className="flex items-center gap-3"><Photo src={item.photos[0]} alt="" className="size-18 shrink-0 rounded-xl"/><div><h2 className="font-bold wrap-break-word">{item.name}</h2><p className="text-sm text-muted">{item.brand} · {item.size} · {item.condition}</p></div></div>
          <dl className="mt-5 grid gap-2 border-t border-line pt-4 text-sm"><div className="flex justify-between"><dt>Item price</dt><dd>{money(acceptedOffer(item) ?? item.price)}</dd></div><div className="flex justify-between"><dt>Estimated shipping</dt><dd>{money(4.99)}</dd></div><div className="flex justify-between border-t border-line pt-2 text-base font-bold"><dt>Total</dt><dd>{money((acceptedOffer(item) ?? item.price) + 4.99)}</dd></div></dl>
          <button className={`${primary} mt-5 w-full`} onClick={placeOrder}>Place demo order <Icon name="arrow" size={17}/></button>
        </div>
      </div>}

      {view === 'orders' && <>
        {heading('Your orders', 'Track the items you’ve purchased in this preview.')}
        {!order ? <Empty icon="truck" title="No orders yet" detail="Place a demo order to see how delivery tracking works." action={<button className={primary} onClick={() => browse()}>Find something to wear</button>}/> :
          <div className="grid gap-4 lg:grid-cols-[270px_1fr]">
            <div className="flex flex-col gap-2" aria-label="Order list">{orders.map(entry => <button key={entry.id} className={`rounded-xl border border-line p-3 text-left ${order.id === entry.id ? 'bg-sage' : 'bg-white'}`} aria-pressed={order.id === entry.id} onClick={() => setOrderId(entry.id)}><span className="block text-sm font-bold">{entry.item.name}</span><span className="text-sm text-muted">{entry.id} · {dateFrom(0, entry.time)}</span></button>)}</div>
            <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
              <p className="text-sm font-semibold text-moss">{order.id} · {dateFrom(0, order.time)}</p><h2 className="mt-1 font-display text-2xl font-semibold">Estimated delivery {dateFrom(3, order.time)}–{dateFrom(5, order.time)}</h2>
              <div className="my-5 flex items-center gap-3 rounded-xl bg-sage p-3"><Photo src={order.item.photos[0]} alt="" className="size-14 shrink-0 rounded-lg"/><div><p className="font-bold">{order.item.name}</p><p className="text-sm text-muted">{money(order.amount)} total · Payment simulated</p></div></div>
              <ol className="grid gap-3" aria-label="Delivery progress">{['Order confirmed', 'Shipped', 'Out for delivery', 'Delivered'].map((step, index) => {
                const completedAt = order.progress[index]
                return <li key={step} className="flex items-center gap-2 text-sm"><span className={`grid size-7 place-items-center rounded-full ${completedAt ? 'bg-moss text-white' : 'bg-sage text-moss'}`}>{completedAt ? <Icon name="check" size={15}/> : index + 1}</span><span className="font-semibold">{step}</span><span className="text-muted">{completedAt ? dateFrom(0, completedAt) : 'Pending'}</span></li>
              })}</ol>
              {order.progress.length < 4 && <button className={`${secondary} mt-4`} onClick={() => setOrders(list => list.map(entry => entry.id === order.id && entry.progress.length < 4 ? { ...entry, progress: [...entry.progress, Date.now()] } : entry))}>{['', 'Simulate shipment', 'Mark out for delivery', 'Mark delivered'][order.progress.length]}</button>}
              <details className="mt-5 border-t border-line pt-2"><summary className="min-h-11 cursor-pointer rounded-md py-3 text-sm font-bold text-moss">Help and support</summary><p className="text-sm text-muted">This is a sample order. No package will be sent and no support request is submitted.</p></details>
            </div>
          </div>}
      </>}
    </main>

    <footer className="border-t border-line bg-sage">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-5 sm:px-8 lg:px-12"><span className="inline-flex items-center gap-2 font-display text-lg font-bold text-moss"><Icon name="loop" size={20}/> ReWear</span><p className="text-sm text-muted">Secondhand fashion marketplace · Demo data resets on refresh</p></div>
    </footer>
  </>
}
