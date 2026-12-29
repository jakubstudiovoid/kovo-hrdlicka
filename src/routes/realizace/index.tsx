import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/home-page";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { SiteShell } from "@/components/site-shell";
import {
  categorySlug,
  projectTypes,
  projects,
} from "@/data/projects";
import { seoHead } from "@/lib/seo";
import { cn } from "@/lib/utils";

type RealizaceSearch = {
  typ?: string;
};

export const Route = createFileRoute("/realizace/")({
  validateSearch: (search: Record<string, unknown>): RealizaceSearch => ({
    typ:
      typeof search.typ === "string" && search.typ.length > 0
        ? search.typ
        : undefined,
  }),
  head: () =>
    seoHead(
      "Realizace",
      "Hotové zakázky Kovovýroba Hrdlička — schodiště, zábradlí, brány a ocelové konstrukce. Nová Ves nad Nisou.",
    ),
  component: RealizaceIndex,
});

function RealizaceIndex() {
  const { typ } = Route.useSearch();
  const visible = typ
    ? projects.filter((p) => categorySlug(p.category) === typ)
    : projects;

  const firstRow = ["Schodiště", "Zábradlí", "Terasy"].filter((type) =>
    projectTypes.includes(type),
  );
  const secondRow = projectTypes.filter((type) => !firstRow.includes(type));

  return (
    <SiteShell>
      <PageHero kicker="Portfolio" title="Realizace">
        Vybrané zakázky. Každá konstrukce je navržena podle objektu, účelu
        a zaměření na místě.
      </PageHero>

      <section className="page-grid py-14 md:py-20">
        <nav aria-label="Filtr podle typu" className="mb-10 border-b border-line">
          <div className="flex flex-col gap-y-2 sm:hidden">
            <div className="flex flex-wrap gap-x-1">
              <FilterLink label="Vše" active={!typ} />
              {firstRow.map((type) => (
                <FilterLink
                  key={type}
                  label={type}
                  typ={categorySlug(type)}
                  active={typ === categorySlug(type)}
                />
              ))}
            </div>
            <div className="flex flex-wrap gap-x-1">
              {secondRow.map((type) => (
                <FilterLink
                  key={type}
                  label={type}
                  typ={categorySlug(type)}
                  active={typ === categorySlug(type)}
                />
              ))}
            </div>
          </div>

          <div className="hidden flex-wrap gap-x-1 gap-y-2 sm:flex">
            <FilterLink label="Vše" active={!typ} />
            {projectTypes.map((type) => (
              <FilterLink
                key={type}
                label={type}
                typ={categorySlug(type)}
                active={typ === categorySlug(type)}
              />
            ))}
          </div>
        </nav>

        {visible.length > 0 ? (
          <div className="grid gap-10 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-14">
            {visible.map((project, i) => (
              <ProjectCard key={project.slug} project={project} delay={i * 40} />
            ))}
          </div>
        ) : (
          <p className="py-10 text-sm text-muted">
            V této kategorii zatím nejsou žádné realizace.
          </p>
        )}
      </section>

      <section className="border-t border-line">
        <div className="page-grid py-16 md:py-20">
          <Reveal>
            <p className="kicker">Poptávka</p>
            <h2 className="mt-4 font-medium text-3xl tracking-tight">
              Podobné zadání
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
              Schodiště, zábradlí, brány, terasy, přístřešky a nábytek. Popište
              zakázku, navrhneme řešení.
            </p>
            <Link
              to="/kontakt"
              className="mt-8 inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase transition-colors duration-200 hover:text-steel"
            >
              Kontakt
              <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
            </Link>
          </Reveal>
        </div>
      </section>
    </SiteShell>
  );
}

function FilterLink({
  label,
  typ,
  active,
}: {
  label: string;
  typ?: string;
  active: boolean;
}) {
  return (
    <Link
      to="/realizace"
      search={typ ? { typ } : {}}
      resetScroll={false}
      activeOptions={{ exact: true, includeSearch: true, explicitUndefined: true }}
      aria-current={active ? "page" : undefined}
      className={cn(
        "-mb-px border-b px-2 pb-3 text-xs tracking-[0.16em] uppercase transition-colors duration-200 sm:px-3",
        active
          ? "border-transparent text-fg sm:border-fg"
          : "border-transparent text-muted hover:text-fg",
      )}
    >
      {label}
    </Link>
  );
}
