import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { RotateCcw, Upload, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  DEFAULT_EDITABLE_PROJECT,
  PROJECT_FILTERS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';

interface EditableSlotModalProps {
  isOpen: boolean;
  initialProject: ProjectItem;
  onClose: () => void;
  onSave: (updated: ProjectItem) => void;
  onReset: () => void;
}

export function EditableSlotModal({
  isOpen,
  initialProject,
  onClose,
  onSave,
  onReset,
}: EditableSlotModalProps) {
  const [title, setTitle] = useState(initialProject.title);
  const [contextLabel, setContextLabel] = useState(initialProject.contextLabel);
  const [categoryLabel, setCategoryLabel] = useState(initialProject.categoryLabel);
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>(
    initialProject.categories[0] || 'marketing'
  );
  const [role, setRole] = useState(initialProject.role);
  const [discipline, setDiscipline] = useState(initialProject.discipline);
  const [summary, setSummary] = useState(initialProject.summary);
  const [imageUrl, setImageUrl] = useState(initialProject.imageUrl || '');
  const [imageError, setImageError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setTitle(initialProject.title);
      setContextLabel(initialProject.contextLabel);
      setCategoryLabel(initialProject.categoryLabel);
      setSelectedCategory(initialProject.categories[0] || 'marketing');
      setRole(initialProject.role);
      setDiscipline(initialProject.discipline);
      setSummary(initialProject.summary);
      setImageUrl(initialProject.imageUrl || '');
      setImageError('');
    }
  }, [isOpen, initialProject]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  const categoryOptions = PROJECT_FILTERS.filter((f) => f.id !== 'all');

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      setImageError('Please select an image smaller than 2 MB.');
      return;
    }
    setImageError('');
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const matchedFilter = categoryOptions.find((c) => c.id === selectedCategory);
    onSave({
      ...initialProject,
      title: title.trim() || DEFAULT_EDITABLE_PROJECT.title,
      contextLabel: contextLabel.trim() || 'Case Study',
      categories: [selectedCategory],
      categoryLabel:
        categoryLabel.trim() || matchedFilter?.label || 'Marketing & Creative Strategy',
      role: role.trim() || 'Creative Lead',
      discipline: discipline.trim() || 'Strategy · Storytelling',
      summary: summary.trim() || DEFAULT_EDITABLE_PROJECT.summary,
      fullNotes: summary.trim() || DEFAULT_EDITABLE_PROJECT.fullNotes,
      imageUrl: imageUrl.trim() || undefined,
      imageAlt: title.trim() || 'Case study visual preview',
      isEditableSlot: true,
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="edit-slot-heading"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-light-scrim/75 backdrop-blur-xs"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.985 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-light-surface border border-light-outline-variant rounded-sm text-light-on-surface"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-light-outline-variant bg-light-surface-container-low">
              <div className="flex flex-col gap-0.5">
                <span className="font-label text-label-sm uppercase text-light-primary">
                  Editorial Archive
                </span>
                <h2 id="edit-slot-heading" className="font-headline text-title-lg text-light-on-surface">
                  Customize Dossier Slot
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close editor"
                className="inline-flex items-center justify-center w-10 h-10 border border-light-outline-variant bg-light-surface text-light-on-surface rounded-sm hover:border-light-primary hover:text-light-primary transition-colors duration-state-change"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 md:p-8 flex flex-col gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                    Filter Category
                  </span>
                  <select
                    value={selectedCategory}
                    onChange={(e) => {
                      const nextId = e.target.value as ProjectCategory;
                      setSelectedCategory(nextId);
                      const found = categoryOptions.find((c) => c.id === nextId);
                      if (found) setCategoryLabel(found.label);
                    }}
                    className="px-3 py-2.5 bg-light-surface-container-low border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
                  >
                    {categoryOptions.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                    Client / Year Tag
                  </span>
                  <input
                    type="text"
                    value={contextLabel}
                    onChange={(e) => setContextLabel(e.target.value)}
                    placeholder="e.g. EFAP Paris · 2026"
                    className="px-3 py-2.5 bg-light-surface-container-low border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                  Project Title
                </span>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter case study title"
                  className="px-3 py-2.5 bg-light-surface-container-low border border-light-outline-variant rounded-sm font-headline text-title-lg text-light-on-surface focus:outline-none focus:border-light-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                  Editorial Summary
                </span>
                <textarea
                  rows={4}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="Describe the brief, campaign execution, and outcome..."
                  className="px-3 py-2.5 bg-light-surface-container-low border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                    Role
                  </span>
                  <input
                    type="text"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder="e.g. Strategic Planner"
                    className="px-3 py-2.5 bg-light-surface-container-low border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                    Disciplines
                  </span>
                  <input
                    type="text"
                    value={discipline}
                    onChange={(e) => setDiscipline(e.target.value)}
                    placeholder="e.g. Strategy · Storytelling"
                    className="px-3 py-2.5 bg-light-surface-container-low border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
                  />
                </label>
              </div>

              <div className="flex flex-col gap-2">
                <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                  Cover Visual (Optional Image URL or Upload)
                </span>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="url"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="https://..."
                    className="flex-1 px-3 py-2.5 bg-light-surface-container-low border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
                  />
                  <label className="inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-light-outline-variant bg-light-surface text-light-on-surface rounded-sm font-label text-label-sm uppercase cursor-pointer hover:border-light-primary hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0">
                    <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Upload Image</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="sr-only"
                    />
                  </label>
                </div>
                {imageError && (
                  <p className="font-body text-body-md text-light-error">{imageError}</p>
                )}
              </div>

              <div className="pt-4 border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onReset();
                    onClose();
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 border border-light-outline-variant bg-light-surface text-light-on-surface-variant rounded-sm font-label text-label-sm uppercase hover:border-light-primary hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset Default</span>
                </button>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2.5 border border-light-outline-variant bg-light-surface text-light-on-surface rounded-sm font-label text-label-sm uppercase hover:border-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-light-primary text-light-on-primary rounded-sm font-label text-label-sm uppercase hover:bg-light-primary-container transition-colors duration-state-change whitespace-nowrap shrink-0"
                  >
                    Save Dossier
                  </button>
                </div>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
