import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Copy,
  ImagePlus,
  Menu,
  Pencil,
  X,
} from 'lucide-react';
import {
  ABOUT_PROFILE,
  CONTACT_INFO,
  DEFAULT_EDITABLE_PROJECT,
  DEFAULT_PROJECTS,
  EXPERIENCES,
  HERO_MEDIA,
  PROJECT_FILTERS,
  SKILLS_LIST,
  type ProjectCategory,
  type ProjectItem,
} from './data/portfolioData';
import { EditorialImage } from './components/EditorialImage';
import { ProjectLightboxModal } from './components/ProjectLightboxModal';
import { EditableSlotModal } from './components/EditableSlotModal';

const STORAGE_KEY = 'lucy_cogne_editable_project_v1';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
] as const;

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [activeFilter, setActiveFilter] = useState<'all' | ProjectCategory>('all');
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const [editableProject, setEditableProject] = useState<ProjectItem>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ProjectItem;
        if (parsed && typeof parsed.title === 'string') {
          return { ...DEFAULT_EDITABLE_PROJECT, ...parsed, isEditableSlot: true };
        }
      }
    } catch {
      // Ignore storage read failures
    }
    return DEFAULT_EDITABLE_PROJECT;
  });

  const [lightboxProjectId, setLightboxProjectId] = useState<string | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const allProjects = useMemo(
    () => [...DEFAULT_PROJECTS, editableProject],
    [editableProject]
  );

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return allProjects;
    return allProjects.filter((project) =>
      project.categories.includes(activeFilter)
    );
  }, [allProjects, activeFilter]);

  const activeLightboxIndex = useMemo(() => {
    if (!lightboxProjectId) return -1;
    return filteredProjects.findIndex((p) => p.id === lightboxProjectId);
  }, [filteredProjects, lightboxProjectId]);

  const activeLightboxProject =
    activeLightboxIndex >= 0 ? filteredProjects[activeLightboxIndex] : null;

  useEffect(() => {
    const sectionIds = ['home', 'about', 'experience', 'projects', 'contact'];
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { rootMargin: '-35% 0px -55% 0px' }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  const handleSaveEditableProject = (updated: ProjectItem) => {
    setEditableProject(updated);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage write failures
    }
  };

  const handleResetEditableProject = () => {
    setEditableProject(DEFAULT_EDITABLE_PROJECT);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage remove failures
    }
  };

  const handleCopy = async (field: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleLightboxPrev = () => {
    if (filteredProjects.length === 0 || activeLightboxIndex < 0) return;
    const prevIdx =
      (activeLightboxIndex - 1 + filteredProjects.length) % filteredProjects.length;
    setLightboxProjectId(filteredProjects[prevIdx].id);
  };

  const handleLightboxNext = () => {
    if (filteredProjects.length === 0 || activeLightboxIndex < 0) return;
    const nextIdx = (activeLightboxIndex + 1) % filteredProjects.length;
    setLightboxProjectId(filteredProjects[nextIdx].id);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      {/* Discreet Editorial Navigation Bar */}
      <header className="sticky top-0 z-40 bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-5 md:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#home"
            className="font-headline text-title-lg text-light-on-surface tracking-tight uppercase whitespace-nowrap shrink-0"
          >
            Lucy Cogne
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-3 lg:gap-5"
          >
            {NAV_ITEMS.map((item, idx) => {
              const isActive = activeSection === item.id;
              return (
                <div key={item.id} className="flex items-center gap-3 lg:gap-5">
                  {idx > 0 && (
                    <span
                      className="text-light-outline-variant font-label text-label-sm"
                      aria-hidden="true"
                    >
                      /
                    </span>
                  )}
                  <a
                    href={`#${item.id}`}
                    className={`font-label text-label-sm uppercase transition-colors duration-state-change whitespace-nowrap shrink-0 hover:underline underline-offset-4 ${
                      isActive
                        ? 'text-light-primary hover:text-light-primary-container'
                        : 'text-light-on-surface-variant hover:text-light-primary'
                    }`}
                  >
                    {item.label}
                  </a>
                </div>
              );
            })}
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 border border-light-outline-variant bg-light-surface text-light-on-surface rounded-sm hover:border-light-primary hover:text-light-primary transition-colors duration-state-change"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="md:hidden border-t border-light-outline-variant bg-light-surface-container-low px-5 py-6"
          >
            <div className="flex flex-col gap-4">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`font-label text-label-lg uppercase ${
                    activeSection === item.id
                      ? 'text-light-primary'
                      : 'text-light-on-surface'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main className="flex-1">
        {/* 1. HOME / LANDING PAGE */}
        <section
          id="home"
          className="relative bg-light-inverse-surface text-light-inverse-on-surface overflow-hidden border-b border-light-outline-variant"
        >
          <div className="relative w-full min-h-[620px] md:min-h-[760px] flex items-end">
            <EditorialImage
              src={HERO_MEDIA.imageUrl}
              alt={HERO_MEDIA.imageAlt}
              ariaHidden
              className="absolute inset-0 w-full h-full object-cover object-center"
            />

            {/* Subtle Dark Overlay for Editorial Legibility while Preserving Red Velvet & Beam */}
            <div className="absolute inset-0 bg-gradient-to-t from-light-scrim/80 via-light-scrim/40 to-light-scrim/25 pointer-events-none" />

            {/* Editorial Hero Masthead */}
            <div className="relative z-10 w-full max-w-7xl mx-auto px-5 md:px-8 py-12 md:py-20">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                <div className="lg:col-span-8 flex flex-col gap-4">
                  <p className="font-label text-label-sm uppercase text-light-inverse-primary tracking-widest">
                    Paris · Editorial Portfolio
                  </p>
                  <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-primary uppercase tracking-tight text-balance">
                    LUCY COGNE
                  </h1>
                  <p className="font-headline italic text-headline-md text-light-inverse-on-surface text-balance">
                    Communication, Marketing &amp; Creative Content
                  </p>
                </div>

                <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-end gap-6">
                  <p className="font-body text-body-lg text-light-inverse-on-surface lg:text-right max-w-prose text-pretty">
                    Exploring the intersection of communication, storytelling, cinema and creative strategy.
                  </p>

                  <a
                    href="#projects"
                    className="inline-flex items-center gap-3 px-6 py-3 bg-light-primary text-light-on-primary rounded-sm uppercase hover:bg-light-primary-container transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-on-primary"
                  >
                    <span className="font-label text-label-lg">Selected Work</span>
                    <ArrowDown className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. ABOUT ME */}
        <section
          id="about"
          className="reveal-section py-16 md:py-24 border-b border-light-outline-variant bg-light-surface"
        >
          <div className="max-w-7xl mx-auto px-5 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
              {/* Left Column: Editorial Portrait */}
              <div className="lg:col-span-4 flex flex-col gap-3 max-w-[290px] w-full">
                <div className="border border-light-outline-variant bg-light-surface-container-low p-2 rounded-sm">
                  <div className="aspect-[3/4] overflow-hidden bg-light-surface-container pt-3 px-1.5">
                    <EditorialImage
                      src={ABOUT_PROFILE.portraitUrl}
                      alt={ABOUT_PROFILE.portraitAlt}
                      fallbackTitle="Lucy Cogne"
                      fallbackSubtitle={ABOUT_PROFILE.schoolTag}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between text-light-on-surface-variant pt-1">
                  <span className="font-label text-label-sm uppercase">
                    {ABOUT_PROFILE.schoolTag}
                  </span>
                  <span className="font-label text-label-sm uppercase">
                    {ABOUT_PROFILE.locationTag}
                  </span>
                </div>
              </div>

              {/* Right Column: Narrative & Multidisciplinary Background */}
              <div className="lg:col-span-8 flex flex-col gap-8">
                <div className="flex flex-col gap-3 border-b border-light-outline-variant pb-6">
                  <span className="font-label text-label-sm uppercase text-light-primary">
                    {ABOUT_PROFILE.kicker}
                  </span>
                  <h2 className="font-headline text-headline-lg-mobile md:text-display-md text-light-on-surface text-balance">
                    {ABOUT_PROFILE.heading}
                  </h2>
                </div>

                <div className="flex flex-col gap-5 max-w-prose">
                  <p className="font-body text-body-lg text-light-on-surface text-pretty">
                    I am a French communication and strategic marketing student at{' '}
                    <strong>EFAP Paris</strong>, currently preparing an{' '}
                    <strong>MBA specialized in Communication and Strategic Marketing</strong>,
                    taught entirely in English.
                  </p>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Driven by a deep curiosity for cinema, culture, and visual narrative, my work sits where analytical strategy meets editorial craft. Whether shaping promotional campaigns for film releases, conducting on-camera interviews, or directing digital content, I bring together strategic thinking, sharp writing skills, and creative sensibility.
                  </p>
                </div>

                {/* Multidisciplinary Background Grid */}
                <div className="pt-4 border-t border-light-outline-variant flex flex-col gap-4">
                  <span className="font-label text-label-sm uppercase text-light-primary">
                    Multidisciplinary Background
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                    {ABOUT_PROFILE.backgroundDomains.map((domain) => (
                      <div
                        key={domain.index}
                        className="flex items-baseline gap-3 py-2 border-b border-light-outline-variant"
                      >
                        <span className="font-label text-label-sm text-light-primary tabular-nums">
                          {domain.index}
                        </span>
                        <span className="font-body text-title-md text-light-on-surface">
                          {domain.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. PROFESSIONAL EXPERIENCE */}
        <section
          id="experience"
          className="reveal-section py-16 md:py-24 border-b border-light-outline-variant bg-light-surface-container-low"
        >
          <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-light-outline-variant pb-6">
              <div className="flex flex-col gap-2">
                <span className="font-label text-label-sm uppercase text-light-primary">
                  02 — Career &amp; Fieldwork
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-display-md text-light-on-surface text-balance">
                  Professional Experience
                </h2>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-md text-pretty">
                From theatrical film promotion and press junkets in Paris to independent cultural journalism and video production.
              </p>
            </div>

            {/* Experience Timeline Entries */}
            <div className="flex flex-col gap-12">
              {EXPERIENCES.map((exp) => (
                <article
                  key={exp.id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start bg-light-surface border border-light-outline-variant rounded-sm p-6 md:p-8"
                >
                  <div className="lg:col-span-4 flex flex-col gap-4">
                    <div className="flex flex-col gap-1">
                      <span className="font-label text-label-sm uppercase text-light-primary tabular-nums">
                        {exp.period}
                      </span>
                      <h3 className="font-headline text-headline-md text-light-on-surface">
                        {exp.company}
                      </h3>
                      <p className="font-body text-title-md text-light-on-surface-variant">
                        {exp.role}
                      </p>
                    </div>

                    {/* Key Metrics */}
                    {exp.metrics.length > 1 ? (
                      <div className="grid grid-cols-2 gap-3 pt-4 border-t border-light-outline-variant">
                        {exp.metrics.map((metric) => (
                          <div
                            key={metric.label}
                            className="bg-light-surface-container-low p-3 rounded-sm"
                          >
                            <span className="font-headline text-headline-md text-light-primary tabular-nums block">
                              {metric.value}
                            </span>
                            <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                              {metric.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="bg-light-surface-container-low p-4 rounded-sm border border-light-outline-variant">
                        <span className="font-headline text-headline-md text-light-primary tabular-nums block">
                          {exp.metrics[0].value}
                        </span>
                        <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                          {exp.metrics[0].label}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="lg:col-span-6 flex flex-col gap-4">
                    <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                      {exp.responsibilitiesHeading}
                    </span>
                    <ul className="flex flex-col font-body text-body-md text-light-on-surface border-t border-light-outline-variant">
                      {exp.responsibilities.map((item, idx) => (
                        <li
                          key={idx}
                          className="py-2.5 border-b border-light-outline-variant"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:col-span-2 flex flex-col gap-2 max-w-[210px] w-full">
                    <div className="aspect-[4/3] overflow-hidden border border-light-outline-variant rounded-sm bg-light-surface-container">
                      <EditorialImage
                        src={exp.imageUrl}
                        alt={exp.imageAlt}
                        fallbackTitle={exp.company}
                        fallbackSubtitle={exp.imageCaption}
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                    <span className="font-label text-label-sm text-light-on-surface-variant uppercase">
                      {exp.imageCaption}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. SELECTED PROJECTS */}
        <section
          id="projects"
          className="reveal-section py-16 md:py-24 border-b border-light-outline-variant bg-light-surface"
        >
          <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-10">
            <div className="flex flex-col gap-6 border-b border-light-outline-variant pb-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <span className="font-label text-label-sm uppercase text-light-primary">
                    03 — Editorial Archive
                  </span>
                  <h2 className="font-headline text-headline-lg-mobile md:text-display-md text-light-on-surface text-balance">
                    Selected Projects
                  </h2>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant max-w-md text-pretty">
                  Curated work across cinema promotion, journalism, digital content, and brand strategy, with an editable slot ready for upcoming dossiers.
                </p>
              </div>

              {/* Category Filter Buttons */}
              <div
                className="flex flex-wrap items-center gap-2.5"
                role="group"
                aria-label="Filter projects by category"
              >
                {PROJECT_FILTERS.map((filter) => {
                  const isActive = activeFilter === filter.id;
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveFilter(filter.id)}
                      className={`px-4 py-2 border rounded-sm uppercase transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                        isActive
                          ? 'bg-light-primary text-light-on-primary border-light-primary'
                          : 'bg-light-surface text-light-on-surface-variant border-light-outline-variant hover:border-light-primary hover:text-light-primary'
                      }`}
                    >
                      <span className="font-label text-label-sm">{filter.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Editorial Project Gallery Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="group bg-light-surface-container-low border border-light-outline-variant rounded-sm overflow-hidden flex flex-col justify-between transition-colors duration-state-change hover:border-light-primary"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxProjectId(project.id)}
                    className="text-left flex-1 flex flex-col focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-light-primary"
                  >
                    <div className="w-full aspect-[4/3] overflow-hidden bg-light-surface-container border-b border-light-outline-variant">
                      {project.isEditableSlot && !project.imageUrl ? (
                        <div className="w-full h-full bg-light-surface-container-high flex flex-col items-center justify-center p-8 text-center gap-3 group-hover:bg-light-surface-container transition-colors duration-state-change">
                          <ImagePlus
                            className="w-8 h-8 text-light-primary"
                            aria-hidden="true"
                          />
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
                            project.imagePosition === 'top'
                              ? 'object-top'
                              : 'object-center'
                          } group-hover:scale-[1.03] transition-transform duration-image-hover ease-image-hover`}
                        />
                      )}
                    </div>

                    <div className="p-6 md:p-8 flex flex-col gap-3 w-full">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-label text-label-sm uppercase text-light-primary">
                          {project.categoryLabel}
                        </span>
                        <span className="font-label text-label-sm text-light-on-surface-variant uppercase tabular-nums">
                          {project.contextLabel}
                        </span>
                      </div>
                      <h3 className="font-headline text-headline-md text-light-on-surface text-balance group-hover:text-light-primary transition-colors duration-state-change">
                        {project.title}
                      </h3>
                      <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                        {project.summary}
                      </p>
                    </div>
                  </button>

                  <div className="px-6 md:px-8 py-4 border-t border-light-outline-variant bg-light-surface flex flex-wrap items-center justify-between gap-2">
                    <span className="font-label text-label-sm text-light-on-surface-variant uppercase">
                      Role: {project.role}
                    </span>
                    <div className="flex items-center gap-4">
                      {project.isEditableSlot && (
                        <button
                          type="button"
                          onClick={() => setIsEditModalOpen(true)}
                          className="inline-flex items-center gap-1.5 font-label text-label-sm text-light-primary uppercase hover:underline underline-offset-4 whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                        >
                          <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Edit Slot</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setLightboxProjectId(project.id)}
                        className="font-label text-label-sm text-light-primary uppercase hover:underline underline-offset-4 whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                      >
                        {project.discipline}
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. SKILLS & EXPERTISE */}
        <section
          id="skills"
          className="reveal-section py-16 md:py-24 border-b border-light-outline-variant bg-light-surface-container"
        >
          <div className="max-w-7xl mx-auto px-5 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
              <div className="lg:col-span-4 flex flex-col gap-3">
                <span className="font-label text-label-sm uppercase text-light-primary">
                  04 — Capabilities
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-display-md text-light-on-surface text-balance">
                  Skills &amp; Expertise
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  A hybrid skillset bridging strategic marketing rigor, editorial journalism, and hands-on audiovisual storytelling.
                </p>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-6">
                {SKILLS_LIST.map((skill, idx) => (
                  <div
                    key={skill.index}
                    className={`border-t pt-4 flex flex-col gap-1 ${
                      idx === 0
                        ? 'border-light-primary'
                        : 'border-light-outline-variant'
                    }`}
                  >
                    <span className="font-label text-label-sm text-light-primary tabular-nums">
                      {skill.index}
                    </span>
                    <h3 className="font-headline text-title-lg text-light-on-surface">
                      {skill.name}
                    </h3>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 6. CONTACT */}
        <section
          id="contact"
          className="reveal-section py-20 md:py-28 bg-light-surface"
        >
          <div className="max-w-7xl mx-auto px-5 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end border-b border-light-outline-variant pb-16">
              <div className="lg:col-span-7 flex flex-col gap-5">
                <span className="font-label text-label-sm uppercase text-light-primary">
                  05 — Inquiries &amp; Collaborations
                </span>
                <h2 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface uppercase tracking-tight text-balance">
                  LET&apos;S CREATE SOMETHING TOGETHER.
                </h2>
                <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
                  Open to creative collaborations, editorial commissions, film promotion projects, and strategic communication opportunities in Paris and internationally.
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-6 lg:items-end">
                <div className="w-full lg:w-auto flex flex-col gap-4 bg-light-surface-container-low border border-light-outline-variant p-6 md:p-8 rounded-sm">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-label text-label-sm uppercase text-light-primary">
                        Email
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy('email', CONTACT_INFO.email)}
                        aria-label="Copy email address"
                        className="inline-flex items-center gap-1 font-label text-label-sm uppercase text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
                      >
                        {copiedField === 'email' ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-light-primary" aria-hidden="true" />
                            <span className="text-light-primary">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className="font-headline text-title-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change"
                    >
                      {CONTACT_INFO.email}
                    </a>
                  </div>

                  <div className="border-t border-light-outline-variant pt-4 flex flex-col gap-1">
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-label text-label-sm uppercase text-light-primary">
                        Phone
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy('phone', CONTACT_INFO.phoneDisplay)}
                        aria-label="Copy phone number"
                        className="inline-flex items-center gap-1 font-label text-label-sm uppercase text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
                      >
                        {copiedField === 'phone' ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-light-primary" aria-hidden="true" />
                            <span className="text-light-primary">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                    <a
                      href={`tel:${CONTACT_INFO.phoneHref}`}
                      className="font-headline text-title-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change tabular-nums"
                    >
                      {CONTACT_INFO.phoneDisplay}
                    </a>
                  </div>

                  <div className="border-t border-light-outline-variant pt-4 flex flex-col gap-1">
                    <span className="font-label text-label-sm uppercase text-light-primary">
                      LinkedIn
                    </span>
                    <a
                      href={CONTACT_INFO.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-headline text-title-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change"
                    >
                      <span>{CONTACT_INFO.linkedinLabel}</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Editorial Footer */}
      <footer className="bg-light-surface py-8">
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-light-on-surface-variant">
          <span className="font-label text-label-sm uppercase">
            © 2026 Lucy Cogne — Paris
          </span>
          <span className="font-label text-label-sm uppercase">
            Communication · Cinema · Journalism
          </span>
        </div>
      </footer>

      {/* Case Study Lightbox Modal */}
      <ProjectLightboxModal
        project={activeLightboxProject}
        onClose={() => setLightboxProjectId(null)}
        onPrev={handleLightboxPrev}
        onNext={handleLightboxNext}
        onEditSlot={() => {
          setLightboxProjectId(null);
          setIsEditModalOpen(true);
        }}
        currentIndex={activeLightboxIndex}
        totalCount={filteredProjects.length}
      />

      {/* Editable Dossier Modal */}
      <EditableSlotModal
        isOpen={isEditModalOpen}
        initialProject={editableProject}
        onClose={() => setIsEditModalOpen(false)}
        onSave={handleSaveEditableProject}
        onReset={handleResetEditableProject}
      />
    </div>
  );
}
