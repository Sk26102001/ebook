import React, { useState } from 'react';
import {
  Plus,
  Edit3,
  Trash2,
  UploadCloud,
  ToggleLeft,
  ToggleRight,
  X,
  Image as ImageIcon,
  Video,
} from 'lucide-react';
import { useEbooks } from '../../context/EbookContext';
import { useToast } from '../../context/ToastContext';
import StatusBadge from '../../components/common/StatusBadge';
import Modal from '../../components/common/Modal';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import { generateCategoryArtwork } from '../../utils/coverGenerator';

export default function AdminCategoriesPage() {
  const {
    categories,
    ebooks,
    addCategory,
    updateCategory,
    deleteCategory,
    toggleCategoryStatus,
  } = useEbooks();
  const { toast } = useToast();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingCat, setEditingCat] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [mediaType, setMediaType] = useState('image');
  const [videoUrl, setVideoUrl] = useState('');
  const [badgeText, setBadgeText] = useState('');
  const [accentColor, setAccentColor] = useState('rose');
  const [subcategories, setSubcategories] = useState([]);
  const [subInput, setSubInput] = useState('');
  const [isActive, setIsActive] = useState(true);

  const openCreateModal = () => {
    setEditingCat(null);
    setName('');
    setDescription('');
    setImage('');
    setMediaType('image');
    setVideoUrl('');
    setBadgeText('');
    setAccentColor('rose');
    setSubcategories([]);
    setIsActive(true);
    setModalOpen(true);
  };

  const openEditModal = (cat) => {
    setEditingCat(cat);
    setName(cat.name);
    setDescription(cat.description || '');
    setImage(cat.image || '');
    setMediaType(cat.mediaType || (cat.videoUrl ? 'video' : 'image'));
    setVideoUrl(cat.videoUrl || '');
    setBadgeText(cat.badgeText || '');
    setAccentColor(cat.accentColor || 'rose');
    setSubcategories(cat.subcategories || []);
    setIsActive(cat.isActive);
    setModalOpen(true);
  };

  const handleImageUpload = (file) => {
    if (!file || !file.type.startsWith('image/')) {
      toast.error('Please select a valid image file.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setImage(reader.result);
      setMediaType('image');
      toast.success('Category banner image loaded.');
    };
    reader.readAsDataURL(file);
  };

  const handleVideoUpload = (file) => {
    if (!file || !file.type.startsWith('video/')) {
      toast.error('Please select a valid MP4 or WebM video file.');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      toast.error('Please upload videos under 2 MB or paste a YouTube/Vimeo/MP4 URL.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setVideoUrl(reader.result);
      setMediaType('video');
      toast.success('Category video clip loaded.');
    };
    reader.readAsDataURL(file);
  };

  const handleAddSub = () => {
    const val = subInput.trim();
    if (val && !subcategories.includes(val)) {
      setSubcategories([...subcategories, val]);
    }
    setSubInput('');
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error('Category name is required.');
      return;
    }
    const finalImage =
      image ||
      generateCategoryArtwork({
        name: name.trim(),
        bgStart: '#EEF2FF',
        bgEnd: '#E0E7FF',
        accent: '#4F46E5',
      });

    if (editingCat) {
      updateCategory(editingCat.id, {
        name: name.trim(),
        description: description.trim(),
        image: finalImage,
        mediaType,
        videoUrl: videoUrl.trim(),
        badgeText: badgeText.trim(),
        accentColor,
        subcategories,
        isActive,
      });
      toast.success(`Category "${name.trim()}" updated.`);
    } else {
      addCategory({
        name: name.trim(),
        description: description.trim(),
        image: finalImage,
        mediaType,
        videoUrl: videoUrl.trim(),
        badgeText: badgeText.trim(),
        accentColor,
        subcategories,
        isActive,
      });
      toast.success(`Category "${name.trim()}" created.`);
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Category Management</h1>
          <p className="text-sm text-slate-500 mt-1">
            Organize e-books into categories and subcategories. Inactive categories hide from storefront menus.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigoPro-600 hover:bg-indigoPro-700 text-white text-sm font-bold shadow-sm self-start"
        >
          <Plus className="w-4 h-4" />
          Add Category
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {categories.map((cat) => {
          const bookCount = ebooks.filter((b) => b.categoryId === cat.id).length;
          return (
            <div
              key={cat.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs flex flex-col"
            >
              <div className="h-32 bg-slate-100 relative overflow-hidden">
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
                {cat.mediaType === 'video' && cat.videoUrl && (
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-red-600 text-white text-[10px] font-bold shadow-xs">
                    <Video className="w-3 h-3" />
                    Video
                  </span>
                )}
                <div className="absolute top-3 right-3">
                  <StatusBadge status={cat.isActive ? 'Active' : 'Inactive'} />
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900">{cat.name}</h3>
                    <p className="text-xs text-slate-500 mt-0.5">{bookCount} e-books assigned</p>
                  </div>
                </div>

                <p className="text-xs text-slate-600 mt-2.5 line-clamp-2 leading-relaxed">
                  {cat.description}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {(cat.subcategories || []).map((sub) => (
                    <span
                      key={sub}
                      className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[11px] font-semibold"
                    >
                      {sub}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => {
                      toggleCategoryStatus(cat.id);
                      toast.info(
                        `"${cat.name}" ${cat.isActive ? 'deactivated' : 'activated'}.`
                      );
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-indigoPro-600"
                  >
                    {cat.isActive ? (
                      <ToggleRight className="w-5 h-5 text-emerald-600" />
                    ) : (
                      <ToggleLeft className="w-5 h-5 text-slate-400" />
                    )}
                    {cat.isActive ? 'Active' : 'Inactive'}
                  </button>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => openEditModal(cat)}
                      className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-indigoPro-600"
                      aria-label="Edit category"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(cat)}
                      className="p-2 rounded-lg text-slate-500 hover:bg-rose-50 hover:text-rose-600"
                      aria-label="Delete category"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add / Edit Category Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingCat ? 'Edit Category' : 'Add New Category'}
        maxWidth="max-w-lg"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Category Name *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Magical Unicorns"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Description</label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Short description shown on category pages"
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
            />
          </div>

          <div className="space-y-3">
            <label className="block text-xs font-bold text-slate-700">
              Category Media (Image or Video for Shop By Category)
            </label>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setMediaType('image')}
                className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold border transition-colors ${
                  mediaType === 'image'
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-600 border-slate-200'
                }`}
              >
                <ImageIcon className="w-3.5 h-3.5" />
                Image
              </button>
              <button
                type="button"
                onClick={() => setMediaType('video')}
                className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold border transition-colors ${
                  mediaType === 'video'
                    ? 'bg-red-600 text-white border-red-600'
                    : 'bg-white text-slate-600 border-slate-200'
                }`}
              >
                <Video className="w-3.5 h-3.5" />
                Video
              </button>
            </div>

            {mediaType === 'video' ? (
              <div className="space-y-2 p-3 rounded-xl bg-slate-50 border border-slate-200">
                <input
                  type="url"
                  value={videoUrl}
                  onChange={(e) => setVideoUrl(e.target.value)}
                  placeholder="Paste YouTube, Vimeo, or MP4 video URL..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs"
                />
                <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 text-xs font-bold cursor-pointer">
                  <UploadCloud className="w-4 h-4" />
                  Upload Video Clip
                  <input
                    type="file"
                    accept="video/mp4,video/webm,video/*"
                    onChange={(e) => {
                      handleVideoUpload(e.target.files?.[0]);
                      e.target.value = '';
                    }}
                    className="hidden"
                  />
                </label>
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-3">
                {image && (
                  <img src={image} alt="Preview" className="w-20 h-14 object-cover rounded-lg border" />
                )}
                <input
                  type="url"
                  value={typeof image === 'string' && !image.startsWith('data:') ? image : ''}
                  onChange={(e) => setImage(e.target.value)}
                  placeholder="Or paste image URL..."
                  className="flex-1 min-w-[160px] px-3 py-2 rounded-xl border border-slate-200 text-xs"
                />
                <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-bold cursor-pointer">
                  <UploadCloud className="w-4 h-4" />
                  Upload Image
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e.target.files?.[0])}
                    className="hidden"
                  />
                </label>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Badge Text (Optional)
              </label>
              <input
                type="text"
                value={badgeText}
                onChange={(e) => setBadgeText(e.target.value)}
                placeholder="e.g. Starting ₹149"
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Card Color Theme
              </label>
              <select
                value={accentColor}
                onChange={(e) => setAccentColor(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs bg-white font-semibold"
              >
                <option value="rose">Rose Theme</option>
                <option value="indigo">Blue Theme</option>
                <option value="emerald">Emerald Theme</option>
                <option value="amber">Amber Theme</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Subcategories</label>
            <div className="flex flex-wrap gap-1.5 mb-2">
              {subcategories.map((sub) => (
                <span
                  key={sub}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-50 text-indigoPro-700 text-xs font-bold"
                >
                  {sub}
                  <button
                    type="button"
                    onClick={() => setSubcategories(subcategories.filter((s) => s !== sub))}
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={subInput}
                onChange={(e) => setSubInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddSub();
                  }
                }}
                placeholder="Add subcategory..."
                className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-sm"
              />
              <button
                type="button"
                onClick={handleAddSub}
                className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-bold"
              >
                Add
              </button>
            </div>
          </div>

          <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
              className="accent-indigoPro-600"
            />
            Active on Storefront
          </label>

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-indigoPro-600 text-white text-xs font-bold"
            >
              {editingCat ? 'Save Category' : 'Create Category'}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            deleteCategory(deleteTarget.id);
            toast.success(`Category "${deleteTarget.name}" deleted.`);
          }
        }}
        title="Delete Category?"
        message={`Remove "${deleteTarget?.name}"? Existing e-books in this category will remain in the catalog.`}
        confirmText="Delete Category"
      />
    </div>
  );
}
