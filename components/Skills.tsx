"use client";

import { motion } from "framer-motion";
import { skillCategories } from "@/data/skills";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export default function Skills() {
  return (
    <section id="competences" className="mx-auto w-full max-w-6xl scroll-mt-24 px-6 py-16 sm:px-10">
      <h2 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
        Compétences
      </h2>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={containerVariants}
        className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2"
      >
        {skillCategories.map(({ id, category, skills }) => (
          <motion.div
            key={id}
            variants={cardVariants}
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950"
          >
            <h3 className="flex items-center gap-2 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
              <span className="h-2 w-2 rounded-full bg-violet-500" />
              {category}
            </h3>
            <ul className="mt-4 flex flex-col gap-2">
              {skills.map((skill) => (
                <li
                  key={skill}
                  className="flex gap-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400"
                >
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-600" />
                  {skill}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
