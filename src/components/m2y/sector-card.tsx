"use client";

import { ArrowLeftRight, ExternalLink, Factory, Gauge, GraduationCap, Hammer, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { type Sector } from "./content";
import { useM2yLocale, Ltr } from "./locale";

/**
 * One official M2Y sector: honest stats, real highlights, direct live links
 * — or a clearly labeled roadmap card with NO fake link when live=false.
 */

const ICONS = {
  graduation: GraduationCap,
  cog: Gauge,
  chart: TrendingUp,
  wrench: Hammer,
  factory: Factory,
} as const;

export function SectorCard({ sector, index }: { sector: Sector; index: number }) {
  const { locale, t } = useM2yLocale();
  const Icon = ICONS[sector.icon];
  return (
    <Card className="group relative overflow-hidden border-border/70 transition-shadow hover:shadow-lg">
      <div className="absolute inset-x-0 top-0 h-1" style={{ backgroundColor: sector.accent }} aria-hidden="true" />
      <CardContent className="space-y-5 p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span
              className="flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-sm"
              style={{ backgroundColor: sector.accent }}
              aria-hidden="true"
            >
              <Icon className="h-6 w-6" />
            </span>
            <div>
              <p className="text-xs font-semibold text-muted-foreground">
                <Ltr>{String(index + 1).padStart(2, "0")}</Ltr> · {t(sector.title)}
              </p>
              <h2 className="mt-1 text-lg font-bold leading-6">{t(sector.title)}</h2>
            </div>
          </div>
          <Badge variant={sector.live ? "default" : "outline"} className="shrink-0">
            {sector.live ? t({ ar: "منصة حية", en: "Live platform" }) : t({ ar: "خارطة طريق", en: "Roadmap" })}
          </Badge>
        </div>

        <p className="text-sm leading-7 text-muted-foreground">{t(sector.tagline)}</p>

        <dl className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {sector.stats.map((stat) => (
            <div key={`${sector.id}-${stat.value}-${stat.label.en}`} className="rounded-lg border bg-muted/40 p-2 text-center">
              <dt className="sr-only">{t(stat.label)}</dt>
              <dd>
                <span className="block text-lg font-extrabold tabular-nums" style={{ color: sector.accent }}>
                  <Ltr>{stat.value}</Ltr>
                </span>
                <span className="mt-0.5 block text-[11px] leading-4 text-muted-foreground">{t(stat.label)}</span>
              </dd>
            </div>
          ))}
        </dl>

        <div>
          <h3 className="mb-2 text-xs font-bold uppercase tracking-wide text-muted-foreground">
            {t({ ar: "ما ستجده فعليًا", en: "What you will actually find" })}
          </h3>
          <ul className="space-y-2">
            {sector.highlights.map((highlight) => (
              <li key={highlight.en.slice(0, 48)} className="flex gap-2 text-sm leading-7">
                <ArrowLeftRight className="mt-1.5 h-3.5 w-3.5 shrink-0 opacity-40 rtl:rotate-180" aria-hidden="true" />
                <span>
                  <HighlightText text={t(highlight)} />
                </span>
              </li>
            ))}
          </ul>
        </div>

        {sector.links.length > 0 ? (
          <div>
            <h3 className="mb-2 text-xs font-bold uppercase tracking-wide text-muted-foreground">
              {t({ ar: "روابط مباشرة", en: "Direct links" })}
            </h3>
            <div className="flex flex-wrap gap-2">
              {sector.links.map((link) => (
                <Button key={link.href} asChild size="sm" variant="outline" className="gap-1.5">
                  <a href={link.href} target="_blank" rel="noopener noreferrer" aria-label={t(link.label)}>
                    {t(link.label)}
                    <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                  </a>
                </Button>
              ))}
            </div>
          </div>
        ) : (
          <p className="rounded-lg border border-dashed bg-muted/30 p-3 text-xs leading-6 text-muted-foreground">
            {t({
              ar: "هذه الأنظمة تبني كمنتجات مؤسسية مستقلة — لن نضيف روابط وهمية قبل الإطلاق الفعلي.",
              en: "These systems are being built as standalone enterprise products — no fake links will be added before a real launch.",
            })}
          </p>
        )}

        {sector.live && sector.links[0] ? (
          <Button asChild className="w-full gap-2 text-white" style={{ backgroundColor: sector.accent }}>
            <a href={sector.links[0].href} target="_blank" rel="noopener noreferrer">
              {t({ ar: "فتح المنصة", en: "Open platform" })}
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </Button>
        ) : null}
      </CardContent>
    </Card>
  );
}

/**
 * Isolates Latin tokens (URL-ish words, cert acronyms, model names) inside
 * Arabic prose with <bdi dir="ltr"> so punctuation never flips.
 */
function HighlightText({ text }: { text: string }) {
  const parts = text.split(/((?:[A-Za-z][A-Za-z0-9./:-]*[A-Za-z0-9])(?:\s*[/+]\s*[A-Za-z0-9][A-Za-z0-9./:-]*)*)/g);
  return (
    <>
      {parts.map((part, index) =>
        /^[A-Za-z0-9./:+\s-]+$/.test(part) && /[A-Za-z]/.test(part) ? <Ltr key={index}>{part}</Ltr> : <span key={index}>{part}</span>,
      )}
    </>
  );
}
