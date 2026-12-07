import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, ImagePlus, Pencil, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { ProjectItem } from '../data/portfolioData';
import { EditorialImage } from './EditorialImage';

interface ProjectLightboxModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onEditSlot?: () => void;
  currentIndex: number;
  totalCount: number;
}

export function ProjectLightboxModal({
  project,
  onClose,
  onPrev,
  onNext,
  onEditSlot,
  currentIndex,
  totalCount,
}: ProjectLightboxModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onPrev();
      if (event.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [project, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-project-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-light-scrim/75 backdrop-blur-xs"
          onClick={onClose}
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 16, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.985 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-light-surface border border-light-outline-variant rounded-sm text-light-on-surface"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Modal Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-light-surface border-b border-light-outline-variant">
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-label text-label-sm uppercase text-light-primary whitespace-nowrap shrink-0">
                  {project.categoryLabel}
                </span>
                <span className="text-light-outline-variant font-label text-label-sm" aria-hidden="true">
                  /
                </span>
                <span className="font-label text-label-sm uppercase text-light-on-surface-variant truncate tabular-nums">
                  {project.contextLabel}
                </span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="hidden sm:inline font-label text-label-sm uppercase text-light-on-surface-variant tabular-nums mr-2">
                  {String(currentIndex + 1).padStart(2, '0')} / {String(totalCount).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Previous project"
                  className="inline-flex items-center justify-center w-10 h-10 border border-light-outline-variant bg-light-surface text-light-on-surface rounded-sm hover:border-light-primary hover:text-light-primary transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Next project"
                  className="inline-flex items-center justify-center w-10 h-10 border border-light-outline-variant bg-light-surface text-light-on-surface rounded-sm hover:border-light-primary hover:text-light-primary transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close project dossier"
                  className="inline-flex items-center justify-center w-10 h-10 border border-light-outline-variant bg-light-surface text-light-on-surface rounded-sm hover:border-light-primary hover:bg-light-primary hover:text-light-on-primary transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Body Content */}
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 bg-light-surface-container border-b lg:border-b-0 lg:border-r border-light-outline-variant">
                <div className="aspect-[4/3] w-full h-full overflow-hidden">
                  {project.isEditableSlot && !project.imageUrl ? (
                    <div className="w-full h-full bg-light-surface-container-high flex flex-col items-center justify-center p-8 text-center gap-3">
                      <ImagePlus className="w-8 h-8 text-light-primary" aria-hidden="true" />
                      <span className="font-headline italic text-title-lg text-light-on-surface">
                        Editable Visual &amp; Case Study Slot
                      </span>
                      <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                        {project.categoryLabel}
                      </span>
                    </div>
                  ) : (
                    <EditorialImage
                      src={project.imageUrl}
                      alt={project.imageAlt}
                      fallbackTitle={project.title}
                      fallbackSubtitle={project.categoryLabel}
                      className={`w-full h-full object-cover ${
                        project.imagePosition === 'top' ? 'object-top' : 'object-center'
                      }`}
                    />
                  )}
                </div>
              </div>

              <div className="lg:col-span-5 p-6 md:p-8 flex flex-col justify-between gap-6 bg-light-surface-container-low">
                <div className="flex flex-col gap-5">
                  <h2
                    id="lightbox-project-title"
                    className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance"
                  >
                    {project.title}
                  </h2>

                  <p className="font-body text-body-md text-light-on-surface text-pretty">
                    {project.fullNotes || project.summary}
                  </p>

                  {project.highlights && project.highlights.length > 0 && (
                    <div className="pt-4 border-t border-light-outline-variant flex flex-col gap-3">
                      <span className="font-label text-label-sm uppercase text-light-primary">
                        Key Highlights
                      </span>
                      <ul className="flex flex-col font-body text-body-md text-light-on-surface-variant border-t border-light-outline-variant">
                        {project.highlights.map((item, idx) => (
                          <li
                            key={idx}
                            className="py-2 border-b border-light-outline-variant flex items-baseline gap-3"
                          >
                            <span className="font-label text-label-sm text-light-primary tabular-nums">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-light-outline-variant flex flex-col gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-label text-label-sm text-light-on-surface-variant uppercase">
                      Role: {project.role}
                    </span>
                    <span className="font-label text-label-sm text-light-primary uppercase">
                      {project.discipline}
                    </span>
                  </div>

                  {project.isEditableSlot && onEditSlot && (
                    <button
                      type="button"
                      onClick={onEditSlot}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-light-primary text-light-on-primary rounded-sm font-label text-label-sm uppercase hover:bg-light-primary-container transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    >
                      <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Customize Dossier Slot</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
