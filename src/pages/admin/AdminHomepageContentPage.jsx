import React, { useState } from 'react';
import {
  Save,
  Eye,
  ExternalLink,
  Sparkles,
  UploadCloud,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Image as ImageIcon,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEbooks } from '../../context/EbookContext';
import { useToast } from '../../context/ToastContext';
import Modal from '../../components/common/Modal';
import heroBanner1Img from '../../assets/hero/hero-banner-1.jpg';
import heroBanner2Img from '../../assets/hero/hero-banner-2.jpg';
import heroBanner3Img from '../../assets/hero/hero-banner-3.jpg';
import { generateId } from '../../utils/formatters';

export default function AdminHomepageContentPage() {
  const {
    homepageContent,
    updateHomepageContent,
    ebooks,
    categories,
  } = useEbooks();
  const { toast } = useToast();

  const [draft, setDraft] = useState(() => JSON.parse(JSON.stringify(homepageContent)));
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewSlideIdx, setPreviewSlideIdx] = useState(0);

  const publishedBooks = ebooks.filter((b) => b.status === 'Published');

  const toggleIdInList = (field, id) => {
    const list = draft[field] || [];
    const exists = list.includes(id);
    setDraft({
      ...draft,
      [field]: exists ? list.filter((item) => item !== id) : [...list, id],
    });
  };

  const updateHeroSlide = (idx, key, value) => {
    const slides = [...(draft.heroSlides || [])];
    slides[idx] = { ...slides[idx], [key]: value };
    setDraft({ ...draft, heroSlides: slides });
  };

  const handleSlideImageUpload = (idx, file) => {
    if (!file || !file.type.startsWith('image/')) {
      toast.error('Please upload a valid PNG, JPG, or WEBP banner image.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      updateHeroSlide(idx, 'bannerImage', reader.result);
      toast.success(`Banner image uploaded for Slide #${idx + 1}. Click "Save Changes" to publish.`);
    };
    reader.readAsDataURL(file);
  };

  const applyPresetBanner = (idx, variant) => {
    const presets = {
      fest: {
        bannerImage: heroBanner1Img,
        theme: 'crimson',
      },
      tech: {
        bannerImage: heroBanner2Img,
        theme: 'indigo',
      },
      wealth: {
        bannerImage: heroBanner3Img,
        theme: 'emerald',
      },
    };
    const cfg = presets[variant] || presets.fest;
    const slides = [...(draft.heroSlides || [])];
    slides[idx] = {
      ...slides[idx],
      theme: cfg.theme,
      bannerImage: cfg.bannerImage,
    };
    setDraft({ ...draft, heroSlides: slides });
    toast.info(`Applied ${variant.toUpperCase()} preset banner to Slide #${idx + 1}.`);
  };

  const moveSlide = (idx, direction) => {
    const slides = [...(draft.heroSlides || [])];
    const targetIdx = idx + direction;
    if (targetIdx < 0 || targetIdx >= slides.length) return;
    [slides[idx], slides[targetIdx]] = [slides[targetIdx], slides[idx]];
    setDraft({ ...draft, heroSlides: slides });
  };

  const addHeroSlide = () => {
    const slides = [...(draft.heroSlides || [])];
    slides.push({
      id: generateId('slide').toLowerCase(),
      badge: 'LIMITED TIME DIGITAL OFFER',
      title: 'New Kids Coloring PDF Spotlight',
      subtitle: 'Highlight your latest printable coloring book collection with instant PDF delivery.',
      ctaText: 'Explore Collection',
      ctaLink: '/ebooks',
      secondaryCtaText: 'Under ₹199 Deals',
      secondaryCtaLink: '/ebooks?maxPrice=199',
      theme: 'crimson',
      isActive: true,
      showTextOverlay: true,
      bannerImage: heroBanner1Img,
    });
    setDraft({ ...draft, heroSlides: slides });
    toast.info('Added a new hero banner slide.');
  };

  const removeHeroSlide = (idx) => {
    const slides = draft.heroSlides || [];
    if (slides.length <= 1) {
      toast.warning('At least 1 hero slide is required.');
      return;
    }
    setDraft({ ...draft, heroSlides: slides.filter((_, i) => i !== idx) });
    toast.info('Slide removed. Save changes to update storefront.');
  };

  const updatePromoBanner = (idx, key, value) => {
    const banners = [...(draft.promoBanners || [])];
    banners[idx] = { ...banners[idx], [key]: value };
    setDraft({ ...draft, promoBanners: banners });
  };

  const updateTestimonial = (idx, key, value) => {
    const list = [...(draft.testimonials || [])];
    list[idx] = { ...list[idx], [key]: value };
    setDraft({ ...draft, testimonials: list });
  };

  const handleSave = () => {
    updateHomepageContent(draft);
    toast.success('Homepage sections saved! Visit the storefront to see live updates.', 'Content Published');
  };

  return (
    <div className="space-y-6 max-w-6xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Homepage Management</h1>
          <p className="text-sm text-slate-500 mt-1">
            Customize hero slides, featured categories, trending &amp; bestselling books, promo banners, and testimonials.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setPreviewOpen(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700"
          >
            <Eye className="w-4 h-4" />
            Preview Layout
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-indigoPro-600 hover:bg-indigoPro-700 text-white text-xs sm:text-sm font-bold shadow-sm"
          >
            <Save className="w-4 h-4" />
            Save Changes
          </button>
        </div>
      </div>

      {/* Top Announcement Bar */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
        <h2 className="text-base font-extrabold text-slate-900">Top Announcement Strip</h2>
        <input
          type="text"
          value={draft.announcementText || ''}
          onChange={(e) => setDraft({ ...draft, announcementText: e.target.value })}
          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
        />
      </section>

      {/* Hero Banner Slides (3 Sliding Images Controlled Here) */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-extrabold text-slate-900">
              Hero Banner Carousel ({(draft.heroSlides || []).length} Sliding Images)
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Upload custom banner images, paste image URLs, reorder slides, or toggle text overlays.
            </p>
          </div>
          <button
            type="button"
            onClick={addHeroSlide}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-indigoPro-600 text-white text-xs font-bold transition-colors self-start"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Slide
          </button>
        </div>

        <div className="space-y-5">
          {(draft.heroSlides || []).map((slide, idx) => (
            <div
              key={slide.id}
              className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="px-2.5 py-1 rounded-lg bg-indigoPro-600 text-white text-xs font-extrabold">
                    Slide #{idx + 1}
                  </span>
                  <label className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={slide.isActive !== false}
                      onChange={(e) => updateHeroSlide(idx, 'isActive', e.target.checked)}
                      className="accent-indigoPro-600"
                    />
                    Active
                  </label>
                  <label className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={slide.showTextOverlay !== false}
                      onChange={(e) => updateHeroSlide(idx, 'showTextOverlay', e.target.checked)}
                      className="accent-indigoPro-600"
                    />
                    Show Text Overlay
                  </label>
                </div>

                <div className="flex items-center gap-1.5">
                  <select
                    value={slide.theme || 'crimson'}
                    onChange={(e) => updateHeroSlide(idx, 'theme', e.target.value)}
                    className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold"
                  >
                    <option value="crimson">Theme: Crimson</option>
                    <option value="indigo">Theme: Indigo</option>
                    <option value="emerald">Theme: Emerald</option>
                  </select>
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveSlide(idx, -1)}
                    title="Move slide up"
                    className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 disabled:opacity-40 hover:bg-slate-100"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === (draft.heroSlides || []).length - 1}
                    onClick={() => moveSlide(idx, 1)}
                    title="Move slide down"
                    className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 disabled:opacity-40 hover:bg-slate-100"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeHeroSlide(idx)}
                    title="Remove slide"
                    className="p-1.5 rounded-lg border border-slate-200 bg-white text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Banner Image Preview + Upload / URL / Presets */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center bg-white p-3.5 rounded-xl border border-slate-200">
                <div className="lg:col-span-5 relative h-36 rounded-xl overflow-hidden bg-slate-900 border border-slate-200">
                  {slide.bannerImage ? (
                    <img
                      src={slide.bannerImage}
                      alt={`Hero slide ${idx + 1} banner`}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-400">
                      <ImageIcon className="w-8 h-8" />
                    </div>
                  )}
                  <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/65 text-white text-[10px] font-bold">
                    Banner Image #{idx + 1}
                  </span>
                </div>

                <div className="lg:col-span-7 space-y-2.5">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">
                      Banner Image URL or Data URI
                    </label>
                    <input
                      type="text"
                      value={slide.bannerImage || ''}
                      onChange={(e) => updateHeroSlide(idx, 'bannerImage', e.target.value)}
                      placeholder="https://... or upload an image below"
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-mono text-slate-700"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigoPro-600 hover:bg-indigoPro-700 text-white text-xs font-bold cursor-pointer transition-colors">
                      <UploadCloud className="w-3.5 h-3.5" />
                      Upload Banner Image
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleSlideImageUpload(idx, e.target.files?.[0])}
                        className="hidden"
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => applyPresetBanner(idx, 'fest')}
                      className="px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-[11px] font-bold text-slate-700"
                    >
                      Preset: Book Fest
                    </button>
                    <button
                      type="button"
                      onClick={() => applyPresetBanner(idx, 'tech')}
                      className="px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-[11px] font-bold text-slate-700"
                    >
                      Preset: Tech &amp; AI
                    </button>
                    <button
                      type="button"
                      onClick={() => applyPresetBanner(idx, 'wealth')}
                      className="px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-[11px] font-bold text-slate-700"
                    >
                      Preset: Wealth
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">Badge</label>
                  <input
                    type="text"
                    value={slide.badge || ''}
                    onChange={(e) => updateHeroSlide(idx, 'badge', e.target.value)}
                    placeholder="Badge text"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    Primary CTA Label &amp; Link
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={slide.ctaText || ''}
                      onChange={(e) => updateHeroSlide(idx, 'ctaText', e.target.value)}
                      placeholder="CTA Label"
                      className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold"
                    />
                    <input
                      type="text"
                      value={slide.ctaLink || ''}
                      onChange={(e) => updateHeroSlide(idx, 'ctaLink', e.target.value)}
                      placeholder="/ebooks"
                      className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs"
                    />
                  </div>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    Hero Headline
                  </label>
                  <input
                    type="text"
                    value={slide.title || ''}
                    onChange={(e) => updateHeroSlide(idx, 'title', e.target.value)}
                    placeholder="Hero Headline"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-sm font-bold"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    Subtitle
                  </label>
                  <textarea
                    rows={2}
                    value={slide.subtitle || ''}
                    onChange={(e) => updateHeroSlide(idx, 'subtitle', e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Categories Picker */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
        <h2 className="text-base font-extrabold text-slate-900">Featured Categories on Homepage</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {categories.map((cat) => {
            const checked = (draft.featuredCategoryIds || []).includes(cat.id);
            return (
              <label
                key={cat.id}
                className={`flex items-center gap-2.5 p-3 rounded-xl border cursor-pointer text-xs font-bold transition-colors ${checked
                    ? 'border-indigoPro-600 bg-indigo-50 text-indigoPro-800'
                    : 'border-slate-200 text-slate-600'
                  }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleIdInList('featuredCategoryIds', cat.id)}
                  className="accent-indigoPro-600"
                />
                <span className="truncate">{cat.name}</span>
              </label>
            );
          })}
        </div>
      </section>

      {/* Featured / Trending & Best Sellers Book Pickers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
          <h2 className="text-base font-extrabold text-slate-900">
            Trending / Featured E-Books
          </h2>
          <div className="max-h-64 overflow-y-auto space-y-2 pr-1">
            {publishedBooks.map((book) => {
              const checked = (draft.trendingBookIds || []).includes(book.id);
              return (
                <label
                  key={book.id}
                  className="flex items-center gap-3 p-2.5 rounded-xl border border-slate-100 hover:bg-slate-50 cursor-pointer text-xs"
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleIdInList('trendingBookIds', book.id)}
                    className="accent-indigoPro-600"
                  />
                  <span className="font-bold text-slate-900 truncate flex-1">{book.title}</span>
                  <span className="text-slate-500">{book.category}</span>
                </label>
              );
            })}
          </div>
        </section>

        <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
          <h2 className="text-base font-extrabold text-slate-900">Best Sellers Spotlight</h2>
          <div className="max-h-64 overflow-y-auto space-y-2 pr-1">
            {publishedBooks.map((book) => {
              const checked = (draft.bestSellerBookIds || []).includes(book.id);
              return (
                <label
                  key={book.id}
                  className="flex items-center gap-3 p-2.5 rounded-xl border border-slate-100 hover:bg-slate-50 cursor-pointer text-xs"
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleIdInList('bestSellerBookIds', book.id)}
                    className="accent-indigoPro-600"
                  />
                  <span className="font-bold text-slate-900 truncate flex-1">{book.title}</span>
                  <span className="text-slate-500">{book.sales} sales</span>
                </label>
              );
            })}
          </div>
        </section>
      </div>

      {/* Promotional Banners */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
        <h2 className="text-base font-extrabold text-slate-900">Promotional Deal Banners</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {(draft.promoBanners || []).map((banner, idx) => (
            <div key={banner.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-slate-700">Banner #{idx + 1}</span>
                <label className="flex items-center gap-1.5 text-xs font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={banner.isActive !== false}
                    onChange={(e) => updatePromoBanner(idx, 'isActive', e.target.checked)}
                    className="accent-indigoPro-600"
                  />
                  Active
                </label>
              </div>
              <input
                type="text"
                value={banner.tag}
                onChange={(e) => updatePromoBanner(idx, 'tag', e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-bold"
              />
              <input
                type="text"
                value={banner.title}
                onChange={(e) => updatePromoBanner(idx, 'title', e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-bold"
              />
              <textarea
                rows={2}
                value={banner.subtitle}
                onChange={(e) => updatePromoBanner(idx, 'subtitle', e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
        <h2 className="text-base font-extrabold text-slate-900">Homepage Customer Testimonials</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {(draft.testimonials || []).map((t, idx) => (
            <div key={t.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
              <input
                type="text"
                value={t.name}
                onChange={(e) => updateTestimonial(idx, 'name', e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-bold"
              />
              <input
                type="text"
                value={t.role}
                onChange={(e) => updateTestimonial(idx, 'role', e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs"
              />
              <textarea
                rows={3}
                value={t.quote}
                onChange={(e) => updateTestimonial(idx, 'quote', e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Live Preview Modal */}
      <Modal
        isOpen={previewOpen}
        onClose={() => setPreviewOpen(false)}
        title="Homepage Hero & Banners Preview"
        maxWidth="max-w-2xl"
        footer={
          <div className="flex gap-2">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700"
            >
              <ExternalLink className="w-3.5 h-3.5" /> Open Live Homepage
            </Link>
            <button
              type="button"
              onClick={() => {
                handleSave();
                setPreviewOpen(false);
              }}
              className="px-4 py-2 rounded-xl bg-indigoPro-600 text-white text-xs font-bold"
            >
              Save &amp; Publish
            </button>
          </div>
        }
      >
        {(draft.heroSlides || []).length > 0 && (() => {
          const activePreviewSlides = (draft.heroSlides || []).filter((s) => s.isActive !== false);
          const slide = activePreviewSlides[previewSlideIdx % activePreviewSlides.length] || draft.heroSlides[0];
          return (
            <div className="space-y-4">
              <div className="relative rounded-2xl bg-slate-900 text-white overflow-hidden min-h-[210px] flex items-center p-6">
                {slide.bannerImage && (
                  <img
                    src={slide.bannerImage}
                    alt={slide.title}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                )}
                {slide.showTextOverlay !== false && (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/60 to-transparent" />
                    <div className="relative z-10 space-y-2 max-w-lg">
                      {slide.badge && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-amber-300">
                          <Sparkles className="w-3 h-3" /> {slide.badge}
                        </span>
                      )}
                      <h3 className="text-xl font-extrabold">{slide.title}</h3>
                      <p className="text-xs text-slate-200">{slide.subtitle}</p>
                      <span className="inline-block mt-2 px-4 py-2 rounded-lg bg-brand-600 text-xs font-bold">
                        {slide.ctaText}
                      </span>
                    </div>
                  </>
                )}
              </div>

              {activePreviewSlides.length > 1 && (
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-500">Preview Slide:</span>
                  {activePreviewSlides.map((s, i) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setPreviewSlideIdx(i)}
                      className={`px-3 py-1 rounded-lg text-xs font-bold ${previewSlideIdx % activePreviewSlides.length === i
                          ? 'bg-indigoPro-600 text-white'
                          : 'bg-slate-100 text-slate-700'
                        }`}
                    >
                      Slide #{i + 1}
                    </button>
                  ))}
                </div>
              )}

              <div className="text-xs text-slate-600 pt-1">
                <p>
                  <strong>Active Slides:</strong> {activePreviewSlides.length} |{' '}
                  <strong>Featured Categories:</strong> {draft.featuredCategoryIds?.length || 0} |{' '}
                  <strong>Trending Books:</strong> {draft.trendingBookIds?.length || 0}
                </p>
              </div>
            </div>
          );
        })()}
      </Modal>
    </div>
  );
}
