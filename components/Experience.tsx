"use client";

import { motion } from "framer-motion";
import { education, experience } from "@/data/experience";

function getStartYear(period: string): number {
  const match = period.match(/\d{4}/);
  return match ? Number(match[0]) : 0;
}

function sortByDateDesc<T extends { period: string }>(items: T[]): T[] {
  return [...items].sort((a, b) => getStartYear(b.period) - getStartYear(a.period));
}

const sortedEducation = sortByDateDesc(education);
const sortedExperience = sortByDateDesc(experience);

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export default function Experience() {
  return (
    <section id="formations" className="mx-auto w-full max-w-6xl scroll-mt-24 px-6 py-16 sm:px-10">
      <h2 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
        Formations &amp; Expériences
      </h2>

      <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-2">
        <div>
          <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
            Formations
          </h3>
          <motion.ol
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={containerVariants}
            className="mt-6 flex flex-col gap-6 border-l border-zinc-200 dark:border-zinc-800"
          >
            {sortedEducation.map(({ id, title, period, institution, description }) => (
              <motion.li
                key={id}
                variants={itemVariants}
                className="relative pl-6"
              >
                <span className="absolute top-1.5 -left-[5px] h-2.5 w-2.5 rounded-full bg-violet-500" />
                <div className="flex flex-wrap items-baseline gap-x-2">
                  <h4 className="font-semibold text-zinc-900 dark:text-zinc-50">
                    {title}
                  </h4>
                  <span className="text-xs font-medium text-violet-600 dark:text-violet-400">
                    {period}
                  </span>
                </div>
                <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                  {institution}
                </p>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                  {description}
                </p>
              </motion.li>
            ))}
          </motion.ol>
        </div>

        <div>
          <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
            Expériences
          </h3>
          <motion.ol
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={containerVariants}
            className="mt-6 flex flex-col gap-8 border-l border-zinc-200 dark:border-zinc-800"
          >
            {sortedExperience.map(
              ({ id, title, period, organization, tasks, achievements, description }) => (
                <motion.li
                  key={id}
                  variants={itemVariants}
                  className="relative pl-6"
                >
                  <span className="absolute top-1.5 -left-[5px] h-2.5 w-2.5 rounded-full bg-violet-500" />
                  <div className="flex flex-wrap items-baseline gap-x-2">
                    <h4 className="font-semibold text-zinc-900 dark:text-zinc-50">
                      {title}
                    </h4>
                    <span className="text-xs font-medium text-violet-600 dark:text-violet-400">
                      {period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                    {organization}
                  </p>

                  {description && (
                    <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                      {description}
                    </p>
                  )}

                  {tasks && (
                    <ul className="mt-2 flex flex-col gap-1.5">
                      {tasks.map((task) => (
                        <li
                          key={task}
                          className="flex gap-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400"
                        >
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-600" />
                          {task}
                        </li>
                      ))}
                    </ul>
                  )}

                  {achievements && (
                    <div className="mt-3">
                      <p className="text-xs font-semibold tracking-wide text-zinc-500 uppercase dark:text-zinc-400">
                        Réalisations
                      </p>
                      <ul className="mt-2 flex flex-col gap-1.5">
                        {achievements.map((achievement) => (
                          <li
                            key={achievement}
                            className="flex gap-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400"
                          >
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-violet-400 dark:bg-violet-500" />
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </motion.li>
              )
            )}
          </motion.ol>
        </div>
      </div>
    </section>
  );
}
