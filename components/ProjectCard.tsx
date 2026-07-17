"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Project } from "@/data/projects";

const MotionLink = motion.create(Link);

const statusStyles: Record<Project["status"], string> = {
  "Terminé":
    "text-emerald-700 ring-emerald-600/20 dark:text-emerald-400 dark:ring-emerald-400/20",
  "En cours":
    "text-amber-700 ring-amber-600/20 dark:text-amber-400 dark:ring-amber-400/20",
  Prototype:
    "text-zinc-700 ring-zinc-600/20 dark:text-zinc-300 dark:ring-zinc-400/20",
};

export default function ProjectCard({ project }: { project: Project }) {
  const { title, description, tags, imageUrl, link, status } = project;

  const card = (
    <>
      <div className="relative aspect-16/10 w-full overflow-hidden bg-zinc-100 dark:bg-zinc-900">
        <Image
          src={imageUrl}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <span
          className={`absolute top-3 right-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-medium ring-1 ring-inset backdrop-blur-sm dark:bg-zinc-950/90 ${statusStyles[status]}`}
        >
          {status}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          {title}
        </h3>
        <p className="line-clamp-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          {description}
        </p>
        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-zinc-200 px-2.5 py-1 text-xs text-zinc-600 dark:border-zinc-800 dark:text-zinc-400"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </>
  );

  const cardClassName =
    "group flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm hover:shadow-lg hover:shadow-zinc-900/5 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:shadow-black/30";

  const motionProps = {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: { duration: 0.5, ease: "easeOut" as const },
    whileHover: { y: -6, transition: { type: "spring" as const, stiffness: 300, damping: 20 } },
  };

  if (link) {
    return (
      <MotionLink
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className={cardClassName}
        {...motionProps}
      >
        {card}
      </MotionLink>
    );
  }

  return (
    <motion.div className={cardClassName} {...motionProps}>
      {card}
    </motion.div>
  );
}
