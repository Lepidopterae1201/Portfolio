import { contactLinks } from "@/data/contact";
import { contactIcons } from "@/components/icons";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-200 bg-white dark:border-zinc-900 dark:bg-zinc-950">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 px-6 py-12 text-center sm:px-10">
        <div className="flex flex-col gap-2">
          <p className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            Envie d&apos;échanger ou de collaborer ?
          </p>
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            N&apos;hésitez pas à me contacter, je réponds avec plaisir.
          </p>
        </div>

        <a
          href="mailto:alexandre.joniec@proton.me"
          className="rounded-full bg-violet-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-violet-700"
        >
          Me contacter
        </a>

        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3">
          {contactLinks.map(({ id, label, href }) => {
            const Icon = contactIcons[id];
            return (
              <li key={id}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="flex items-center gap-2 text-sm text-zinc-600 transition-colors hover:text-violet-700 dark:text-zinc-400 dark:hover:text-violet-300"
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </a>
              </li>
            );
          })}
        </ul>

        <p className="text-xs text-zinc-500 dark:text-zinc-500">
          © {year} Alexandre Joniec
        </p>
      </div>
    </footer>
  );
}
