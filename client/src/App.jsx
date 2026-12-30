import { useEffect, useState } from 'react';
import { Link, NavLink, Route, Routes, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowDown, ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronDown,
  CircleHelp, Clapperboard, Crown, Download, ExternalLink, Filter, Heart, Instagram,
  Layers3, Menu, Search, Sparkles, Upload, X,
} from 'lucide-react';
import { getCategories, getTemplate, getTemplates } from './api.js';

const categoryIcons = {
  'instagram-reels': '◉',
  'youtube-thumbnails': '▶',
  'instagram-posts': '◉',
  'birthday-edits': '✺',
  'wedding-edits': '✺',
  'cinematic-videos': '▶',
  'photo-presets': '▧',
  'motivational-videos': '↗',
  'sports-edits': '▶',
  'business-videos': '↗',
};

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="app-shell">
      <header className="site-header">
        <Link className="brand" to="/" aria-label="Form Studio home">
          <span className="brand-mark"><span /></span>
          <span>form<span className="brand-light">studio</span></span>
        </Link>
        <button className="mobile-menu-button" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`}>
          <NavLink to="/templates" onClick={() => setMenuOpen(false)}>Discover</NavLink>
          <a href="/#collections" onClick={() => setMenuOpen(false)}>Collections</a>
          <a href="/#about" onClick={() => setMenuOpen(false)}>About</a>
        </nav>
        <div className="header-actions">
          <a className="nav-login" href="mailto:hello@form.studio">Contact</a>
          <Link to="/templates" className="button button-small button-outline">Start creating <ArrowUpRight size={14} /></Link>
        </div>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/templates" element={<Marketplace />} />
          <Route path="/templates/:id" element={<TemplatePage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

function Home() {
  const [templates, setTemplates] = useState([]);
  const [catalogError, setCatalogError] = useState('');
  useEffect(() => {
    getTemplates({ limit: 3, sort: 'popular' })
      .then((items) => setTemplates(items))
      .catch((error) => setCatalogError(error.message));
  }, []);

  return (
    <>
      <section className="hero section-wrap">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> YOUR NEXT IDEA STARTS HERE</div>
          <h1>Make something<br />that <span className="serif-accent">moves.</span></h1>
          <p className="hero-description">A little inspiration goes a long way. Find your next favorite template, make it yours, and put it out into the world.</p>
          <div className="hero-actions">
            <Link to="/templates" className="button button-primary">Explore templates <ArrowRight size={16} /></Link>
            <a className="text-link" href="#collections">See what’s possible <ArrowDown size={15} /></a>
          </div>
          <div className="hero-note"><span className="note-symbol"><Sparkles size={13} /></span><span>Made for the ones who make things.</span></div>
        </div>
        <div className="hero-art" aria-label="Featured template previews">
          <div className="hero-grid" />
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />
          <div className="art-caption"><span>FORM NO. 001</span><span>STUDIO / 2026</span></div>
          <div className="poster poster-back">
            <img src="https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=600&q=85" alt="" />
            <span className="poster-label">SOUND / SPACE<br />VOL. 04</span>
          </div>
          <div className="poster poster-front">
            <img src="https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=700&q=85" alt="Purple dusk sky behind mountain silhouettes" />
            <div className="poster-shade" />
            <span className="poster-topline">NEW PERSPECTIVES · 2025</span>
            <span className="poster-heading">FIND<br /><em>YOUR</em><br />WILD</span>
            <span className="poster-footer">A FIELD GUIDE TO GETTING LOST<br />FORM STUDIO® / 001</span>
          </div>
          <div className="floating-tag"><Sparkles size={13} /> Ready when you are</div>
          <div className="art-index">01 / 06 <span /></div>
        </div>
        <div className="hero-bottom"><span>SCROLL TO GET INSPIRED <ArrowDown size={13} /></span><span>INDEPENDENT CREATIVITY, MADE EASY.</span></div>
      </section>

      <section className="intro-strip" id="about">
        <div className="section-wrap intro-inner">
          <span className="section-kicker">A TOOLKIT FOR<br />YOUR NEXT BIG THING</span>
          <p>Good ideas deserve <span>great design.</span> We bring the two together with thoughtful, easy-to-make templates from creators who care.</p>
          <a href="mailto:hello@form.studio" className="round-arrow" aria-label="Contact the studio"><ArrowUpRight size={20} /></a>
        </div>
      </section>

      <section className="collection-section section-wrap" id="collections">
        <SectionHeading eyebrow="A GOOD PLACE TO START" title={<>A few things<br />we’re <span className="serif-accent">into.</span></>} link="/templates" linkText="Explore all templates" />
        <div className="category-grid">
          <CategoryTile title="Social, but make it yours" count="SOCIAL / THE GOOD STUFF" category="instagram-reels" type="social" image="photo-1531058020387-3be344556be6" />
          <CategoryTile title="Moving pictures" count="VIDEO / MADE TO MOVE" category="cinematic-videos" type="video" image="photo-1485846234645-a62644f84728" />
          <CategoryTile title="For the big days" count="EVENTS / MADE TO KEEP" category="wedding-edits" type="events" image="photo-1519741497674-611481863552" />
          <CategoryTile title="Little brand, big energy" count="BUSINESS / MAKE IT KNOWN" category="business-promotional-videos" type="business" image="photo-1497366216548-37526070297c" />
        </div>
      </section>

      <section className="featured-section">
        <div className="section-wrap">
          <SectionHeading eyebrow="THE COMMUNITY’S CURRENT FAVORITES" title={<>Fresh from<br />the <span className="serif-accent">studio.</span></>} link="/templates?sort=popular" linkText="See what’s trending" />
          {catalogError && <div className="inline-alert"><CircleHelp size={16} /> The live catalog is unavailable right now. {catalogError}</div>}
          {templates.length ? <TemplateGrid templates={templates} /> : !catalogError && <div className="loading-line">Finding something good…</div>}
        </div>
      </section>

      <section className="manifesto section-wrap">
        <div className="manifesto-mark"><Clapperboard size={20} /></div>
        <span className="eyebrow">NOT ANOTHER DESIGN TOOL</span>
        <h2>Less blank page.<br /><span className="serif-accent">More big ideas.</span></h2>
        <p>Made by creators, for creators. Start with a little structure, then take it somewhere completely your own.</p>
        <Link to="/templates" className="button button-primary">Find your starting point <ArrowRight size={15} /></Link>
        <div className="manifesto-orbit" />
      </section>

      <section className="studio-contact section-wrap">
        <div><span className="eyebrow">GOT SOMETHING IN MIND?</span><h2>Let’s make<br /><span className="serif-accent">it happen.</span></h2></div>
        <div className="contact-side"><p>Have an idea, a question, or a project that needs a little extra love? We’d be happy to hear about it.</p><a className="button button-outline" href="mailto:hello@form.studio">Get in touch <ArrowUpRight size={15} /></a><a href="https://instagram.com" className="social-link" target="_blank" rel="noreferrer"><Instagram size={15} /> Find us on Instagram <ExternalLink size={12} /></a></div>
      </section>
    </>
  );
}

function SectionHeading({ eyebrow, title, link, linkText }) {
  return <div className="section-heading"><div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div><Link className="text-link heading-link" to={link}>{linkText} <ArrowUpRight size={15} /></Link></div>;
}

function CategoryTile({ title, count, type, image, category }) {
  return <Link className={`category-tile category-${type}`} to={`/templates?category=${encodeURIComponent(category)}`}>
    <img src={`https://images.unsplash.com/${image}?auto=format&fit=crop&w=800&q=80`} alt="" loading="lazy" />
    <div className="tile-shade" />
    <span className="tile-count">{count}</span><span className="tile-title">{title}</span><span className="tile-arrow"><ArrowUpRight size={17} /></span>
  </Link>;
}

function Marketplace() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [categories, setCategories] = useState([]);
  const [categoryError, setCategoryError] = useState('');
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const selectedCategory = searchParams.get('category') || '';
  const search = searchParams.get('q') || '';
  const [searchInput, setSearchInput] = useState(search);
  const [sort, setSort] = useState(searchParams.get('sort') || 'popular');
  const [kind, setKind] = useState('All');

  useEffect(() => {
    getCategories().then(setCategories).catch((e) => setCategoryError(e.message));
  }, []);

  useEffect(() => setSearchInput(search), [search]);

  useEffect(() => {
    setLoading(true);
    setError('');
    getTemplates({ q: search, sort, category: selectedCategory, access: kind === 'All' ? '' : kind.toLowerCase() })
      .then(setTemplates)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [search, sort, kind, selectedCategory]);

  const updateSearch = (event) => {
    event.preventDefault();
    const next = new URLSearchParams(searchParams);
    searchInput ? next.set('q', searchInput) : next.delete('q');
    setSearchParams(next);
  };

  return <section className="marketplace section-wrap">
    <div className="marketplace-top"><span className="eyebrow"><Link to="/">HOME</Link> / THE LIBRARY</span><span className="marketplace-note">A PLACE TO GET A LITTLE UNSTUCK <Sparkles size={13} /></span></div>
    <div className="market-heading"><div><h1>The <span className="serif-accent">library.</span></h1><p>Good ideas, ready to make your own.</p></div><span className="market-index">COLLECTION 001<br />UPDATED WEEKLY ↗</span></div>
    <div className="market-layout">
      <aside className="filter-sidebar">
        <div className="filter-title"><span>COLLECTIONS</span><Filter size={14} /></div>
        <button className={`category-filter ${!selectedCategory ? 'selected' : ''}`} onClick={() => {
          const next = new URLSearchParams(searchParams);
          next.delete('category');
          setSearchParams(next);
        }}><span className="filter-icon">✳</span><span>All templates</span></button>
        {categories.map((item) => <button key={item.slug} className={`category-filter ${selectedCategory === item.slug ? 'selected' : ''}`} onClick={() => {
          const next = new URLSearchParams(searchParams);
          next.set('category', item.slug);
          setSearchParams(next);
        }}><span className="filter-icon">{categoryIcons[item.slug] || '✳'}</span><span>{item.name}</span></button>)}
        {categoryError && <p className="category-load-error">{categoryError}</p>}
        <div className="sidebar-note"><span className="eyebrow">A NOTE FROM US</span><p>Every template is a starting point. Make it yours, then make it matter.</p><ArrowDownRight size={17} /></div>
      </aside>
      <div className="catalog">
        <form className="catalog-toolbar" onSubmit={updateSearch}>
          <label className="search-box"><Search size={16} /><input aria-label="Search templates" placeholder="Try “birthday”, “film”, or “reel”" value={searchInput} onChange={(e) => setSearchInput(e.target.value)} /><button type="submit" className="search-submit">SEARCH</button></label>
          <label className="sort-select"><span>SORT</span><select value={sort} onChange={(e) => {
            setSort(e.target.value);
            const next = new URLSearchParams(searchParams);
            next.set('sort', e.target.value);
            setSearchParams(next);
          }}><option value="popular">Popular</option><option value="newest">Newest</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option></select><ChevronDown size={13} /></label>
        </form>
        <div className="catalog-meta"><div className="filter-pills">{['All', 'Free', 'Premium'].map((option) => <button key={option} className={kind === option ? 'active' : ''} onClick={() => setKind(option)}>{option}</button>)}</div><span>{loading ? 'UPDATING…' : `${templates.length} ${templates.length === 1 ? 'DESIGN' : 'DESIGNS'}`}</span></div>
        {error ? <div className="catalog-state error-state"><CircleHelp size={20} /><h3>We couldn’t reach the library.</h3><p>{error}</p><button className="button button-outline" onClick={() => window.location.reload()}>Try again <ArrowRight size={14} /></button></div>
          : loading ? <div className="loading-line">Finding your next favorite…</div>
            : templates.length ? <TemplateGrid templates={templates} />
              : <div className="catalog-state"><Layers3 size={22} /><h3>Nothing here just yet.</h3><p>Try another search, or check back soon for something new.</p><button className="text-link" onClick={() => { setSearchInput(''); setKind('All'); setSearchParams({}); }}>Clear filters <ArrowRight size={14} /></button></div>}
      </div>
    </div>
  </section>;
}

function TemplateGrid({ templates }) {
  return <div className="template-grid">{templates.map((template, index) => <TemplateCard key={template._id || template.id} template={template} index={index} />)}</div>;
}

function TemplateCard({ template, index = 0 }) {
  const id = template._id || template.id;
  const [favorite, setFavorite] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('form-studio-favorites') || '[]').includes(id);
    } catch {
      return false;
    }
  });
  const image = template.previewImage || template.thumbnailUrl;
  const toggleFavorite = () => {
    let saved = [];
    try {
      saved = JSON.parse(localStorage.getItem('form-studio-favorites') || '[]');
      if (!Array.isArray(saved)) saved = [];
    } catch {
      saved = [];
    }
    const next = favorite ? saved.filter((savedId) => savedId !== id) : [...saved, id];
    localStorage.setItem('form-studio-favorites', JSON.stringify(next));
    setFavorite(!favorite);
  };
  return <article className="template-card" style={{ '--card-order': index }}>
    <Link to={`/templates/${id}`} className="template-image">
      {image ? <img src={image} alt={template.title} loading="lazy" /> : <div className="image-placeholder"><Sparkles size={25} /></div>}
      <span className={`template-type ${template.isPremium ? 'premium' : ''}`}>{template.isPremium ? <><Crown size={11} /> PREMIUM</> : 'FREE'}</span>
      <span className="template-quick">TAKE A LOOK <ArrowUpRight size={13} /></span>
    </Link>
    <div className="template-card-info"><div><Link to={`/templates/${id}`} className="template-name">{template.title}</Link><span className="template-category">{template.category?.name || template.category || 'Creative'}</span></div>
      <button className={`favorite-button ${favorite ? 'favorited' : ''}`} onClick={toggleFavorite} aria-label={favorite ? 'Remove from saved designs' : 'Save this design on this device'} title="Saved on this device"><Heart size={16} fill={favorite ? 'currentColor' : 'none'} /></button></div>
    <div className="template-card-bottom"><span>{template.isPremium ? `₹${Number(template.price || 0).toLocaleString('en-IN')}` : 'A little gift, on us'}</span><Link to={`/templates/${id}`} aria-label={`View ${template.title}`}><ArrowUpRight size={14} /></Link></div>
  </article>;
}

function TemplatePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [template, setTemplate] = useState(null);
  const [error, setError] = useState('');
  const [headline, setHeadline] = useState('');
  const [caption, setCaption] = useState('');
  const [textColor, setTextColor] = useState('#f5e9d5');
  const [imageUrl, setImageUrl] = useState('');
  const [exportError, setExportError] = useState('');
  const [exported, setExported] = useState(false);
  const canExport = template?.type === 'image' && !template?.isPremium;
  useEffect(() => {
    setTemplate(null);
    setError('');
    getTemplate(id).then((item) => {
      setTemplate(item);
      setHeadline(item.defaultText || item.title?.toUpperCase() || 'MAKE IT YOURS');
      setCaption(item.defaultCaption || 'YOUR NEXT CHAPTER STARTS HERE');
      setImageUrl(item.previewImage || item.thumbnailUrl || '');
    }).catch((e) => setError(e.message));
  }, [id]);
  useEffect(() => () => {
    if (imageUrl.startsWith('blob:')) URL.revokeObjectURL(imageUrl);
  }, [imageUrl]);

  const handleUpload = (event) => {
    const file = event.target.files?.[0];
    if (file && !file.type.startsWith('image/')) {
      setExportError('Please choose an image file.');
      return;
    }
    if (file && file.size > 15 * 1024 * 1024) {
      setExportError('Please choose an image smaller than 15 MB.');
      return;
    }
    setExportError('');
    if (file) setImageUrl(URL.createObjectURL(file));
  };

  const exportImage = async () => {
    setExportError('');
    setExported(false);
    if (!canExport) {
      setExportError('Export is currently available for image templates only.');
      return;
    }
    if (!imageUrl) {
      setExportError('This template needs a preview image before it can be exported.');
      return;
    }
    const image = new Image();
    image.crossOrigin = 'anonymous';
    image.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = 1080;
        canvas.height = 1350;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          setExportError('Your browser could not create an image canvas.');
          return;
        }
        const scale = Math.max(canvas.width / image.width, canvas.height / image.height);
        const width = image.width * scale;
        const height = image.height * scale;
        ctx.drawImage(image, (canvas.width - width) / 2, (canvas.height - height) / 2, width, height);
        ctx.fillStyle = 'rgba(11, 9, 16, .38)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.textAlign = 'center';
        ctx.fillStyle = textColor;
        ctx.font = '700 84px Manrope, sans-serif';
        const lines = headline.split('\n').slice(0, 3);
        lines.forEach((line, index) => ctx.fillText(line.slice(0, 30), canvas.width / 2, canvas.height * 0.43 + index * 96, 900));
        ctx.font = '500 28px "DM Sans", sans-serif';
        ctx.fillText(caption.slice(0, 70), canvas.width / 2, canvas.height * 0.79, 900);
        canvas.toBlob((blob) => {
          if (!blob) {
            setExportError('Your design could not be exported. Try a different image.');
            return;
          }
          const link = document.createElement('a');
          link.download = `${template.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-custom.png`;
          link.href = URL.createObjectURL(blob);
          link.click();
          window.setTimeout(() => URL.revokeObjectURL(link.href), 1000);
          setExported(true);
        }, 'image/png');
      } catch {
        setExportError('This preview image does not allow browser export. Upload your own image to continue.');
      }
    };
    image.onerror = () => setExportError('The preview image could not be loaded. Try uploading your own image.');
    image.src = imageUrl;
  };

  if (error) return <section className="section-wrap detail-state"><button className="text-link" onClick={() => navigate('/templates')}><ArrowLeft size={14} /> Back to library</button><h1>We couldn’t load this design.</h1><p>{error}</p></section>;
  if (!template) return <section className="section-wrap detail-state"><div className="loading-line">Opening the studio…</div></section>;

  return <section className="section-wrap template-detail">
    <div className="detail-breadcrumb"><button className="text-link" onClick={() => navigate(-1)}><ArrowLeft size={14} /> Back to library</button><span>THE LIBRARY / {template.category?.name || template.category || 'CREATIVE'} / {template.title?.toUpperCase()}</span></div>
    <div className="detail-layout">
      <div className="editor-preview">
        <div className="preview-label"><span>{canExport ? 'YOUR LIVE PREVIEW' : 'TEMPLATE PREVIEW'}</span><span>{canExport ? '1080 × 1350 PX' : template.type?.toUpperCase()}</span></div>
        <div className="canvas-preview">
          {imageUrl && <img src={imageUrl} alt="Template preview" />}
          {canExport && <>
            <div className="preview-overlay" />
            <div className="preview-copy" style={{ color: textColor }}><strong>{headline || 'MAKE IT YOURS'}</strong><span>{caption || 'YOUR NEXT CHAPTER STARTS HERE'}</span></div>
            <div className="preview-watermark">FORM / STUDIO</div>
          </>}
        </div>
        <p className="editor-footnote"><Sparkles size={13} /> {canExport ? 'Changes are previewed live. Export creates a 1080 × 1350 PNG.' : 'Preview only. This format is not editable in the current studio.'}</p>
      </div>
      <div className="editor-panel">
        <span className={`template-type detail-type ${template.isPremium ? 'premium' : ''}`}>{template.isPremium ? <><Crown size={11} /> PREMIUM TEMPLATE</> : 'FREE TEMPLATE'}</span>
        <h1>{template.title}</h1>
        <p className="detail-description">{template.description || 'A thoughtfully made design, ready for your own ideas.'}</p>
        <div className="detail-price">{template.isPremium ? `₹${Number(template.price || 0).toLocaleString('en-IN')}` : 'Free to use'} <span>· Personal use</span></div>
        <div className="editor-divider" />
        {canExport ? <>
          <label className="field-label">YOUR MAIN TEXT<textarea value={headline} onChange={(e) => setHeadline(e.target.value)} maxLength={90} rows={2} placeholder="Add your headline" /></label>
          <label className="field-label">SMALLER CAPTION<input value={caption} onChange={(e) => setCaption(e.target.value)} maxLength={90} placeholder="Add a supporting line" /></label>
          <label className="field-label color-field">TEXT COLOR <input type="color" value={textColor} onChange={(e) => setTextColor(e.target.value)} /><span>{textColor.toUpperCase()}</span></label>
          <label className="upload-control"><Upload size={15} /><span>Use your own photo</span><input type="file" accept="image/*" onChange={handleUpload} /></label>
          {exportError && <div className="form-message error-message">{exportError}</div>}
          {exported && <div className="form-message success-message"><Check size={14} /> Your design is downloaded.</div>}
          <button className="button button-primary export-button" onClick={exportImage}><Download size={15} /> Export your design <ArrowRight size={15} /></button>
          <p className="editor-disclaimer"><CircleHelp size={13} /> Export creates a 1080 × 1350 image with your text and color customizations.</p>
        </> : <div className="format-notice"><CircleHelp size={17} /><div><strong>{template.isPremium ? 'Premium purchase is not available yet.' : template.type === 'video' ? 'Video editing is not available yet.' : 'Preset export is not available yet.'}</strong><p>{template.isPremium ? 'This premium design is preview-only until verified checkout and downloads are implemented.' : 'This listing is preview-only in the current editor. No editable file or download is offered here.'}</p></div></div>}
        <div className="editor-divider" />
        <span className="eyebrow">A QUICK HOW-TO</span>
        <ol className="how-to"><li>{canExport ? 'Write a headline that sounds like you.' : 'Review the preview and template details.'}</li>{canExport && <><li>Add a caption and choose a color.</li><li>Upload a photo, or use the original image.</li><li>Export a high-resolution PNG to your device.</li></>}</ol>
      </div>
    </div>
  </section>;
}

function NotFound() {
  return <section className="section-wrap detail-state"><span className="eyebrow">404 / LOST IN THE STUDIO</span><h1>This page took a creative detour.</h1><Link to="/templates" className="button button-primary">Explore templates <ArrowRight size={15} /></Link></section>;
}

function Footer() {
  return <footer className="site-footer"><div className="section-wrap footer-top"><Link className="brand" to="/"><span className="brand-mark"><span /></span><span>form<span className="brand-light">studio</span></span></Link><p>Make room for good ideas.</p><a className="back-to-top" href="#">BACK TO TOP <ArrowUpRight size={13} /></a></div><div className="section-wrap footer-bottom"><span>© {new Date().getFullYear()} FORM STUDIO. MADE WITH INTENTION.</span><div><Link to="/templates">THE LIBRARY</Link><a href="mailto:hello@form.studio">SAY HELLO</a><a href="https://instagram.com" target="_blank" rel="noreferrer">INSTAGRAM ↗</a></div><span>GOOD THINGS TAKE FORM.</span></div></footer>;
}

export default App;
