import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  UploadCloud,
  FileText,
  Image as ImageIcon,
  CheckCircle2,
  X,
  Plus,
  Sparkles,
  Video,
  Play,
} from 'lucide-react';
import { useEbooks } from '../../context/EbookContext';
import { useToast } from '../../context/ToastContext';
import { calculateDiscount, formatFileSize, slugify } from '../../utils/formatters';
import { generateBookCover } from '../../utils/coverGenerator';

export default function EbookForm({ initialData = null, onSubmit, mode = 'create' }) {
  const navigate = useNavigate();
  const { categories } = useEbooks();
  const { toast } = useToast();

  const defaultCat = categories[0];

  const [title, setTitle] = useState(initialData?.title || '');
  const [author, setAuthor] = useState(initialData?.author || '');
  const [shortDescription, setShortDescription] = useState(initialData?.shortDescription || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [categoryId, setCategoryId] = useState(initialData?.categoryId || defaultCat?.id || '');
  const [subcategory, setSubcategory] = useState(
    initialData?.subcategory || defaultCat?.subcategories?.[0] || ''
  );
  const [tags, setTags] = useState(initialData?.tags || ['Digital Edition']);
  const [tagInput, setTagInput] = useState('');

  const [price, setPrice] = useState(initialData?.price ?? 299);
  const [originalPrice, setOriginalPrice] = useState(initialData?.originalPrice ?? 599);

  const [language, setLanguage] = useState(initialData?.language || 'English');
  const [pages, setPages] = useState(initialData?.pages ?? 220);
  const [fileFormat, setFileFormat] = useState(initialData?.fileFormat || 'PDF + EPUB');
  const [fileSize, setFileSize] = useState(initialData?.fileSize || '14.2 MB');

  const [coverImage, setCoverImage] = useState(initialData?.coverImage || '');
  const [coverUploadProgress, setCoverUploadProgress] = useState(initialData?.coverImage ? 100 : 0);
  const [previewImages, setPreviewImages] = useState(
    Array.isArray(initialData?.previewImages) ? initialData.previewImages : []
  );
  const [subImageUrlInput, setSubImageUrlInput] = useState('');
  const [previewVideos, setPreviewVideos] = useState(
    Array.isArray(initialData?.previewVideos) ? initialData.previewVideos : []
  );
  const [videoUrlInput, setVideoUrlInput] = useState('');

  const [pdfFileName, setPdfFileName] = useState(initialData?.pdfFileName || '');
  const [pdfFileSize, setPdfFileSize] = useState(initialData?.pdfFileSize || '');
  const [pdfUploadProgress, setPdfUploadProgress] = useState(initialData?.pdfFileName ? 100 : 0);

  const [status, setStatus] = useState(initialData?.status || 'Published');
  const [isFeatured, setIsFeatured] = useState(Boolean(initialData?.isFeatured));
  const [isBestSeller, setIsBestSeller] = useState(Boolean(initialData?.isBestSeller));

  const [coverDragOver, setCoverDragOver] = useState(false);
  const [pdfDragOver, setPdfDragOver] = useState(false);

  const selectedCategory = categories.find((c) => c.id === categoryId);
  const availableSubcategories = selectedCategory?.subcategories || [];

  useEffect(() => {
    if (availableSubcategories.length > 0 && !availableSubcategories.includes(subcategory)) {
      setSubcategory(availableSubcategories[0]);
    }
  }, [categoryId]);

  const discountPercent = calculateDiscount(price, originalPrice);

  const simulateProgress = (setter, onDone) => {
    setter(15);
    let current = 15;
    const interval = setInterval(() => {
      current += 25;
      if (current >= 100) {
        clearInterval(interval);
        setter(100);
        onDone?.();
      } else {
        setter(current);
      }
    }, 120);
  };

  const handleSubImagesUpload = (fileList) => {
    const files = Array.from(fileList || []).filter((f) => f.type.startsWith('image/'));
    if (files.length === 0) {
      toast.error('Please select valid PNG, JPG, or WEBP images.');
      return;
    }
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setPreviewImages((prev) => [...prev, reader.result]);
        }
      };
      reader.readAsDataURL(file);
    });
    toast.success(`Added ${files.length} sub-image${files.length > 1 ? 's' : ''}.`);
  };

  const handleAddSubImageUrl = () => {
    const trimmed = subImageUrlInput.trim();
    if (!trimmed) return;
    setPreviewImages((prev) => [...prev, trimmed]);
    setSubImageUrlInput('');
    toast.success('Sub-image URL added.');
  };

  const handleAddVideoUrl = () => {
    const trimmed = videoUrlInput.trim();
    if (!trimmed) return;
    setPreviewVideos((prev) => [...prev, trimmed]);
    setVideoUrlInput('');
    toast.success('Preview video added.');
  };

  const handleVideoFileUpload = (file) => {
    if (!file) return;
    if (!file.type.startsWith('video/')) {
      toast.error('Please upload a valid MP4 or WebM video file.');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      toast.error('For local browser storage, please upload videos under 2 MB or paste a YouTube/MP4 URL.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPreviewVideos((prev) => [...prev, reader.result]);
        toast.success(`Video "${file.name}" attached.`);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleCoverFile = (file) => {
    if (!file || !file.type.startsWith('image/')) {
      toast.error('Please upload a valid PNG, JPG, or WEBP image file.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      simulateProgress(setCoverUploadProgress, () => {
        setCoverImage(reader.result);
        toast.success(`Cover "${file.name}" staged (Cloudinary-ready preview).`);
      });
    };
    reader.readAsDataURL(file);
  };

  const handleGenerateCover = () => {
    const generated = generateBookCover({
      title: title || 'New Digital E-Book',
      author: author || 'Editorial Author',
      category: selectedCategory?.name || 'Digital Edition',
      bgStart: '#1E1B4B',
      bgEnd: '#0F172A',
      accent: '#E11D48',
      motif: 'circuit',
    });
    simulateProgress(setCoverUploadProgress, () => {
      setCoverImage(generated);
      toast.success('Generated crisp editorial cover preview.');
    });
  };

  const handlePdfFile = (file) => {
    if (!file) return;
    simulateProgress(setPdfUploadProgress, () => {
      const sizeStr = formatFileSize(file.size);
      setPdfFileName(file.name);
      setPdfFileSize(sizeStr);
      setFileSize(sizeStr);
      toast.success(`PDF "${file.name}" (${sizeStr}) staged for upload.`);
    });
  };

  const handleAddTag = (e) => {
    if (e.key === 'Enter' || e.type === 'click') {
      e.preventDefault();
      const val = tagInput.trim();
      if (val && !tags.includes(val)) {
        setTags([...tags, val]);
      }
      setTagInput('');
    }
  };

  const handleFormSubmit = (targetStatus) => {
    if (!title.trim() || !author.trim()) {
      toast.error('E-Book Title and Author Name are required.');
      return;
    }
    if (Number(price) < 0) {
      toast.error('Selling price cannot be negative.');
      return;
    }

    onSubmit({
      title: title.trim(),
      author: author.trim(),
      shortDescription: shortDescription.trim(),
      description: description.trim() || shortDescription.trim(),
      categoryId,
      category: selectedCategory?.name || 'General',
      subcategory,
      tags,
      price: Number(price),
      originalPrice: Number(originalPrice) || Number(price),
      language,
      pages: Number(pages) || 200,
      fileFormat,
      fileSize,
      coverImage:
        coverImage ||
        generateBookCover({
          title,
          author,
          category: selectedCategory?.name || 'Digital Edition',
          bgStart: '#0F172A',
          bgEnd: '#1E1B4B',
          accent: '#E11D48',
          motif: 'prism',
        }),
      previewImages,
      previewVideos,
      pdfFileName: pdfFileName || `${slugify(title)}.pdf`,
      pdfFileSize: pdfFileSize || fileSize,
      status: targetStatus || status,
      isFeatured,
      isBestSeller,
      seoTitle: `${title.trim()} | Educational Downloadable Ebook`,
      seoDescription: shortDescription.trim(),
    });
  };

  return (
    <div className="space-y-6">
      {/* 1. Basic Information */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
        <h2 className="text-base font-extrabold text-slate-900">1. Basic Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">E-Book Title *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Full-Stack TypeScript Mastery"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-indigoPro-600"
            />
          </div>


          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Category</label>
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
            >
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Subcategory</label>
            <select
              value={subcategory}
              onChange={(e) => setSubcategory(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
            >
              {availableSubcategories.length > 0 ? (
                availableSubcategories.map((sub) => (
                  <option key={sub} value={sub}>
                    {sub}
                  </option>
                ))
              ) : (
                <option value="General">General</option>
              )}
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Short Description
            </label>
            <input
              type="text"
              value={shortDescription}
              onChange={(e) => setShortDescription(e.target.value)}
              placeholder="One-line summary shown on product cards and header"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-indigoPro-600"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Full Description
            </label>
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Detailed overview of chapters, target audience, and key insights..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-indigoPro-600"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Tags</label>
            <div className="flex flex-wrap gap-2 mb-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-50 text-indigoPro-700 text-xs font-bold"
                >
                  {tag}
                  <button
                    type="button"
                    onClick={() => setTags(tags.filter((t) => t !== tag))}
                    className="hover:text-rose-600"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAddTag(e)}
                placeholder="Type tag & press Enter"
                className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
              />
              <button
                type="button"
                onClick={handleAddTag}
                className="px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-bold inline-flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" /> Add
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Pricing & Book Specs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <h2 className="text-base font-extrabold text-slate-900">2. Pricing</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Selling Price (₹)
              </label>
              <input
                type="number"
                min="0"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Original Price (₹)
              </label>
              <input
                type="number"
                min="0"
                value={originalPrice}
                onChange={(e) => setOriginalPrice(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Discount % (Auto)
              </label>
              <div className="px-3.5 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-extrabold">
                {discountPercent}% OFF
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <h2 className="text-base font-extrabold text-slate-900">3. Book Information</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Language</label>
              <input
                type="text"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Number of Pages
              </label>
              <input
                type="number"
                value={pages}
                onChange={(e) => setPages(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">File Format</label>
              <select
                value={fileFormat}
                onChange={(e) => setFileFormat(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm bg-white"
              >
                <option value="PDF">PDF</option>
                <option value="PDF + EPUB">PDF + EPUB</option>
                <option value="EPUB">EPUB</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">File Size</label>
              <input
                type="text"
                value={fileSize}
                onChange={(e) => setFileSize(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
              />
            </div>
          </div>
        </section>
      </div>

      {/* 4. Media Upload (Mock Cloudinary-Ready Drag & Drop) */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-extrabold text-slate-900">
              4. Media Upload (Mock Cloudinary-Ready Interface)
            </h2>
            <p className="text-xs text-slate-500">
              Drag &amp; drop files to simulate upload progress and preview assets locally.
            </p>
          </div>
          <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigoPro-700 text-[11px] font-bold">
            Cloudinary Ready Adapter
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Cover Image Dropzone */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700">Cover Image</label>
              <button
                type="button"
                onClick={handleGenerateCover}
                className="inline-flex items-center gap-1 text-xs font-bold text-indigoPro-600 hover:underline"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Auto-Generate Editorial Cover
              </button>
            </div>

            <div
              onDragOver={(e) => {
                e.preventDefault();
                setCoverDragOver(true);
              }}
              onDragLeave={() => setCoverDragOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                setCoverDragOver(false);
                handleCoverFile(e.dataTransfer.files?.[0]);
              }}
              className={`border-2 border-dashed rounded-2xl p-5 text-center transition-colors ${coverDragOver
                  ? 'border-indigoPro-600 bg-indigo-50/50'
                  : 'border-slate-300 bg-slate-50/60'
                }`}
            >
              <div className="flex flex-col sm:flex-row items-center gap-4">
                {coverImage ? (
                  <img
                    src={coverImage}
                    alt="Cover preview"
                    className="w-20 aspect-[3/4] object-cover rounded-lg shadow-md shrink-0"
                  />
                ) : (
                  <div className="w-20 aspect-[3/4] rounded-lg bg-slate-200 flex items-center justify-center text-slate-400 shrink-0">
                    <ImageIcon className="w-6 h-6" />
                  </div>
                )}

                <div className="flex-1 text-left">
                  <p className="text-xs font-bold text-slate-800">
                    Drop cover image here, or browse
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Recommended 600×800px PNG or JPG
                  </p>
                  <label className="mt-2.5 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 cursor-pointer">
                    <UploadCloud className="w-3.5 h-3.5" />
                    Choose Cover
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleCoverFile(e.target.files?.[0])}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              {coverUploadProgress > 0 && (
                <div className="mt-4">
                  <div className="flex justify-between text-[11px] font-semibold text-slate-600 mb-1">
                    <span>
                      {coverUploadProgress === 100
                        ? 'Cover Ready (Simulated CDN)'
                        : 'Uploading cover...'}
                    </span>
                    <span>{coverUploadProgress}%</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden">
                    <div
                      className="h-full bg-emerald-500 transition-all duration-150"
                      style={{ width: `${coverUploadProgress}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* PDF File Dropzone */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-slate-700 block">E-Book PDF File</label>
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setPdfDragOver(true);
              }}
              onDragLeave={() => setPdfDragOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                setPdfDragOver(false);
                handlePdfFile(e.dataTransfer.files?.[0]);
              }}
              className={`border-2 border-dashed rounded-2xl p-5 transition-colors ${pdfDragOver
                  ? 'border-indigoPro-600 bg-indigo-50/50'
                  : 'border-slate-300 bg-slate-50/60'
                }`}
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-rose-50 text-brand-600 flex items-center justify-center shrink-0">
                  <FileText className="w-6 h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-slate-800 truncate">
                    {pdfFileName ? pdfFileName : 'Drop PDF or EPUB file here'}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    {pdfFileSize
                      ? `Size: ${pdfFileSize} • Verified Mock Asset`
                      : 'Max 100 MB • Mock local file reader'}
                  </p>
                  <label className="mt-2.5 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 cursor-pointer">
                    <UploadCloud className="w-3.5 h-3.5" />
                    Choose PDF File
                    <input
                      type="file"
                      accept=".pdf,.epub"
                      onChange={(e) => handlePdfFile(e.target.files?.[0])}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              {pdfUploadProgress > 0 && (
                <div className="mt-4">
                  <div className="flex justify-between text-[11px] font-semibold text-slate-600 mb-1">
                    <span className="inline-flex items-center gap-1">
                      {pdfUploadProgress === 100 && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      )}
                      {pdfUploadProgress === 100 ? 'PDF Asset Staged' : 'Simulating upload...'}
                    </span>
                    <span>{pdfUploadProgress}%</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden">
                    <div
                      className="h-full bg-indigoPro-600 transition-all duration-150"
                      style={{ width: `${pdfUploadProgress}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sub-Images & Preview Videos */}
        <div className="pt-4 border-t border-slate-100 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Sub-Images */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <ImageIcon className="w-4 h-4 text-indigoPro-600" />
                Sub-Images Gallery ({previewImages.length})
              </label>
              <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigoPro-50 hover:bg-indigoPro-100 text-indigoPro-700 text-xs font-bold cursor-pointer">
                <UploadCloud className="w-3.5 h-3.5" />
                Upload Sub-Images
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) => {
                    handleSubImagesUpload(e.target.files);
                    e.target.value = '';
                  }}
                  className="hidden"
                />
              </label>
            </div>

            <div className="flex gap-2">
              <input
                type="url"
                value={subImageUrlInput}
                onChange={(e) => setSubImageUrlInput(e.target.value)}
                placeholder="Or paste sub-image URL..."
                className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-xs"
              />
              <button
                type="button"
                onClick={handleAddSubImageUrl}
                className="px-3 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800"
              >
                Add
              </button>
            </div>

            {previewImages.length > 0 ? (
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-2.5">
                {previewImages.map((imgSrc, idx) => (
                  <div
                    key={`${idx}-${imgSrc.slice(0, 24)}`}
                    className="relative group aspect-[3/4] rounded-xl overflow-hidden border border-slate-200 bg-slate-50"
                  >
                    <img
                      src={imgSrc}
                      alt={`Sub-image ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setPreviewImages((prev) => prev.filter((_, i) => i !== idx))
                      }
                      aria-label={`Remove sub-image ${idx + 1}`}
                      className="absolute top-1 right-1 w-5 h-5 rounded-full bg-red-600 text-white flex items-center justify-center opacity-90 hover:opacity-100 shadow-sm"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-[11px] text-slate-400">
                No custom sub-images added yet. Upload images or paste URLs above.
              </p>
            )}
          </div>

          {/* Preview Videos */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <Video className="w-4 h-4 text-red-600" />
                Preview Videos ({previewVideos.length})
              </label>
              <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 text-xs font-bold cursor-pointer">
                <UploadCloud className="w-3.5 h-3.5" />
                Upload Video
                <input
                  type="file"
                  accept="video/mp4,video/webm,video/*"
                  onChange={(e) => {
                    handleVideoFileUpload(e.target.files?.[0]);
                    e.target.value = '';
                  }}
                  className="hidden"
                />
              </label>
            </div>

            <div className="flex gap-2">
              <input
                type="url"
                value={videoUrlInput}
                onChange={(e) => setVideoUrlInput(e.target.value)}
                placeholder="Paste YouTube, Vimeo, or MP4 video URL..."
                className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-xs"
              />
              <button
                type="button"
                onClick={handleAddVideoUrl}
                className="px-3 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800"
              >
                Add
              </button>
            </div>

            {previewVideos.length > 0 ? (
              <div className="space-y-2">
                {previewVideos.map((vid, idx) => {
                  const vidUrl = typeof vid === 'string' ? vid : vid?.url || '';
                  return (
                    <div
                      key={`${idx}-${vidUrl.slice(0, 24)}`}
                      className="flex items-center justify-between gap-2 p-2.5 rounded-xl border border-slate-200 bg-slate-50"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="w-7 h-7 rounded-lg bg-red-100 text-red-600 flex items-center justify-center shrink-0">
                          <Play className="w-3.5 h-3.5 fill-current" />
                        </span>
                        <span className="text-xs font-medium text-slate-700 truncate">
                          {vidUrl.startsWith('data:video')
                            ? `Uploaded Video #${idx + 1}`
                            : vidUrl}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setPreviewVideos((prev) => prev.filter((_, i) => i !== idx))
                        }
                        aria-label={`Remove video ${idx + 1}`}
                        className="p-1 text-red-600 hover:bg-red-50 rounded-lg shrink-0"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-[11px] text-slate-400">
                No preview videos added yet. Add a YouTube/Vimeo/MP4 link or upload a short clip.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* 5. Publishing */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
        <h2 className="text-base font-extrabold text-slate-900">5. Publishing</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white font-semibold"
            >
              <option value="Published">Published (Live on Storefront)</option>
              <option value="Draft">Draft (Hidden)</option>
            </select>
          </div>

          <label className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 cursor-pointer">
            <div>
              <p className="text-xs font-bold text-slate-900">Featured Book</p>
              <p className="text-[11px] text-slate-500">Spotlight on homepage</p>
            </div>
            <input
              type="checkbox"
              checked={isFeatured}
              onChange={(e) => setIsFeatured(e.target.checked)}
              className="accent-indigoPro-600 w-4 h-4"
            />
          </label>

          <label className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 cursor-pointer">
            <div>
              <p className="text-xs font-bold text-slate-900">Best Seller</p>
              <p className="text-[11px] text-slate-500">Show bestseller ribbon</p>
            </div>
            <input
              type="checkbox"
              checked={isBestSeller}
              onChange={(e) => setIsBestSeller(e.target.checked)}
              className="accent-indigoPro-600 w-4 h-4"
            />
          </label>
        </div>
      </section>

      {/* Action Footer */}
      <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={() => navigate('/admin/ebooks')}
          className="px-5 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-sm font-bold text-slate-700"
        >
          Cancel
        </button>

        {mode === 'create' ? (
          <>
            <button
              type="button"
              onClick={() => handleFormSubmit('Draft')}
              className="px-5 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-sm font-bold text-slate-800"
            >
              Save as Draft
            </button>
            <button
              type="button"
              onClick={() => handleFormSubmit('Published')}
              className="px-6 py-2.5 rounded-xl bg-indigoPro-600 hover:bg-indigoPro-700 text-white text-sm font-bold shadow-sm"
            >
              Publish E-Book
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={() => handleFormSubmit(status)}
            className="px-6 py-2.5 rounded-xl bg-indigoPro-600 hover:bg-indigoPro-700 text-white text-sm font-bold shadow-sm"
          >
            Save Changes
          </button>
        )}
      </div>
    </div>
  );
}
