import { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { PROJECTS, ProjectCategory, ProjectItem } from '../data/projects';

type FilterOption = 'ALL' | ProjectCategory;

const FILTER_BUTTONS: { value: FilterOption; label: string }[] = [
  { value: 'ALL', label: 'ALL PROJECTS' },
  { value: 'Residential', label: 'RESIDENTIAL' },
  { value: 'Commercial', label: 'COMMERCIAL' },
];

interface ProjectsProps {
  onEnquireProject?: (projectTitle: string, category: ProjectCategory) => void;
}

export function Projects({ onEnquireProject }: ProjectsProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('ALL');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  const filteredProjects =
    activeFilter === 'ALL'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  const openProjectModal = (project: ProjectItem) => {
    setSelectedProject(project);
    setActivePhotoIndex(0);
  };

  const closeProjectModal = () => {
    setSelectedProject(null);
    setActivePhotoIndex(0);
  };

  useEffect(() => {
    if (!selectedProject) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeProjectModal();
      } else if (e.key === 'ArrowRight' && selectedProject.gallery.length > 1) {
        setActivePhotoIndex(
          (prev) => (prev + 1) % selectedProject.gallery.length
        );
      } else if (e.key === 'ArrowLeft' && selectedProject.gallery.length > 1) {
        setActivePhotoIndex(
          (prev) =>
            (prev - 1 + selectedProject.gallery.length) %
            selectedProject.gallery.length
        );
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-[#E2DDD4] bg-[#F6F4EF]"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 py-20 sm:py-24 lg:py-28">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-6">
            <p className="text-[11px] tracking-[0.22em] uppercase text-[#7A6F61] mb-4">
              Selected Spaces
            </p>
            <h2
              id="projects-heading"
              className="font-serif text-4xl sm:text-5xl leading-[1.1] tracking-[-0.01em] text-[#22201E]"
            >
              Our projects
            </h2>
          </div>

          <div className="lg:col-span-6 lg:max-w-md lg:ml-auto">
            <p className="text-[15px] leading-[1.7] text-[#5C5750]">
              A glimpse into the spaces and moods that inspire us. Explore our
              completed work and the details behind each space.
            </p>
          </div>
        </div>

        {/* Category Filter Buttons */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-3 mb-12"
        >
          {FILTER_BUTTONS.map((btn) => {
            const isActive = activeFilter === btn.value;
            return (
              <button
                key={btn.value}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(btn.value)}
                className={`px-5 py-2.5 text-[11px] tracking-[0.18em] uppercase transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7A6F61] ${
                  isActive
                    ? 'bg-[#7A6F61] text-[#FAF9F6] border border-[#7A6F61]'
                    : 'bg-transparent text-[#5C5750] border border-[#D8D0C5] hover:border-[#7A6F61] hover:text-[#22201E]'
                }`}
              >
                {btn.label}
              </button>
            );
          })}
        </div>

        {/* Two-Column Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
          {filteredProjects.map((project) => (
            <article key={project.id} className="group">
              <button
                type="button"
                onClick={() => openProjectModal(project)}
                className="w-full text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7A6F61]"
                aria-label={`View details for ${project.title}`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAE5DC] mb-5">
                  <img
                    src={project.coverImage}
                    alt={project.coverAlt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  {project.gallery.length > 1 && (
                    <span className="absolute bottom-3 right-3 bg-[#22201E]/70 backdrop-blur-xs text-[#FAF9F6] text-[10px] tracking-[0.18em] uppercase px-3 py-1.5">
                      {project.gallery.length} Photos
                    </span>
                  )}
                </div>

                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-2xl text-[#22201E] group-hover:text-[#7A6F61] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs tracking-[0.14em] uppercase text-[#7A6F61] mt-1.5">
                      {project.category} &middot; {project.subtitle}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="mt-1 text-[#7A6F61] group-hover:text-[#22201E] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-[#5C5750] mt-3 max-w-lg">
                  {project.description}
                </p>
              </button>
            </article>
          ))}
        </div>
      </div>

      {/* Project Lightbox / Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#22201E]/75 backdrop-blur-xs p-4 sm:p-6 overflow-y-auto"
          onClick={closeProjectModal}
        >
          <div
            className="relative w-full max-w-4xl bg-[#F6F4EF] border border-[#D8D0C5] shadow-2xl overflow-hidden my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={closeProjectModal}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-20 w-10 h-10 flex items-center justify-center bg-[#FAF9F6]/90 hover:bg-[#FAF9F6] text-[#22201E] border border-[#D8D0C5] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7A6F61]"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Gallery Image Stage */}
            <div className="relative aspect-[16/10] w-full bg-[#EAE5DC]">
              <img
                src={selectedProject.gallery[activePhotoIndex].src}
                alt={selectedProject.gallery[activePhotoIndex].alt}
                className="w-full h-full object-cover"
              />

              {selectedProject.gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActivePhotoIndex(
                        (prev) =>
                          (prev - 1 + selectedProject.gallery.length) %
                          selectedProject.gallery.length
                      )
                    }
                    aria-label="Previous project photograph"
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-[#FAF9F6]/90 hover:bg-[#FAF9F6] text-[#22201E] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7A6F61]"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActivePhotoIndex(
                        (prev) => (prev + 1) % selectedProject.gallery.length
                      )
                    }
                    aria-label="Next project photograph"
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-[#FAF9F6]/90 hover:bg-[#FAF9F6] text-[#22201E] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7A6F61]"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>

                  <span className="absolute bottom-3 left-4 bg-[#22201E]/70 text-[#FAF9F6] text-[11px] tracking-[0.16em] px-3 py-1">
                    {String(activePhotoIndex + 1).padStart(2, '0')} /{' '}
                    {String(selectedProject.gallery.length).padStart(2, '0')}
                  </span>
                </>
              )}
            </div>

            {/* Thumbnail Strip */}
            {selectedProject.gallery.length > 1 && (
              <div className="flex items-center gap-2 px-6 pt-4 overflow-x-auto">
                {selectedProject.gallery.map((photo, idx) => (
                  <button
                    key={photo.src}
                    type="button"
                    onClick={() => setActivePhotoIndex(idx)}
                    aria-label={`View photo ${idx + 1}`}
                    className={`relative w-16 h-12 shrink-0 overflow-hidden border transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7A6F61] ${
                      idx === activePhotoIndex
                        ? 'border-[#22201E] opacity-100'
                        : 'border-transparent opacity-60 hover:opacity-90'
                    }`}
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Project Details */}
            <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div>
                <p className="text-[11px] tracking-[0.2em] uppercase text-[#7A6F61] mb-2">
                  {selectedProject.category} &middot; {selectedProject.subtitle}
                </p>
                <h3
                  id="project-modal-title"
                  className="font-serif text-2xl sm:text-3xl text-[#22201E] mb-3"
                >
                  {selectedProject.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#5C5750] max-w-xl">
                  {selectedProject.description}
                </p>
                {selectedProject.details && (
                  <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#5C5750]">
                    {selectedProject.details.scope && (
                      <span>
                        <strong className="font-medium text-[#22201E]">
                          Scope:
                        </strong>{' '}
                        {selectedProject.details.scope}
                      </span>
                    )}
                    {selectedProject.details.palette && (
                      <span>
                        <strong className="font-medium text-[#22201E]">
                          Materials:
                        </strong>{' '}
                        {selectedProject.details.palette}
                      </span>
                    )}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  const title = selectedProject.title;
                  const cat = selectedProject.category;
                  closeProjectModal();
                  if (onEnquireProject) {
                    onEnquireProject(title, cat);
                  }
                }}
                className="shrink-0 bg-[#7A6F61] hover:bg-[#645A4E] text-[#FAF9F6] text-[11px] tracking-[0.18em] uppercase px-6 py-3.5 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22201E]"
              >
                Enquire Similar Space
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
