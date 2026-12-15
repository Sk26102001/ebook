import React, { createContext, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import {
  initialEbooks,
  initialCategories,
  initialHomepageContent,
  initialReviews,
} from '../data/mockData';
import { calculateDiscount, generateId, slugify } from '../utils/formatters';
import defaultBookCoverImg from '../assets/covers/dino.jpg';

const EbookContext = createContext(null);

const LEGACY_CATEGORY_NAMES = new Set([
  'Technology & AI',
  'Business & Startups',
  'Finance & Investing',
  'Self-Growth & Mindset',
  'Design & Creative',
  'Competitive Exams',
  'Fiction & Literature',
  'Health & Wellness',
]);

export function EbookProvider({ children }) {
  const [storedCategories, setCategories] = useLocalStorage('rv_categories', initialCategories);

  // Merge any newly introduced built-in categories when upgrading stored state, plus legacy cleanup
  const storedCatList = storedCategories || initialCategories;
  const mergedRawCategories = !storedCatList.some((c) => c.id === 'cat-dinos')
    ? [
        ...storedCatList,
        ...initialCategories.filter((ic) => !storedCatList.some((sc) => sc.id === ic.id)),
      ]
    : storedCatList;

  // Upgrade legacy category images and names to relatable children's themes
  const categories = mergedRawCategories.map((cat) => {
    const freshMatch = initialCategories.find((c) => c.id === cat.id);
    const isBuiltInOrSvg =
      typeof cat.image === 'string' &&
      (cat.image.startsWith('data:image/svg+xml') || cat.image.startsWith('/assets/'));
    const hasLegacyName = LEGACY_CATEGORY_NAMES.has(cat.name);

    if (freshMatch && (isBuiltInOrSvg || hasLegacyName)) {
      return {
        ...cat,
        ...(hasLegacyName
          ? {
            name: freshMatch.name,
            slug: freshMatch.slug,
            description: freshMatch.description,
            subcategories: freshMatch.subcategories,
          }
          : {}),
        ...(isBuiltInOrSvg ? { image: freshMatch.image } : {}),
      };
    }
    return cat;
  });

  const [storedEbooks, setEbooks] = useLocalStorage('rv_ebooks', initialEbooks);

  // Merge newly added catalog books when upgrading stored localStorage snapshots
  const storedEbookList = storedEbooks || initialEbooks;
  const mergedRawEbooks = !storedEbookList.some((b) => b.id === 'ebk-119')
    ? [
        ...storedEbookList,
        ...initialEbooks.filter((ib) => !storedEbookList.some((sb) => sb.id === ib.id)),
      ]
    : storedEbookList;

  // Upgrade legacy SVG covers and legacy adult category names to children's categories
  const ebooks = mergedRawEbooks.map((book) => {
    const freshMatch = initialEbooks.find((b) => b.id === book.id);
    const isBuiltInOrSvg =
      typeof book.coverImage === 'string' &&
      (book.coverImage.startsWith('data:image/svg+xml') || book.coverImage.startsWith('/assets/'));
    const hasLegacyCategory = LEGACY_CATEGORY_NAMES.has(book.category);
    const matchedCat = categories.find((c) => c.id === book.categoryId);

    if (isBuiltInOrSvg || hasLegacyCategory) {
      return {
        ...book,
        ...(isBuiltInOrSvg && freshMatch ? { coverImage: freshMatch.coverImage } : {}),
        ...(hasLegacyCategory
          ? {
            category: matchedCat?.name || freshMatch?.category || book.category,
            subcategory: freshMatch?.subcategory || book.subcategory,
          }
          : {}),
      };
    }
    return book;
  });
  const [storedHomepageContent, setHomepageContent] = useLocalStorage(
    'rv_homepage_content',
    initialHomepageContent
  );

  const storedFeaturedCats = storedHomepageContent?.featuredCategoryIds;
  const mergedFeaturedCategoryIds =
    Array.isArray(storedFeaturedCats) &&
    storedFeaturedCats.length > 0 &&
    storedFeaturedCats.length <= 8 &&
    !storedFeaturedCats.includes('cat-dinos')
      ? Array.from(new Set([...storedFeaturedCats, ...initialHomepageContent.featuredCategoryIds]))
      : storedFeaturedCats || initialHomepageContent.featuredCategoryIds;

  const storedTrendingIds = storedHomepageContent?.trendingBookIds;
  const mergedTrendingBookIds =
    Array.isArray(storedTrendingIds) &&
    storedTrendingIds.length > 0 &&
    storedTrendingIds.length <= 8 &&
    !storedTrendingIds.includes('ebk-119')
      ? Array.from(new Set([...storedTrendingIds, ...initialHomepageContent.trendingBookIds]))
      : storedTrendingIds || initialHomepageContent.trendingBookIds;

  // Hydrate missing or legacy SVG/asset/adult hero content with children's defaults
  const LEGACY_HERO_PATTERN = /tech\s*&\s*ai|indian book fest|career,\s*mindset|nifty|react|exam prep/i;
  const homepageContent = {
    ...initialHomepageContent,
    ...storedHomepageContent,
    featuredCategoryIds: mergedFeaturedCategoryIds,
    trendingBookIds: mergedTrendingBookIds,
    announcementText:
      storedHomepageContent?.announcementText &&
      !/book fest|500\+\s*e-books/i.test(storedHomepageContent.announcementText)
        ? storedHomepageContent.announcementText
        : initialHomepageContent.announcementText,
    heroSlides: (storedHomepageContent?.heroSlides || initialHomepageContent.heroSlides).map(
      (slide, idx) => {
        const defaultSlide =
          initialHomepageContent.heroSlides[idx % initialHomepageContent.heroSlides.length];
        const isLegacyBanner =
          !slide.bannerImage ||
          (typeof slide.bannerImage === 'string' &&
            (slide.bannerImage.startsWith('data:image/svg+xml') ||
              slide.bannerImage.startsWith('/assets/')));
        const hasLegacyCopy =
          LEGACY_HERO_PATTERN.test(slide.badge || '') ||
          LEGACY_HERO_PATTERN.test(slide.title || '');
        if (hasLegacyCopy && defaultSlide) {
          return {
            ...defaultSlide,
            isActive: slide.isActive ?? defaultSlide.isActive,
            showTextOverlay: slide.showTextOverlay ?? defaultSlide.showTextOverlay,
            bannerImage: isLegacyBanner ? defaultSlide.bannerImage : slide.bannerImage,
          };
        }
        return {
          isActive: true,
          showTextOverlay: true,
          ...slide,
          badge: /spotlight|tech\s*&\s*ai/i.test(slide.badge || '') ? '' : slide.badge,
          bannerImage: isLegacyBanner ? defaultSlide?.bannerImage : slide.bannerImage,
        };
      }
    ),
    promoBanners: (storedHomepageContent?.promoBanners || initialHomepageContent.promoBanners).map(
      (banner, idx) => {
        const defaultPromo =
          initialHomepageContent.promoBanners[idx % initialHomepageContent.promoBanners.length];
        const hasValidImage =
          banner.image &&
          !(typeof banner.image === 'string' &&
            (banner.image.startsWith('data:image/svg+xml') || banner.image.startsWith('/assets/')));
        return {
          ...defaultPromo,
          ...banner,
          image: hasValidImage ? banner.image : defaultPromo?.image,
        };
      }
    ),
  };
  const [reviews, setReviews] = useLocalStorage('rv_reviews', initialReviews);

  const publishedEbooks = ebooks.filter((b) => {
    const cat = categories.find((c) => c.id === b.categoryId);
    const categoryActive = cat ? cat.isActive : true;
    return b.status === 'Published' && categoryActive;
  });

  const activeCategories = categories.filter((c) => c.isActive);

  const addEbook = (bookData) => {
    const selectedCategory = categories.find((c) => c.id === bookData.categoryId);
    const discountPercent = calculateDiscount(bookData.price, bookData.originalPrice);
    const coverImage = bookData.coverImage || defaultBookCoverImg;

    const newBook = {
      id: generateId('ebk').toLowerCase(),
      title: bookData.title.trim(),
      author: bookData.author.trim(),
      shortDescription: bookData.shortDescription?.trim() || '',
      description: bookData.description?.trim() || bookData.shortDescription?.trim() || '',
      categoryId: bookData.categoryId,
      category: selectedCategory?.name || bookData.category || 'General',
      subcategory: bookData.subcategory || '',
      tags: Array.isArray(bookData.tags) ? bookData.tags : [],
      price: Number(bookData.price) || 0,
      originalPrice: Number(bookData.originalPrice) || Number(bookData.price) || 0,
      discountPercent,
      rating: 4.8,
      reviewCount: 0,
      sales: 0,
      status: bookData.status || 'Published',
      isFeatured: Boolean(bookData.isFeatured),
      isBestSeller: Boolean(bookData.isBestSeller),
      isTrending: Boolean(bookData.isFeatured),
      language: bookData.language || 'English',
      pages: Number(bookData.pages) || 180,
      fileFormat: bookData.fileFormat || 'PDF',
      fileSize: bookData.fileSize || '12.5 MB',
      coverImage,
      pdfFileName: bookData.pdfFileName || `${slugify(bookData.title)}.pdf`,
      pdfFileSize: bookData.pdfFileSize || bookData.fileSize || '12.5 MB',
      toc:
        bookData.toc && bookData.toc.length > 0
          ? bookData.toc
          : [
            { chapter: 'Chapter 1', title: 'Core Foundations & Mental Models', pages: '1 – 45' },
            { chapter: 'Chapter 2', title: 'Applied Frameworks & Case Studies', pages: '46 – 112' },
            { chapter: 'Chapter 3', title: 'Execution Blueprint & Checklists', pages: '113 – 180' },
          ],
      whatYouLearn:
        bookData.whatYouLearn && bookData.whatYouLearn.length > 0
          ? bookData.whatYouLearn
          : [
            `Practical mastery of ${bookData.title}`,
            'Actionable step-by-step templates and real-world workflows',
            'Formatted cleanly for desktop, tablet, and e-reader PDF apps',
          ],
      seoTitle: bookData.seoTitle || `${bookData.title} | Educational Downloadable Ebook`,
      seoDescription: bookData.seoDescription || bookData.shortDescription || '',
      createdAt: new Date().toISOString(),
    };

    setEbooks((prev) => [newBook, ...prev]);
    return newBook;
  };

  const updateEbook = (id, updates) => {
    const selectedCategory = categories.find((c) => c.id === updates.categoryId);
    setEbooks((prev) =>
      prev.map((book) => {
        if (book.id !== id) return book;
        const nextPrice = updates.price !== undefined ? Number(updates.price) : book.price;
        const nextOrig =
          updates.originalPrice !== undefined ? Number(updates.originalPrice) : book.originalPrice;
        return {
          ...book,
          ...updates,
          category: selectedCategory ? selectedCategory.name : updates.category || book.category,
          price: nextPrice,
          originalPrice: nextOrig,
          discountPercent: calculateDiscount(nextPrice, nextOrig),
        };
      })
    );
  };

  const deleteEbook = (id) => {
    setEbooks((prev) => prev.filter((b) => b.id !== id));
  };

  const toggleEbookStatus = (id) => {
    setEbooks((prev) =>
      prev.map((b) =>
        b.id === id ? { ...b, status: b.status === 'Published' ? 'Draft' : 'Published' } : b
      )
    );
  };

  const incrementBooksSales = (items) => {
    const soldIds = new Set(items.map((i) => i.bookId || i.id));
    setEbooks((prev) =>
      prev.map((book) => (soldIds.has(book.id) ? { ...book, sales: (book.sales || 0) + 1 } : book))
    );
  };

  const addCategory = (catData) => {
    const newCat = {
      id: generateId('cat').toLowerCase(),
      name: catData.name.trim(),
      slug: slugify(catData.name),
      description: catData.description?.trim() || '',
      subcategories: Array.isArray(catData.subcategories) ? catData.subcategories : [],
      isActive: catData.isActive !== undefined ? Boolean(catData.isActive) : true,
      icon: catData.icon || 'BookOpen',
      image:
        catData.image ||
        generateCategoryArtwork({
          name: catData.name,
          bgStart: '#EEF2FF',
          bgEnd: '#E0E7FF',
          accent: '#4F46E5',
        }),
    };
    setCategories((prev) => [...prev, newCat]);
    return newCat;
  };

  const updateCategory = (id, updates) => {
    setCategories((prev) =>
      prev.map((cat) =>
        cat.id === id
          ? {
            ...cat,
            ...updates,
            slug: updates.name ? slugify(updates.name) : cat.slug,
          }
          : cat
      )
    );
    if (updates.name) {
      setEbooks((prev) =>
        prev.map((book) => (book.categoryId === id ? { ...book, category: updates.name } : book))
      );
    }
  };

  const deleteCategory = (id) => {
    setCategories((prev) => prev.filter((cat) => cat.id !== id));
  };

  const toggleCategoryStatus = (id) => {
    setCategories((prev) =>
      prev.map((cat) => (cat.id === id ? { ...cat, isActive: !cat.isActive } : cat))
    );
  };

  const updateHomepageContent = (nextContent) => {
    setHomepageContent(nextContent);
  };

  const syncBookRating = (bookId, nextReviewsList) => {
    const approved = nextReviewsList.filter((r) => r.bookId === bookId && r.status === 'Approved');
    const count = approved.length;
    if (count === 0) return;
    const avg = Number((approved.reduce((sum, r) => sum + r.rating, 0) / count).toFixed(1));
    setEbooks((prev) =>
      prev.map((b) => (b.id === bookId ? { ...b, rating: avg, reviewCount: count } : b))
    );
  };

  const addReview = ({ bookId, bookTitle, customerName, rating, comment }) => {
    const newReview = {
      id: generateId('rev').toLowerCase(),
      bookId,
      bookTitle,
      customerName: customerName.trim(),
      rating: Number(rating) || 5,
      comment: comment.trim(),
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };
    setReviews((prev) => [newReview, ...prev]);
    return newReview;
  };

  const updateReviewStatus = (reviewId, status) => {
    let targetBookId = null;
    const nextList = reviews.map((r) => {
      if (r.id === reviewId) {
        targetBookId = r.bookId;
        return { ...r, status };
      }
      return r;
    });
    setReviews(nextList);
    if (targetBookId) {
      syncBookRating(targetBookId, nextList);
    }
  };

  const deleteReview = (reviewId) => {
    const target = reviews.find((r) => r.id === reviewId);
    const nextList = reviews.filter((r) => r.id !== reviewId);
    setReviews(nextList);
    if (target?.bookId) {
      syncBookRating(target.bookId, nextList);
    }
  };

  return (
    <EbookContext.Provider
      value={{
        ebooks,
        publishedEbooks,
        categories,
        activeCategories,
        homepageContent,
        reviews,
        addEbook,
        updateEbook,
        deleteEbook,
        toggleEbookStatus,
        incrementBooksSales,
        addCategory,
        updateCategory,
        deleteCategory,
        toggleCategoryStatus,
        updateHomepageContent,
        addReview,
        updateReviewStatus,
        deleteReview,
      }}
    >
      {children}
    </EbookContext.Provider>
  );
}

export function useEbooks() {
  const ctx = useContext(EbookContext);
  if (!ctx) throw new Error('useEbooks must be used within EbookProvider');
  return ctx;
}
