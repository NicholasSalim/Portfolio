import {
  siGit,
  siGithub,
  siGooglegemini,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPrisma,
  siReact,
  siRedis,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVercel,
  type SimpleIcon,
} from "simple-icons";

const toolLogos: SimpleIcon[] = [
  siNextdotjs,
  siReact,
  siTypescript,
  siTailwindcss,
  siNodedotjs,
  siPostgresql,
  siSupabase,
  siPrisma,
  siRedis,
  siGooglegemini,
  siGit,
  siGithub,
  siVercel,
];

function BeltGroup({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <ul aria-hidden={duplicate} className="flex shrink-0 items-center gap-4 pr-4 sm:gap-6 sm:pr-6">
      {toolLogos.map((icon) => (
        <li
          key={`${duplicate ? "dup-" : ""}${icon.slug}`}
          title={icon.title}
          aria-label={duplicate ? undefined : icon.title}
          className="group flex size-24 shrink-0 items-center justify-center rounded-[20px] border border-ocean-bright/25 bg-panel/75 text-muted shadow-[0_0_32px_-10px_rgba(29,116,232,0.6)] backdrop-blur-md transition-[border-color,background-color,color,box-shadow] duration-200 hover:border-ocean-bright/70 hover:bg-panel-hover hover:text-ocean-bright hover:shadow-[0_0_38px_-6px_rgba(77,166,255,0.8)] sm:size-32 sm:rounded-[24px]"
        >
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="size-10 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-110 sm:size-13"
            aria-hidden="true"
          >
            <path d={icon.path} />
          </svg>
        </li>
      ))}
    </ul>
  );
}

import { Reveal } from "./motion-primitives";

export function ToolsBelt() {
  return (
    <section id="tools" className="scroll-mt-24 py-18 sm:py-24">
      <Reveal direction="from-right" className="mb-10">
        <h2 className="font-display text-[clamp(32px,4.2vw,52px)] leading-tight font-bold tracking-tight text-fg">
          Tools I work with
        </h2>
        <p className="mt-3 max-w-[48ch] text-base text-muted">
          Here are some technologies and tools I regularly use.
        </p>
      </Reveal>

      <Reveal direction="from-left" delay={0.1} className="relative">
        {/* Ocean blue conveyor glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-6 -inset-y-6 rounded-full bg-[radial-gradient(ellipse_at_50%_50%,rgba(29,116,232,0.28),rgba(14,165,233,0.1)_52%,transparent_76%)] blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ocean-bright/50 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-ocean-bright/50 to-transparent"
        />

        <div
          className="marquee-track relative overflow-hidden py-8 sm:py-10 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
          aria-label="Tools and technologies"
        >
          <div className="animate-marquee flex w-max motion-reduce:w-auto motion-reduce:flex-wrap motion-reduce:justify-center">
            <BeltGroup />
            <div className="motion-reduce:hidden">
              <BeltGroup duplicate />
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
