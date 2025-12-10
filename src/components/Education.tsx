import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { GraduationCap, MapPin, Star } from 'lucide-react';

const Education: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const education = {
    degree: 'Master of Science in Business Analytics',
    school: 'University of North Texas',
    location: 'Denton, TX',
    period: 'Aug 2023 - May 2025',
    description:
      'Specialized in advanced analytics and data-driven decision making.',
    highlights: [
      'Business Analytics',
      'Data Mining',
      'Predictive Modeling',
      'Statistical Analysis'
    ]
  };

  const bachelors = {
    degree: 'Bachelor of Science in Commerce',
    school: 'M.S. Ramaiah College of Arts, Science and Commerce',
    location: 'Bangalore, India',
    period: 'Jun 2011 - May 2014',
    description:
      'Completed undergraduate studies with a focus on commerce and business fundamentals.',
    highlights: [
      'Commerce',
      'Accounting',
      'Business Management',
      'Economics'
    ]
  };

  return (
    <section
      id="education"
      ref={ref}
      className="py-20 lg:py-32 bg-gradient-to-br from-neutral-50 to-primary-50/30 dark:from-neutral-800 dark:to-neutral-900 relative overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute top-20 left-0 w-96 h-96 bg-gradient-to-r from-primary-200/20 to-accent-200/20 dark:from-primary-800/10 dark:to-accent-800/10 rounded-full blur-3xl -translate-x-1/2"></div>
      <div className="absolute bottom-20 right-0 w-96 h-96 bg-gradient-to-l from-muted-200/20 to-secondary-200/20 dark:from-muted-800/10 dark:to-secondary-800/10 rounded-full blur-3xl translate-x-1/2"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold text-neutral-900 dark:text-white mb-6">
            Academic{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent-400">
              Background
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-400 to-accent-400 mx-auto rounded-full mb-6" />
          <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
            Academic foundation combining computer science, data engineering, and applied analytics.
          </p>
        </motion.div>

        {/* Master’s Degree */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 50 }}
          animate={isInView ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.95, y: 50 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-4xl mx-auto mb-20"
        >
          <motion.div
            whileHover={{
              scale: 1.02,
              boxShadow: '0 25px 50px rgba(0,0,0,0.15)',
              y: -5
            }}
            className="group relative bg-white/80 dark:bg-neutral-800/80 backdrop-blur-sm rounded-3xl overflow-hidden shadow-2xl border border-neutral-200/50 dark:border-neutral-700/50 hover:border-primary-300/50 dark:hover:border-primary-600/50 transition-all duration-500"
          >
            {/* Decorative background */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-primary-200/30 via-accent-200/20 to-transparent dark:from-primary-800/20 dark:via-accent-800/10 rounded-full blur-3xl transform translate-x-1/3 -translate-y-1/3 group-hover:scale-110 transition-transform duration-700"></div>

            <div className="relative z-10 p-8 md:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                {/* Left Content */}
                <div>
                  <motion.div
                    whileHover={{ rotate: 5, scale: 1.05 }}
                    className="w-20 h-20 bg-gradient-to-br from-primary-400 via-accent-400 to-muted-500 rounded-2xl flex items-center justify-center mb-6 group-hover:shadow-lg transition-shadow duration-300"
                  >
                    <GraduationCap className="w-10 h-10 text-white" />
                  </motion.div>

                  <h3 className="text-2xl md:text-3xl font-display font-bold text-neutral-900 dark:text-white mb-2">
                    {education.degree}
                  </h3>
                  <p className="text-xl font-semibold text-primary-600 dark:text-primary-400 mb-4">
                    {education.school}
                  </p>

                  <div className="flex flex-wrap gap-4 mb-6 text-neutral-600 dark:text-neutral-400">
                    <div className="flex items-center">
                      {/* <Calendar className="w-4 h-4 mr-2" /> */}
                      <span className="font-medium">{education.period}</span>
                    </div>
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-2" />
                      <span className="font-medium">{education.location}</span>
                    </div>
                  </div>

                  <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed mb-6">
                    {education.description}
                  </p>
                </div>

                {/* Highlights */}
                <div className="space-y-6">
                  <h4 className="text-lg font-display font-bold text-neutral-800 dark:text-neutral-200 mb-4 flex items-center">
                    <Star className="w-5 h-5 text-primary-500 mr-2" />
                    Key Coursework & Focus Areas
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {education.highlights.map((highlight, index) => (
                      <motion.div
                        key={index}
                        whileHover={{ scale: 1.05, y: -2 }}
                        className="bg-gradient-to-r from-primary-50 to-accent-50 dark:from-primary-900/20 dark:to-accent-900/20 p-3 rounded-lg border border-primary-100 dark:border-primary-800 hover:border-primary-200 dark:hover:border-primary-700 transition-all duration-200 cursor-default"
                      >
                        <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                          {highlight}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Bachelor's Degree */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 50 }}
          animate={isInView ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.95, y: 50 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="max-w-4xl mx-auto"
        >
          <motion.div
            whileHover={{
              scale: 1.02,
              boxShadow: '0 25px 50px rgba(0,0,0,0.15)',
              y: -5
            }}
            className="group relative bg-white/80 dark:bg-neutral-800/80 backdrop-blur-sm rounded-3xl overflow-hidden shadow-2xl border border-neutral-200/50 dark:border-neutral-700/50 hover:border-accent-300/50 dark:hover:border-accent-600/50 transition-all duration-500"
          >
            <div className="relative z-10 p-8 md:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="w-20 h-20 bg-gradient-to-br from-accent-400 via-secondary-400 to-muted-500 rounded-2xl flex items-center justify-center mb-6">
                    <GraduationCap className="w-10 h-10 text-white" />
                  </div>

                  <h3 className="text-2xl md:text-3xl font-display font-bold text-neutral-900 dark:text-white mb-2">
                    {bachelors.degree}
                  </h3>
                  <p className="text-xl font-semibold text-accent-600 dark:text-accent-400 mb-4">
                    {bachelors.school}
                  </p>

                  <div className="flex flex-wrap gap-4 mb-6 text-neutral-600 dark:text-neutral-400">
                    <div className="flex items-center">
                      {/* <Calendar className="w-4 h-4 mr-2" /> */}
                      <span className="font-medium">{bachelors.period}</span>
                    </div>
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-2" />
                      <span className="font-medium">{bachelors.location}</span>
                    </div>
                  </div>

                  <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed mb-6">
                    {bachelors.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {bachelors.highlights.map((highlight, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.05, y: -2 }}
                      className="bg-gradient-to-r from-accent-50 to-secondary-50 dark:from-accent-900/20 dark:to-secondary-900/20 p-3 rounded-lg border border-accent-100 dark:border-accent-800 hover:border-accent-200 dark:hover:border-accent-700 transition-all duration-200 cursor-default"
                    >
                      <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                        {highlight}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
