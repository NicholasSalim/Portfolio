import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-line bg-bg/60 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-center px-4 py-8 text-center text-xs text-muted sm:px-8">
        <span>
          Designed and built by <span className="text-fg">{site.name}</span>
        </span>
      </div>
    </footer>
  );
}
