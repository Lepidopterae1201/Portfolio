import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Hero from "@/components/hero";
import Nav from "@/components/Nav";
import ProjectCard from "@/components/ProjectCard";
import Skills from "@/components/Skills";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <>
      <Nav />
      <div className="flex flex-1 flex-col bg-zinc-50 dark:bg-black">
        <Hero />

        <div className="border-y border-zinc-200 bg-white dark:border-zinc-900 dark:bg-zinc-950/40">
          <Skills />
        </div>

        <Experience />

        <div className="border-y border-zinc-200 bg-white dark:border-zinc-900 dark:bg-zinc-950/40">
          <section
            id="projets"
            className="mx-auto w-full max-w-6xl scroll-mt-24 px-6 py-16 sm:px-10"
          >
            <h2 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
              Projets
            </h2>
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </section>
        </div>
      </div>
      <Footer />
    </>
  );
}
