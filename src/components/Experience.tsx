




import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Briefcase, Calendar, MapPin, ChevronRight } from 'lucide-react';

interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  responsibilities: string[];
  technologies: string[];
}

const Experience: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const experiences: ExperienceItem[] = [
    {
      company: 'LinkedIn',
      role: 'Fraud Analyst',
      period: 'Jan 2022 - Jun 2023',
      location: 'India',
      responsibilities: [
        'Reviewed high-risk job postings by assessing identity inconsistencies, IP location mismatches, device fingerprints, and behavioral deviations using LinkedIn risk tools, lowering fraudulent listing approvals by 29%.',
        'Conducted entity validation through KYC-aligned checks and cross-referenced accounts with LexisNexis and TLOxp, improving classification accuracy of suspicious recruiters by 22%.',
        'Identified coordinated abuse by analyzing device reuse, geolocation patterns, and activity velocity, blocking over 1,400 fraudulent or synthetic recruiter profiles.',
        'Validated real-time alerts by reviewing manipulation indicators through IP intelligence and anomaly analysis, reducing active fraud exposure by 18% on high-volume review days.',
        'Mapped repeated fraud patterns through activity clusters and cross-account links, guiding updates to rule logic and reducing false-negative outcomes.',
        'Escalated high-severity findings to Fraud Operations, Legal and Compliance by documenting evidence, risk indicators and AML-aligned red flags to support accurate case decisions.',
        'Captured detailed case narratives with validated artifacts and structured risk documentation, improving audit readiness and review transparency.',
        'Produced pattern insights using Excel and Power BI, enabling enhancements to reviewer workflows and platform safeguards.'
      ],
      technologies: ['LinkedIn Risk Tools', 'LexisNexis', 'TLOxp', 'Excel', 'Power BI']
    },
    {
      company: 'Amazon Development Centre',
      role: 'Transaction Risk Investigator',
      period: 'Mar 2017 - Dec 2021',
      location: 'India',
      responsibilities: [
        'Investigated suspicious transactions by reviewing device fingerprints, IP behavior, payment irregularities and anomaly signals via Amazon risk engines, reducing fraudulent approvals by 17%.',
        'Improved customer legitimacy checks by comparing account behavior, ATO indicators and KYC-aligned verification data, increasing detection accuracy of synthetic or manipulated accounts by 21%.',
        'Assessed real-time risk alerts by interpreting velocity deviations, abnormal payment sequences and behavioral inconsistencies, strengthening block-and-allow decisions during peak volume windows.',
        'Reduced recurring fraud activity by analyzing device reuse, cross-market behaviors, refund misuse and chargeback trends, contributing to a 14% decline in repeated fraud attempts.',
        'Adapted investigative techniques to regional fraud patterns across IN, GB and FR marketplaces, improving decision consistency in global review queues.',
        'Coached analysts on interpreting fraud indicators, reviewing behavioral signals and documenting evidence clearly, reducing escalation cases from new team members.',
        'Lowered MRR defects by evaluating reversal cases, identifying decision gaps and recommending rule-logic refinements that improved error trends across marketplaces.',
        'Prepared audit-ready investigations by documenting rationale, verified evidence and RCA summaries aligned with internal compliance controls.'
      ],
      technologies: ['Amazon Risk Engines', 'SQL', 'Excel', 'Fraud Analysis']
    },
    {
      company: 'Oracle',
      role: 'KYC Analyst',
      period: 'Jul 2014 - Oct 2016',
      location: 'India',
      responsibilities: [
        'Evaluated customer credit exposure by reviewing payment behavior, aging buckets and account activity using Oracle systems, improving early identification of high-risk accounts by 12%.',
        'Resolved billing discrepancies through contract validation, transaction reconciliation and documentation checks, reducing repeat issues by 15%.',
        'Verified account legitimacy through KYC-aligned checks, reviewing business details and payment consistency to support accurate risk categorization.',
        'Improved on-time payment rates by 14% by analyzing DSO trends, overdue balances and customer payment behavior.',
        'Coordinated with Legal, Accounts Receivable, Sales and Order Management to close escalated cases in line with financial-control requirements.',
        'Identified delinquency indicators by analyzing historical transactions and communication logs to support reliable risk forecasting.',
        'Prepared audit-ready summaries including reconciled statements and verified account histories, improving documentation quality.',
        'Reduced recurring discrepancies by tracing root-cause sources and ensuring contract-to-invoice alignment, contributing to an 11% decline in rework.'
      ],
      technologies: ['Oracle Systems', 'KYC', 'Risk Analysis', 'Excel']
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut' as const
      }
    }
  };

  return (
    <section
      id="experience"
      ref={ref}
      className="py-20 lg:py-32 bg-gradient-to-br from-neutral-50 to-primary-50/30 dark:from-neutral-800 dark:to-neutral-900 relative overflow-hidden flex flex-col items-center justify-center"
    >
      {/* Background decorations */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-gradient-to-l from-primary-200/30 to-accent-200/30 dark:from-primary-800/20 dark:to-accent-800/20 rounded-full blur-3xl translate-x-1/2"></div>
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-gradient-to-r from-muted-200/30 to-secondary-200/30 dark:from-muted-800/20 dark:to-secondary-800/20 rounded-full blur-3xl -translate-x-1/2"></div>

      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold text-neutral-900 dark:text-white mb-6">
            Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent-400">Experience</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-400 to-accent-400 mx-auto rounded-full" />
        </motion.div>

        {/* Timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="relative flex flex-col items-center justify-center"
        >
          {/* Timeline line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-400 via-accent-400 to-muted-500 transform -translate-x-1/2"></div>

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="relative w-full max-w-2xl mb-16 flex flex-col items-center justify-center"
            >
              {/* Timeline dot */}


              {/* Content card */}
              <motion.div
                whileHover={{
                  scale: 1.02,
                  boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
                }}
                className="bg-white/80 dark:bg-neutral-800/80 backdrop-blur-sm p-6 md:p-8 rounded-2xl shadow-lg border border-neutral-200/50 dark:border-neutral-700/50 group hover:border-primary-300/50 dark:hover:border-primary-600/50 transition-all duration-300 mt-8 text-left"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl md:text-2xl font-display font-bold text-neutral-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300">
                      {exp.role}
                    </h3>
                    <p className="text-lg font-semibold text-primary-600 dark:text-primary-400 mb-2">
                      {exp.company}
                    </p>
                  </div>
                  <Briefcase className="w-6 h-6 text-primary-500 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                </div>

                {/* Meta info */}
                <div className="flex flex-wrap gap-4 mb-6 text-sm text-neutral-600 dark:text-neutral-400">
                  <div className="flex items-center justify-center mx-auto gap-2">
                    <Calendar className="w-4 h-4" />
                    {exp.period}
                  </div>
                  <div className="flex items-center justify-center mx-auto gap-2">
                    <MapPin className="w-4 h-4" />
                    {exp.location}
                  </div>
                </div>

                {/* Responsibilities */}
                <ul className="space-y-3 mb-6">
                  {exp.responsibilities.map((responsibility, idx) => (
                    <li key={idx} className="flex items-start text-neutral-700 dark:text-neutral-300">
                      <ChevronRight className="w-4 h-4 text-primary-500 mt-1 mr-2 flex-shrink-0" />
                      <span className="text-sm md:text-base leading-relaxed">{responsibility}</span>
                    </li>
                  ))}
                </ul>

                {/* Technologies */}
                <div className="flex flex-wrap justify-center gap-2">
                  {exp.technologies.map((tech, techIdx) => (
                    <motion.span
                      key={techIdx}
                      whileHover={{ scale: 1.05, y: -2 }}
                      className="px-3 py-1 text-xs font-medium bg-gradient-to-r from-primary-100 to-accent-100 dark:from-primary-900/30 dark:to-accent-900/30 text-primary-700 dark:text-primary-300 rounded-full border border-primary-200/50 dark:border-primary-700/50 hover:shadow-md transition-all duration-200"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
