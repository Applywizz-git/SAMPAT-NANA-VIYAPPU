

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Parallax, Autoplay } from 'swiper/modules';
import { ArrowRight } from 'lucide-react';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/parallax';

interface Project {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  technologies: string[];
  previewUrl?: string;
  githubUrl?: string;
  features: string[];
}

const Projects: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const projects: Project[] = [
    {
      id: 1,
      title: 'MRR (Monthly Reversal Rate) Reduction Initiative',
      description:
        'Assessed reversal cases using SQL extracts, device/IP signals and review logs to identify misinterpreted indicators, reducing avoidable reversals by 16%.',
      longDescription:
        'Evaluated risk-engine thresholds through Excel and Power BI tests against historical cases, improving decision consistency in high-volume queues. Clarified evidence requirements and review logic in case-management workflows, reducing repeated decision defects.',
      image: '/featured_project_bg.png',
      technologies: ['SQL', 'Excel', 'Power BI'],
      features: [
        'Reduced avoidable reversals by 16%',
        'Evaluated risk-engine thresholds',
        'Improved decision consistency',
        'Clarified review logic in workflows'
      ]
    },
    {
      id: 2,
      title: 'Issue Pattern Analysis & Escalation Workflow Improvement',
      description:
        'Reviewed employee-submitted cases to identify recurring behavioral concerns, categorizing them into structured themes and spotting early indicators of misuse.',
      longDescription:
        'Documented case narratives with validated evidence and performed escalation assessments to determine severity. Analyzed trend frequency, sentiment indicators, and cross-pattern correlations in Excel, producing insights that supported updates to internal review processes and reduced repeated escalations.',
      image: '/featured_project_bg.png',
      technologies: ['Excel', 'Data Analysis', 'Process Improvement'],
      features: [
        'Identified recurring behavioral concerns',
        'Categorized themes of misuse',
        'Reduced repeated escalations',
        'Supported updates to review processes'
      ]
    },
    {
      id: 3,
      title: 'Spider Defect Reduction Program',
      description:
        'Reviewed defect cases by comparing investigator decisions with device fingerprints, IP activity and anomaly indicators, isolating gaps that contributed to false-negative outcomes.',
      longDescription:
        'Analyzed historical case patterns in Excel to guide refinements in trigger behavior for higher-risk transactions. Strengthened review consistency by documenting required behavioral checks and evidence points for Spider workflows.',
      image: '/featured_project_bg.png',
      technologies: ['Excel', 'Device Fingerprinting', 'IP Analysis'],
      features: [
        'Isolated gaps in false-negative outcomes',
        'Analyzed historical case patterns',
        'Guided refinements in trigger behavior',
        'Strengthened review consistency'
      ]
    }
  ];

  return (
    <section
      id="projects"
      ref={ref}
      className="py-20 lg:py-32 bg-white dark:bg-neutral-900 relative overflow-hidden"
    >
      {/* Parallax background stripes */}
      <div className="absolute inset-0 opacity-20 dark:opacity-10">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary-400 via-accent-400 to-muted-500 transform -skew-y-1"></div>
        <div className="absolute top-20 left-0 w-full h-1 bg-gradient-to-r from-muted-500 via-primary-400 to-accent-400 transform skew-y-1"></div>
        <div className="absolute bottom-20 left-0 w-full h-1 bg-gradient-to-r from-accent-400 via-muted-500 to-primary-400 transform -skew-y-1"></div>
        <div className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-primary-400 via-accent-400 to-muted-500 transform skew-y-1"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold text-neutral-900 dark:text-white mb-6">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent-400">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-400 to-accent-400 mx-auto rounded-full mb-6" />
          <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
            A selection of projects showcasing expertise in ETL automation, predictive analytics, and data visualization.
          </p>
        </motion.div>

        {/* Projects Carousel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative"
        >
          <Swiper
            modules={[Navigation, Pagination, Parallax, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            navigation={{
              nextEl: '.swiper-button-next-custom',
              prevEl: '.swiper-button-prev-custom',
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            parallax={true}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            breakpoints={{
              640: {
                slidesPerView: 1,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 2,
                spaceBetween: 30,
              },
              1024: {
                slidesPerView: 2,
                spaceBetween: 30,
              },
              1280: {
                slidesPerView: 3,
                spaceBetween: 30,
              },
            }}
            className="pb-16"
          >
            {projects.map((project) => (
              <SwiperSlide key={project.id}>
                <motion.div
                  whileHover={{ y: -10, scale: 1.02 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className="group bg-white/80 dark:bg-neutral-800/80 backdrop-blur-sm rounded-2xl overflow-hidden shadow-lg border border-neutral-200/50 dark:border-neutral-700/50 hover:shadow-2xl hover:border-primary-300/50 dark:hover:border-primary-600/50 transition-all duration-300"
                >
                  {/* Project Image */}
                  <div className="relative h-48 md:h-56 overflow-hidden">
                    <div
                      className="absolute inset-0 bg-cover bg-center transform transition-transform duration-700 group-hover:scale-110"
                      style={{ backgroundImage: `url(${project.image})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/80 via-neutral-900/20 to-transparent" />
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-display font-bold text-neutral-900 dark:text-white mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300">
                      {project.title}
                    </h3>

                    <p className="text-neutral-600 dark:text-neutral-400 mb-4 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Features */}
                    <div className="mb-4 space-y-1">
                      {project.features.slice(0, 2).map((feature, idx) => (
                        <div key={idx} className="flex items-center text-sm text-neutral-500 dark:text-neutral-400">
                          <ArrowRight className="w-3 h-3 mr-2 text-primary-500" />
                          {feature}
                        </div>
                      ))}
                    </div>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.technologies.slice(0, 4).map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 text-xs font-medium bg-gradient-to-r from-primary-100 to-accent-100 dark:from-primary-900/30 dark:to-accent-900/30 text-primary-700 dark:text-primary-300 rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 4 && (
                        <span className="px-2 py-1 text-xs font-medium text-neutral-500 dark:text-neutral-400">
                          +{project.technologies.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation */}
          <div className="flex justify-center items-center space-x-4 mt-8">
            <button
              className="swiper-button-prev-custom p-3 bg-white dark:bg-neutral-800 rounded-full shadow-lg text-neutral-700 dark:text-neutral-300 hover:text-primary-600 dark:hover:text-primary-400 hover:shadow-xl transition-all duration-200"
              aria-label="Previous project"
            >
              <ArrowRight className="w-5 h-5 rotate-180" />
            </button>
            <button
              className="swiper-button-next-custom p-3 bg-white dark:bg-neutral-800 rounded-full shadow-lg text-neutral-700 dark:text-neutral-300 hover:text-primary-600 dark:hover:text-primary-400 hover:shadow-xl transition-all duration-200"
              aria-label="Next project"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
