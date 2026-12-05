import { useEffect, useMemo, useState, type ChangeEvent, type FormEvent } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { sampleReviews, type StoredReview } from '../data/reviews';
import { Lightbox, type LightboxImage } from './Lightbox';
import { SectionHeading } from './SectionHeading';

const STORAGE_KEY = 'woobin-reviews-v1';
const MAX_PHOTOS = 3;
const MAX_FILE_SIZE = 5 * 1024 * 1024;

function readReviews(): StoredReview[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StoredReview[]) : [];
  } catch {
    return [];
  }
}

function compressImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      try {
        const scale = Math.min(1, 800 / image.width);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(image.width * scale);
        canvas.height = Math.round(image.height * scale);
        const context = canvas.getContext('2d');
        if (!context) throw new Error('Canvas unavailable');
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.7));
      } catch (error) {
        reject(error);
      } finally {
        URL.revokeObjectURL(url);
      }
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Image read failed'));
    };
    image.src = url;
  });
}

export function Reviews() {
  const { language, t } = useLanguage();
  const [reviews, setReviews] = useState<StoredReview[]>([]);
  const [name, setName] = useState('');
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [photoData, setPhotoData] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [lightbox, setLightbox] = useState<{ images: LightboxImage[]; index: number | null }>({
    images: [],
    index: null,
  });

  useEffect(() => {
    setReviews(readReviews());
  }, []);

  const allReviews = useMemo(
    () =>
      [...reviews, ...sampleReviews]
        .map((review) => ({
          ...review,
          displayComment: 'sample' in review && review.sample
            ? review.comment[language]
            : (review as StoredReview).comment,
        }))
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
    [reviews, language],
  );

  const saveReviews = (next: StoredReview[]): boolean => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setReviews(next);
      return true;
    } catch {
      setError(t.reviews.errors.storage);
      return false;
    }
  };

  const handlePhotos = async (event: ChangeEvent<HTMLInputElement>) => {
    setError('');
    const files = Array.from(event.target.files ?? []);
    event.target.value = '';
    if (photoData.length + files.length > MAX_PHOTOS) {
      setError(t.reviews.errors.tooManyPhotos);
      return;
    }
    const compressed: string[] = [];
    for (const file of files) {
      if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
        setError(t.reviews.errors.fileType);
        return;
      }
      if (file.size > MAX_FILE_SIZE) {
        setError(t.reviews.errors.fileSize);
        return;
      }
      try {
        compressed.push(await compressImage(file));
      } catch {
        setError(t.reviews.errors.imageRead);
        return;
      }
    }
    setPhotoData((current) => [...current, ...compressed].slice(0, MAX_PHOTOS));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setMessage('');
    if (!comment.trim()) {
      setError(t.reviews.errors.required);
      return;
    }
    if (comment.length > 500) {
      setError(t.reviews.errors.tooLong);
      return;
    }
    if (rating < 1) {
      setError(t.reviews.errors.rating);
      return;
    }
    setBusy(true);
    const review: StoredReview = {
      id:
        typeof crypto !== 'undefined' && 'randomUUID' in crypto
          ? crypto.randomUUID()
          : `review-${Date.now()}`,
      name: name.trim() || t.reviews.anonymous,
      rating,
      comment: comment.trim(),
      createdAt: new Date().toISOString(),
      photos: photoData,
    };
    const saved = saveReviews([review, ...reviews]);
    setBusy(false);
    if (saved) {
      setName('');
      setRating(0);
      setComment('');
      setPhotoData([]);
      setMessage(t.reviews.success);
    }
  };

  const handleDelete = (id: string) => {
    if (!window.confirm(t.reviews.deleteConfirm)) return;
    saveReviews(reviews.filter((review) => review.id !== id));
  };

  const openPhotos = (photos: string[], nameValue: string) => {
    setLightbox({
      images: photos.map((src, index) => ({
        id: `${nameValue}-${index}`,
        src,
        alt: `${t.reviews.photosLabel}: ${nameValue}`,
      })),
      index: 0,
    });
  };

  return (
    <section id="reviews" aria-labelledby="reviews-title" className="bg-cream py-20 sm:py-28">
      <div className="shell">
        <SectionHeading
          id="reviews-title"
          kicker={t.reviews.kicker}
          title={t.reviews.title}
          description={t.reviews.intro}
          align="center"
        />

        <p className="mx-auto mt-5 max-w-2xl rounded-full bg-gold/20 px-4 py-2 text-center text-xs font-bold text-ink">
          {t.reviews.storageNote}
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <form
            onSubmit={handleSubmit}
            data-reveal
            className="rounded-3xl border border-gochujang/10 bg-white p-6 shadow-xl shadow-ink/5 sm:p-8"
          >
            <h3 className="text-xl font-black">{t.reviews.formTitle}</h3>

            <div className="mt-5">
              <label htmlFor="review-name" className="text-sm font-bold">
                {t.reviews.nameLabel}
              </label>
              <input
                id="review-name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder={t.reviews.namePlaceholder}
                maxLength={60}
                className="mt-2 w-full rounded-xl border border-ink/15 bg-cream/50 px-4 py-3 text-sm outline-none"
              />
            </div>

            <div className="mt-5">
              <p className="text-sm font-bold">{t.reviews.ratingLabel}</p>
              <div className="mt-2 flex gap-1" role="group" aria-label={t.reviews.ratingLabel}>
                {[1, 2, 3, 4, 5].map((value) => (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={rating === value}
                    aria-label={`${value} / 5`}
                    onClick={() => setRating(value)}
                    className={`text-3xl leading-none transition-colors ${
                      value <= rating ? 'text-gold' : 'text-ink/20 hover:text-gold/60'
                    }`}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="review-comment" className="text-sm font-bold">
                {t.reviews.commentLabel}
              </label>
              <textarea
                id="review-comment"
                value={comment}
                onChange={(event) => setComment(event.target.value)}
                placeholder={t.reviews.commentPlaceholder}
                maxLength={500}
                rows={5}
                className="mt-2 w-full resize-y rounded-xl border border-ink/15 bg-cream/50 px-4 py-3 text-sm outline-none"
              />
              <p className="mt-1 text-right text-xs text-ink-soft">{comment.length} / 500</p>
            </div>

            <div className="mt-4">
              <p className="text-sm font-bold">{t.reviews.photoLabel}</p>
              <p className="mt-1 text-xs leading-relaxed text-ink-soft">{t.reviews.photoHelp}</p>
              <label className="mt-3 inline-flex cursor-pointer items-center rounded-full border border-ink/15 bg-white px-4 py-2 text-xs font-bold shadow-sm hover:bg-cream-deep">
                {t.reviews.addPhotos}
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  multiple
                  onChange={handlePhotos}
                  className="sr-only"
                />
              </label>

              {photoData.length ? (
                <ul className="mt-3 flex flex-wrap gap-2">
                  {photoData.map((photo, index) => (
                    <li key={`${photo.slice(-20)}-${index}`} className="relative">
                      <img
                        src={photo}
                        alt=""
                        className="h-20 w-20 rounded-xl object-cover"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setPhotoData((current) => current.filter((_, i) => i !== index))
                        }
                        aria-label={`${t.reviews.removePhoto} ${index + 1}`}
                        className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-ink text-xs font-black text-white"
                      >
                        ×
                      </button>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>

            <div aria-live="polite" className="mt-4 min-h-5 text-sm">
              {error ? <p className="font-bold text-rose-700">{error}</p> : null}
              {message ? <p className="font-bold text-emerald-700">{message}</p> : null}
            </div>

            <button type="submit" disabled={busy} className="btn-primary mt-4 w-full disabled:opacity-60">
              {busy ? t.reviews.saving : t.reviews.submit}
            </button>
          </form>

          <div className="space-y-4">
            {reviews.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-gochujang/25 bg-white/60 p-5 text-sm text-ink-soft">
                <p className="font-black text-ink">{t.reviews.emptyTitle}</p>
                <p className="mt-1 leading-relaxed">{t.reviews.emptyBody}</p>
              </div>
            ) : null}

            {allReviews.map((review) => {
              const isSample = 'sample' in review && review.sample;
              return (
                <article
                  key={review.id}
                  data-reveal
                  className="rounded-2xl border border-gochujang/10 bg-white p-5 shadow-sm"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-black">{review.name}</p>
                      <p className="mt-0.5 text-xs text-ink-soft">
                        {new Intl.DateTimeFormat(language === 'ko' ? 'ko-KR' : 'en-US', {
                          dateStyle: 'medium',
                        }).format(new Date(review.createdAt))}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      {isSample ? (
                        <span className="rounded-full bg-gold/25 px-2.5 py-1 text-[0.65rem] font-black text-ink">
                          {t.reviews.sampleBadge}
                        </span>
                      ) : (
                        <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-[0.65rem] font-black text-emerald-800">
                          {t.reviews.yourReview}
                        </span>
                      )}
                      <span aria-label={`${review.rating} / 5`} className="text-sm text-gold">
                        {'★'.repeat(review.rating)}
                        <span className="text-ink/20">{'★'.repeat(5 - review.rating)}</span>
                      </span>
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                    {review.displayComment}
                  </p>

                  {review.photos.length ? (
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {review.photos.map((photo, index) => (
                        <li key={`${review.id}-photo-${index}`}>
                          <button type="button" onClick={() => openPhotos(review.photos, review.name)}>
                            <img
                              src={photo}
                              alt={`${t.reviews.photosLabel}: ${review.name}`}
                              className="h-20 w-20 rounded-xl object-cover"
                            />
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {!isSample ? (
                    <button
                      type="button"
                      onClick={() => handleDelete(review.id)}
                      className="mt-4 text-xs font-bold text-rose-700 underline underline-offset-4"
                    >
                      {t.reviews.delete}
                    </button>
                  ) : null}
                </article>
              );
            })}
          </div>
        </div>
      </div>

      <Lightbox
        images={lightbox.images}
        index={lightbox.index}
        onClose={() => setLightbox((current) => ({ ...current, index: null }))}
        onNavigate={(nextIndex) =>
          setLightbox((current) => ({ ...current, index: nextIndex }))
        }
      />
    </section>
  );
}
