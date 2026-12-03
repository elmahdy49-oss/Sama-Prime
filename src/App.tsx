import { useMemo, useState } from 'react';
import {
  ArrowLeft, Camera, Car, CheckCircle2, ChevronLeft, Flower2, Globe2, Heart,
  Home, Laptop, Mail, Menu, Package, Phone, Plus, Search,
  ShieldCheck, Shirt, ShoppingBag, SlidersHorizontal, Smartphone, Sparkles,
  Star, Store, Truck, X,
} from 'lucide-react';

type Product = {
  id: number;
  name: string;
  en: string;
  category: string;
  price: number;
  old?: number;
  image: string;
  rating: number;
  seller: string;
  tag?: string;
};

type View = 'store' | 'seller' | 'admin' | 'wishlist' | 'about';
type SellerTab = 'overview' | 'products' | 'orders' | 'inventory' | 'settings';
type AdminTab = 'overview' | 'sellers' | 'products' | 'orders' | 'users';

// Illustrative cards only. They are explicitly labeled as demo content and are not offers.
const products: Product[] = [
  { id: 1, name: 'سماعات لاسلكية عازلة للضوضاء', en: 'Wireless Noise Cancelling Headphones', category: 'الإلكترونيات', price: 289, old: 349, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=80', rating: 4.8, seller: 'متجر التقنية', tag: 'اختيار مميز' },
  { id: 2, name: 'هاتف ذكي — إصدار تجريبي', en: 'Smartphone — Demo model', category: 'الهواتف', price: 1299, image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=80', rating: 4.7, seller: 'موبايل زون' },
  { id: 3, name: 'ساعة ذكية رياضية', en: 'Smart Fitness Watch', category: 'الإلكترونيات', price: 399, old: 459, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80', rating: 4.6, seller: 'متجر التقنية' },
  { id: 4, name: 'مصباح طاولة بتصميم عصري', en: 'Modern Table Lamp', category: 'المنزل والمطبخ', price: 179, image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=80', rating: 4.5, seller: 'بيت وأناقة' },
  { id: 5, name: 'حقيبة يومية أنيقة', en: 'Everyday Minimal Bag', category: 'الأزياء', price: 220, image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=700&q=80', rating: 4.8, seller: 'ستايل ستور' },
  { id: 6, name: 'كاميرا مراقبة منزلية ذكية', en: 'Smart Home Security Camera', category: 'الأمن والمراقبة', price: 249, image: 'https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?auto=format&fit=crop&w=700&q=80', rating: 4.6, seller: 'سيكيورتي بلس' },
  { id: 7, name: 'حاسوب محمول للأعمال', en: 'Business Laptop', category: 'الكمبيوتر', price: 2899, image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=700&q=80', rating: 4.7, seller: 'متجر التقنية' },
  { id: 8, name: 'مجموعة عناية شخصية', en: 'Personal Care Set', category: 'الجمال والعناية', price: 139, image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=80', rating: 4.4, seller: 'جمال يومي' },
];

const categories = [
  { name: 'الإلكترونيات', en: 'Electronics', icon: Sparkles },
  { name: 'الهواتف', en: 'Phones', icon: Smartphone },
  { name: 'الكمبيوتر', en: 'Computers', icon: Laptop },
  { name: 'المنزل والمطبخ', en: 'Home & Kitchen', icon: Home },
  { name: 'الأزياء', en: 'Fashion', icon: Shirt },
  { name: 'الجمال والعناية', en: 'Beauty', icon: Flower2 },
  { name: 'السيارات', en: 'Automotive', icon: Car },
  { name: 'الأمن والمراقبة', en: 'Security', icon: Camera },
];

const sellerTabs: { id: SellerTab; ar: string; en: string }[] = [
  { id: 'overview', ar: 'نظرة عامة', en: 'Overview' },
  { id: 'products', ar: 'المنتجات', en: 'Products' },
  { id: 'orders', ar: 'الطلبات', en: 'Orders' },
  { id: 'inventory', ar: 'المخزون', en: 'Inventory' },
  { id: 'settings', ar: 'إعدادات المتجر', en: 'Store settings' },
];
const adminTabs: { id: AdminTab; ar: string; en: string }[] = [
  { id: 'overview', ar: 'نظرة عامة', en: 'Overview' },
  { id: 'sellers', ar: 'البائعون', en: 'Sellers' },
  { id: 'products', ar: 'المنتجات', en: 'Products' },
  { id: 'orders', ar: 'الطلبات', en: 'Orders' },
  { id: 'users', ar: 'المستخدمون', en: 'Users' },
];

export default function App() {
  const [lang, setLang] = useState<'ar' | 'en'>('ar');
  const [view, setView] = useState<View>('store');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('الكل');
  const [cart, setCart] = useState<number[]>([]);
  const [wish, setWish] = useState<number[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [sellerTab, setSellerTab] = useState<SellerTab>('overview');
  const [adminTab, setAdminTab] = useState<AdminTab>('overview');
  const ar = lang === 'ar';
  const money = (n: number) => new Intl.NumberFormat(ar ? 'ar-AE' : 'en-AE', {
    style: 'currency', currency: 'AED', maximumFractionDigits: 0,
  }).format(n);
  const filtered = useMemo(() => products.filter(p =>
    (category === 'الكل' || p.category === category)
    && (p.name + ' ' + p.en + ' ' + p.category + ' ' + p.seller).toLowerCase().includes(query.toLowerCase()),
  ), [category, query]);
  const cartItems = products.filter(p => cart.includes(p.id));
  const wishItems = products.filter(p => wish.includes(p.id));
  const add = (id: number) => setCart(items => items.includes(id) ? items : [...items, id]);
  const nav = (next: View) => { setView(next); setMobileMenu(false); };
  const t = (arabic: string, english: string) => ar ? arabic : english;
  const goToProducts = () => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  const toggleWish = (id: number) => setWish(items => items.includes(id) ? items.filter(item => item !== id) : [...items, id]);

  return <div className={ar ? 'app rtl' : 'app ltr'} dir={ar ? 'rtl' : 'ltr'}>
    <div className="topline">
      <span>{t('تسوّق بثقة من متاجر متعددة في مكان واحد', 'Shop confidently from multiple stores in one place')}</span>
      <span className="toplinks"><span>UAE · AED</span><a href="mailto:elmahdy.49@gmail.com">{t('مساعدة ودعم', 'Help & Support')}</a></span>
    </div>
    <header className="header">
      <button className="iconbtn mobile" onClick={() => setMobileMenu(open => !open)} aria-label={t('فتح القائمة', 'Open menu')} aria-expanded={mobileMenu}><Menu/></button>
      <button className="brand" onClick={() => nav('store')} aria-label="SAMA PRIME home"><span className="brandmark">S</span><span><b>SAMA PRIME</b><small>{t('سوقك الشامل', 'YOUR MARKETPLACE')}</small></span></button>
      <form className="search" role="search" onSubmit={event => { event.preventDefault(); nav('store'); window.setTimeout(goToProducts, 40); }}>
        <Search size={19}/><input value={query} onChange={event => setQuery(event.target.value)} placeholder={t('ابحث عن المنتجات والمتاجر...', 'Search products and stores...')} aria-label={t('ابحث عن المنتجات والمتاجر', 'Search products and stores')}/>
        <button type="submit">{t('بحث', 'Search')}</button>
      </form>
      <div className="actions">
        <button className="iconbtn lang" onClick={() => setLang(ar ? 'en' : 'ar')} aria-label={t('تغيير اللغة', 'Change language')}><Globe2 size={18}/><span>{ar ? 'EN' : 'عربي'}</span></button>
        <button className="iconbtn" onClick={() => nav('wishlist')} aria-label={t('عرض المفضلة', 'View wishlist')}><Heart/><span className="hide-sm">{t('المفضلة', 'Wishlist')}</span><i className="count-badge">{wish.length}</i></button>
        <button className="iconbtn cartbtn" onClick={() => setCartOpen(true)} aria-label={t('فتح السلة', 'Open cart')}><ShoppingBag/><span className="hide-sm">{t('السلة', 'Cart')}</span><i>{cart.length}</i></button>
      </div>
    </header>
    <nav className={'nav ' + (mobileMenu ? 'show' : '')} aria-label={t('التنقل الرئيسي', 'Main navigation')}>
      <button className={view === 'store' ? 'active' : ''} onClick={() => nav('store')}>{t('الرئيسية', 'Home')}</button>
      <button onClick={() => { nav('store'); setCategory('الكل'); }}>{t('كل المنتجات', 'All Products')}</button>
      <button onClick={() => nav('seller')}>{t('بوابة البائع', 'Seller Portal')}</button>
      <button onClick={() => nav('admin')}>{t('لوحة الإدارة', 'Admin Dashboard')}</button>
      <button onClick={() => nav('about')}>{t('عن SAMA PRIME', 'About Us')}</button>
    </nav>

    {view === 'store' && <main>
      <section className="hero"><div className="hero-copy">
        <div className="eyebrow"><Sparkles size={15}/>{t('تجربة تسوق أكثر ذكاءً', 'A smarter shopping experience')}</div>
        <h1>{t('كل ما تحتاجه،<br/>في مكان واحد.', 'Everything you need,<br/>in one place.').split('<br/>').map((part, index) => <span key={part}>{part}{index === 0 ? <br/> : null}</span>)}</h1>
        <p>{t('اكتشف منتجات متنوعة من مجموعة من المتاجر، واستمتع بتجربة تسوق سهلة باللغة التي تفضلها.', 'Discover a wide range of products from multiple stores, with a seamless shopping experience.')}</p>
        <button className="goldbtn" onClick={goToProducts}>{t('تسوق الآن', 'Shop now')} <ArrowLeft size={17}/></button>
        <div className="hero-points"><span><ShieldCheck/>{t('تجربة موثوقة', 'Trusted experience')}</span><span><Store/>{t('متاجر متعددة', 'Multiple stores')}</span><span><Truck/>{t('خيارات توصيل', 'Delivery options')}</span></div>
      </div><div className="hero-visual"><div className="hero-orbit"/><img src="https://images.unsplash.com/photo-1607082349566-187342175e2f?auto=format&fit=crop&w=1100&q=85" alt={t('صورة توضيحية لتجربة التسوق', 'Illustrative shopping experience')}/><div className="float-card"><span className="float-icon"><ShoppingBag/></span><span><b>{t('وجهتك للتسوق', 'Your shopping destination')}</b><small>{t('منتجات متنوعة في منصة واحدة', 'Many categories. One platform.')}</small></span></div><div className="hero-stamp">SAMA<br/>PRIME</div></div></section>
      <section className="truststrip"><div><b>01</b><span>{t('متاجر متعددة', 'Multiple sellers')}</span></div><div><b>02</b><span>{t('تصنيفات متنوعة', 'Wide categories')}</span></div><div><b>03</b><span>{t('تجربة ثنائية اللغة', 'Bilingual experience')}</span></div><div><b>04</b><span>{t('الدرهم الإماراتي', 'UAE Dirham')}</span></div></section>
      <section className="section"><div className="sectionhead"><div><span className="eyebrow">{t('تصفح حسب احتياجك', 'SHOP BY CATEGORY')}</span><h2>{t('اكتشف التصنيفات', 'Explore categories')}</h2></div><button className="textlink" onClick={() => setCategory('الكل')}>{t('عرض الكل', 'View all')} <ChevronLeft size={16}/></button></div><div className="categories">{categories.map(item => { const Icon = item.icon; return <button className={'cat ' + (category === item.name ? 'selected' : '')} key={item.name} onClick={() => setCategory(item.name)}><span className="caticon"><Icon/></span><b>{t(item.name, item.en)}</b><small>{t('اكتشف المنتجات', 'Explore items')}</small></button>; })}</div></section>
      <section className="section products-section" id="products"><div className="sectionhead"><div><span className="eyebrow">{t('اختيارات متنوعة', 'CURATED DISCOVERY')}</span><h2>{t('منتجات تستحق الاكتشاف', 'Products to discover')}</h2><p>{t('هذه بطاقات توضيحية للتصميم فقط، وليست عروضاً أو مخزوناً فعلياً.', 'Demo cards for design preview only. They are not real offers or inventory.')}</p></div><div className="filter"><SlidersHorizontal size={17}/><select value={category} onChange={event => setCategory(event.target.value)} aria-label={t('تصفية حسب التصنيف', 'Filter by category')}><option value="الكل">{t('كل التصنيفات', 'All categories')}</option>{categories.map(item => <option value={item.name} key={item.name}>{t(item.name, item.en)}</option>)}</select></div></div>
        <div className="demo-notice"><CheckCircle2 size={16}/>{t('معاينة فقط — لا يمكن الشراء من هذه المنتجات.', 'Preview only — these products cannot be purchased.')}</div>
        <div className="productgrid">{filtered.map(product => <article className="product" key={product.id}><div className="productimg"><img src={product.image} alt={t(product.name, product.en)}/>{product.tag && <span className="tag">{product.tag}</span>}<button className={'wish ' + (wish.includes(product.id) ? 'on' : '')} onClick={() => toggleWish(product.id)} aria-label={wish.includes(product.id) ? t('إزالة من المفضلة', 'Remove from wishlist') : t('إضافة إلى المفضلة', 'Add to wishlist')} aria-pressed={wish.includes(product.id)}><Heart size={18} fill={wish.includes(product.id) ? 'currentColor' : 'none'}/></button></div><div className="productinfo"><small>{t(product.category, categories.find(item => item.name === product.category)?.en ?? product.category)}</small><h3>{t(product.name, product.en)}</h3><div className="rating"><Star size={14} fill="currentColor"/>{product.rating} <span>· {t('بيانات توضيحية', 'Demo data')}</span></div><div className="price-row"><b>{money(product.price)}</b>{product.old && <del>{money(product.old)}</del>}</div><button className="addbtn" onClick={() => add(product.id)}>{cart.includes(product.id) ? t('أضيفت للمعاينة', 'Added to preview cart') : t('أضف إلى سلة المعاينة', 'Add to preview cart')} <Plus size={16}/></button><small className="demo-caption">{t('السعر واسم البائع والصورة أمثلة غير تشغيلية.', 'Price, seller and image are illustrative, not operational.')}</small></div></article>)}</div>{filtered.length === 0 && <div className="empty">{t('لا توجد نتائج مطابقة. جرّب كلمة بحث أخرى.', 'No matching results. Try another search.')}</div>}</section>
      <section className="sellerband"><div><span className="eyebrow">{t('لأصحاب الأعمال', 'FOR BUSINESS OWNERS')}</span><h2>{t('هل لديك متجر؟ انضم إلى SAMA PRIME', 'Have a store? Join SAMA PRIME')}</h2><p>{t('مسار البائع قيد التطوير؛ لا يمكن تسجيل بائع أو نشر منتجات الآن.', 'Seller onboarding is under development. Seller registration and product publishing are not available yet.')}</p><button className="goldbtn" onClick={() => nav('seller')}>{t('معاينة بوابة البائع', 'Preview seller portal')} <ArrowLeft size={17}/></button></div><div className="seller-art"><Store size={105}/><span>SELL WITH<br/>SAMA PRIME</span></div></section>
    </main>}

    {view === 'seller' && <main className="dashboard"><div className="dash-title"><div><span className="eyebrow">SELLER CENTER</span><h1>{t('بوابة البائع', 'Seller portal')}</h1><p>{t('معاينة واجهة فقط؛ لا يوجد تسجيل بائع أو قاعدة بيانات موصولة.', 'Interface preview only; seller accounts and database are not connected.')}</p></div><span className="demo-pill">PREVIEW ONLY</span></div><div className="dashgrid"><aside className="sidepanel"><div className="seller-profile"><div className="avatar"><Store/></div><b>{t('معاينة واجهة البائع', 'Seller interface preview')}</b><small>{t('لا يوجد حساب بائع فعلي', 'No real seller account')}</small></div>{sellerTabs.map(tab => <button className={sellerTab === tab.id ? 'sel' : ''} key={tab.id} onClick={() => setSellerTab(tab.id)}>{t(tab.ar, tab.en)}</button>)}</aside><div className="dashmain"><div className="panel"><h3>{t(sellerTabs.find(tab => tab.id === sellerTab)?.ar ?? 'نظرة عامة', sellerTabs.find(tab => tab.id === sellerTab)?.en ?? 'Overview')}</h3>{sellerTab === 'overview' ? <p>{t('لا توجد بيانات بائع حقيقية أو طلبات أو مبيعات موصولة. تُعرض هذه الصفحة كمعاينة تصميمية فقط.', 'No real seller, order or sales data is connected. This page is a visual preview only.')}</p> : sellerTab === 'products' ? <><p>{t('إدارة المنتجات الفعلية غير متاحة قبل إعداد تسجيل الدخول وقاعدة البيانات وتخزين الصور.', 'Live product management requires authentication, a database and image storage.')}</p><button className="goldbtn small" disabled title={t('يتطلب اتصال الخلفية', 'Requires a connected backend')}><Plus size={16}/>{t('إضافة منتج — غير متاح بعد', 'Add product — not available yet')}</button></> : <p>{t('هذه الوظيفة غير موصولة بعد. لا توجد بيانات فعلية لعرضها أو تعديلها.', 'This feature is not connected yet. No real data is available to view or change.')}</p>}</div></div></div></main>}

    {view === 'admin' && <main className="dashboard"><div className="dash-title"><div><span className="eyebrow">ADMINISTRATION</span><h1>{t('لوحة إدارة المنصة', 'Marketplace administration')}</h1><p>{t('واجهة معاينة فقط؛ لا يوجد دخول مدير أو صلاحيات أو بيانات تشغيلية.', 'Preview only; no administrator login, permissions or operational data are connected.')}</p></div><span className="demo-pill">PREVIEW ONLY</span></div><div className="admin-layout"><aside className="sidepanel admin-side">{adminTabs.map(tab => <button className={adminTab === tab.id ? 'sel' : ''} key={tab.id} onClick={() => setAdminTab(tab.id)}>{t(tab.ar, tab.en)}</button>)}</aside><section className="panel"><h3>{t(adminTabs.find(tab => tab.id === adminTab)?.ar ?? 'نظرة عامة', adminTabs.find(tab => tab.id === adminTab)?.en ?? 'Overview')}</h3><p>{t('لم تُوصل بعد إدارة البائعين والمنتجات والطلبات والمستخدمين. لا توجد حسابات أو طلبات فعلية هنا، وأزرار القبول والمراجعة غير مفعلة.', 'Seller, product, order and user administration are not connected. There are no real accounts or orders here; approval and moderation actions are unavailable.')}</p><p className="notice">{t('يتطلب تشغيل هذه الوظائف خادماً آمناً، وقاعدة بيانات، وتسجيل دخول وصلاحيات منفصلة.', 'These functions require a secure backend, persistent database, authentication and role-based authorization.')}</p></section></div></main>}

    {view === 'wishlist' && <main className="dashboard"><div className="dash-title"><div><span className="eyebrow">SAVED ITEMS</span><h1>{t('المفضلة', 'Wishlist')}</h1><p>{t('قائمة محلية للمعاينة على هذا الجهاز فقط.', 'A local preview list on this device only.')}</p></div><span className="demo-pill">LOCAL PREVIEW</span></div>{wishItems.length === 0 ? <div className="panel"><div className="empty">{t('لم تحفظ منتجات بعد.', 'No saved products yet.')}</div><button className="goldbtn" onClick={() => nav('store')}>{t('تصفّح بطاقات المعاينة', 'Browse preview cards')} <ArrowLeft size={16}/></button></div> : <div className="productgrid">{wishItems.map(product => <article className="product" key={product.id}><div className="productimg"><img src={product.image} alt={t(product.name, product.en)}/></div><div className="productinfo"><small>{t(product.category, categories.find(item => item.name === product.category)?.en ?? product.category)}</small><h3>{t(product.name, product.en)}</h3><b>{money(product.price)} · {t('سعر توضيحي', 'Illustrative price')}</b><button className="outline" onClick={() => toggleWish(product.id)}>{t('إزالة من المفضلة', 'Remove from wishlist')}</button></div></article>)}</div>}</main>}

    {view === 'about' && <main className="dashboard about-page"><div className="dash-title"><div><span className="eyebrow">SAMA PRIME</span><h1>{t('عن SAMA PRIME', 'About SAMA PRIME')}</h1><p>{t('سوق إلكتروني إماراتي قيد التطوير.', 'A UAE marketplace under development.')}</p></div><span className="demo-pill">IN DEVELOPMENT</span></div><div className="panel"><h3>{t('حالة المشروع', 'Project status')}</h3><p>{t('الموقع الحالي نموذج واجهة أولي. لا توجد حتى الآن حسابات أو عمليات بيع أو بيانات مخزون حقيقية.', 'The current site is an initial interface prototype. Accounts, sales operations and real inventory are not connected yet.')}</p><h3>{t('بيانات التواصل', 'Contact')}</h3><p><Phone size={16}/> <a href="tel:+971524272403">+971 52 427 2403</a> · <a href="https://wa.me/971524272403" target="_blank" rel="noreferrer">WhatsApp</a></p><p><Mail size={16}/> <a href="mailto:elmahdy.49@gmail.com">elmahdy.49@gmail.com</a></p><button className="outline" onClick={() => nav('store')}>{t('العودة إلى المتجر', 'Back to store')}</button></div></main>}

    <footer><div className="footerbrand"><span className="brandmark">S</span><div><b>SAMA PRIME</b><small>{t('سوقك الشامل', 'YOUR MARKETPLACE')}</small></div></div><p>{t('منصة تسوق متعددة البائعين — نموذج واجهة أولي قيد التطوير.', 'Multi-vendor marketplace — an initial interface preview under development.')}</p><div className="footcontact"><a href="https://wa.me/971524272403" target="_blank" rel="noreferrer">WhatsApp: +971 52 427 2403</a><a href="tel:+971524272403">+971 52 427 2403</a><a href="mailto:elmahdy.49@gmail.com">elmahdy.49@gmail.com</a></div><small>© {new Date().getFullYear()} SAMA PRIME. {t('جميع الحقوق محفوظة.', 'All rights reserved.')}</small></footer>

    {cartOpen && <div className="overlay" role="presentation" onClick={() => setCartOpen(false)}><div className="cartdrawer" role="dialog" aria-modal="true" aria-labelledby="cart-title" onClick={event => event.stopPropagation()}><div className="panelhead"><h3 id="cart-title">{t('سلة المعاينة', 'Preview cart')}</h3><button className="iconbtn" onClick={() => setCartOpen(false)} aria-label={t('إغلاق السلة', 'Close cart')}><X/></button></div>{cartItems.length ? cartItems.map(product => <div className="listrow" key={product.id}><img src={product.image} alt=""/><span><b>{t(product.name, product.en)}</b><small>{money(product.price)} · {t('توضيحي', 'Illustrative')}</small></span><button className="iconbtn" onClick={() => setCart(items => items.filter(id => id !== product.id))} aria-label={t('إزالة المنتج', 'Remove product')}><X size={17}/></button></div>) : <div className="empty">{t('سلة المعاينة فارغة.', 'The preview cart is empty.')}</div>}<div className="carttotal"><span>{t('الإجمالي التوضيحي', 'Illustrative total')}</span><b>{money(cartItems.reduce((sum, product) => sum + product.price, 0))}</b></div><p className="notice">{t('هذه السلة محلية للمعاينة فقط. لا يوجد إتمام طلب أو دفع.', 'This cart is local preview only. Checkout and payment are not connected.')}</p></div></div>}
  </div>;
}
