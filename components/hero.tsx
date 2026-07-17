"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { contactLinks } from "@/data/contact";
import { contactIcons } from "@/components/icons";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export default function Hero() {
  return (
    <motion.section
      id="profil"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="mx-auto flex w-full max-w-5xl scroll-mt-24 flex-col items-center gap-12 px-6 py-20 font-sans sm:px-10 md:flex-row md:items-start"
    >
      <motion.div
        variants={itemVariants}
        className="flex flex-col items-center gap-4 md:items-start md:pt-2"
      >
        <div className="relative h-40 w-40 shrink-0 overflow-hidden rounded-full bg-violet-100 ring-4 ring-white dark:bg-violet-500/10 dark:ring-zinc-900 sm:h-48 sm:w-48">
          <Image
            src="/images/Alexandre%20Joniec.png"
            alt="Alexandre Joniec"
            fill
            sizes="(max-width: 640px) 10rem, 12rem"
            className="object-cover"
            preload
          />
        </div>
      </motion.div>

      <div className="flex flex-1 flex-col gap-6 text-center md:text-left">
        <motion.div variants={itemVariants} className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
            Alexandre Joniec
          </h1>
          <p className="text-lg font-medium text-violet-600 dark:text-violet-400">
            Ludothécaire, animateur et créateur, je place le jeu au cœur de la
            découverte de soi et des autres.
          </p>
        </motion.div>

        <motion.p
          variants={itemVariants}
          className="text-base leading-relaxed text-zinc-600 dark:text-zinc-300"
        >
          Après un parcours initial en développement informatique, j&apos;ai
          choisi de me réorienter vers le milieu culturel et créatif, un
          domaine dans lequel je peux m&apos;épanouir pleinement. Mon
          cheminement m&apos;a mené à découvrir un métier qui allie passion,
          inclusion et découverte : l&apos;animation ludique.
        </motion.p>

        <motion.ul
          variants={itemVariants}
          className="flex flex-wrap justify-center gap-3 md:justify-start"
        >
          {contactLinks.map(({ id, label, href }) => {
            const Icon = contactIcons[id];
            return (
              <li key={id}>
                <motion.a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 rounded-full border border-zinc-200 px-3.5 py-2 text-sm text-zinc-700 transition-colors hover:border-violet-300 hover:bg-violet-50 hover:text-violet-700 dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-violet-800 dark:hover:bg-violet-500/10 dark:hover:text-violet-300"
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </motion.a>
              </li>
            );
          })}
        </motion.ul>

        <motion.div
          variants={itemVariants}
          className="mt-4 flex flex-col gap-2 border-t border-zinc-200 pt-6 text-left dark:border-zinc-800"
        >
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            Pourquoi le jeu ?
          </h2>
          <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
            Pour moi, le jeu est bien plus qu&apos;un simple passe-temps. Il
            crée des liens, aide les jeunes à appréhender des codes sociaux, et
            permet à chacun, enfants comme adultes, d&apos;explorer de
            nouvelles facettes de leur personnalité. Le jeu de rôle, par
            exemple, est un excellent outil pour stimuler l&apos;imagination
            et découvrir des façons de penser ou d&apos;agir différentes.
          </p>
        </motion.div>
      </div>
    </motion.section>
  );
}
