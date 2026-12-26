"use client";

import * as React from "react";
import { ExternalLink, Globe, Languages, ScrollText, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  BASE_URL, ECOSYSTEM_STATS, EDUCATION_URL, HONESTY_LINK, INVESTMENT_URL,
  SECTORS, UI_LABELS,
} from "./content";
import { useM2yLocale, Ltr } from "./locale";
import { SectorCard } from "./sector-card";

/**
 * M2Y Developers flagship brand portal (m2y.net): bilingual AR-first hub for
 * all five official sectors with honest numbers and direct conversion links.
 * Composition only — content lives in content.ts, cards in sector-card.tsx.
 */

export function M2yPortal() {
  const { locale, toggle, t } = useM2yLocale();
  const labels = React.useMemo(() => {
    const entries = Object.entries(UI_LABELS).map(([key, value]) => [key, value[locale]] as const);
    return Object.fromEntries(entries) as Record<keyof typeof UI_LABELS, string>;
  }, [locale]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <a href={BASE_URL} className="flex items-center gap-2.5" aria-label="M2Y Developers">
            <img src="/m2y-logo.svg" alt="M2Y Developers logo" className="h-9 w-9" width={36} height={36} />
            <span className="leading-tight">
              <span className="block text-base font-extrabold tracking-tight">
                <Ltr>M2Y Developers</Ltr>
              </span>
              <span className="block text-[11px] text-muted-foreground">{labels.brandTagline} · <Ltr>m2y.net</Ltr></span>
            </span>
          </a>
          <nav className="hidden items-center gap-5 text-sm font-semibold md:flex" aria-label={labels.navSectors}>
            <a href="#sectors" className="text-muted-foreground transition-colors hover:text-foreground">{labels.navSectors}</a>
            <a href="#sectors" className="text-muted-foreground transition-colors hover:text-foreground">{labels.navTools}</a>
            <a href="#honesty" className="text-muted-foreground transition-colors hover:text-foreground">{labels.navHonesty}</a>
            <a href="#footer" className="text-muted-foreground transition-colors hover:text-foreground">{labels.navContact}</a>
          </nav>
          <Button size="sm" variant="outline" className="gap-1.5" onClick={toggle} aria-label={labels.ariaLocale} title={labels.ariaLocale}>
            <Languages className="h-4 w-4" aria-hidden="true" />
            {labels.langToggle}
          </Button>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden border-b bg-gradient-to-b from-primary/5 via-transparent to-transparent">
          <div className="mx-auto max-w-6xl space-y-6 px-4 py-16 sm:py-20">
            <Badge variant="outline" className="gap-2 px-3 py-1 text-xs">
              <ShieldCheck className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              {labels.heroBadge}
            </Badge>
            <h1 className="max-w-3xl text-3xl font-extrabold leading-[1.35] tracking-tight sm:text-5xl sm:leading-[1.3]">
              {locale === "ar" ? (
                <>
                  منظومة <Ltr>M2Y</Ltr>: تعليم هندسي بعمق صناعي، وأدوات تعمل داخل متصفحك
                </>
              ) : (
                UI_LABELS.heroTitle.en
              )}
            </h1>
            <p className="max-w-3xl text-base leading-8 text-muted-foreground sm:text-lg sm:leading-9">{labels.heroSubtitle}</p>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg" className="gap-2">
                <a href={SECTORS[0].links[0].href} target="_blank" rel="noopener noreferrer">
                  {labels.heroCtaPrimary}
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </Button>
              <Button asChild size="lg" variant="secondary" className="gap-2">
                <a href={SECTORS[1].links[0].href} target="_blank" rel="noopener noreferrer">
                  {labels.heroCtaEngineering}
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="gap-2">
                <a href={INVESTMENT_URL} target="_blank" rel="noopener noreferrer">
                  {labels.heroCtaInvestment}
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </Button>
            </div>
          </div>
        </section>

        {/* Ecosystem stats */}
        <section className="border-b" aria-label={labels.statsTitle}>
          <div className="mx-auto max-w-6xl px-4 py-10">
            <h2 className="mb-5 text-sm font-bold text-muted-foreground">{labels.statsTitle}</h2>
            <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {ECOSYSTEM_STATS.map((stat) => (
                <div key={stat.label.en} className="rounded-xl border bg-card p-4 text-center shadow-sm">
                  <dt className="order-2 mt-1 text-xs leading-5 text-muted-foreground">{t(stat.label)}</dt>
                  <dd className="text-2xl font-extrabold tabular-nums text-primary">
                    <Ltr>{stat.value}</Ltr>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Five sectors */}
        <section id="sectors" className="scroll-mt-20" aria-label={labels.sectorsTitle}>
          <div className="mx-auto max-w-6xl space-y-3 px-4 pt-14">
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{labels.sectorsTitle}</h2>
            <p className="max-w-2xl text-sm leading-7 text-muted-foreground">{labels.sectorsSubtitle}</p>
          </div>
          <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 lg:grid-cols-2">
            {SECTORS.map((sector, index) => (
              <SectorCard key={sector.id} sector={sector} index={index} />
            ))}
          </div>
        </section>

        {/* Honesty strip */}
        <section id="honesty" className="scroll-mt-20 border-t bg-muted/30" aria-label={labels.honestyTitle}>
          <div className="mx-auto max-w-6xl px-4 py-14">
            <Card className="border-primary/25">
              <CardContent className="space-y-4 p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-3">
                  <Badge className="gap-1.5">
                    <ScrollText className="h-3.5 w-3.5" aria-hidden="true" />
                    {labels.honestyBadge}
                  </Badge>
                  <h2 className="text-xl font-extrabold tracking-tight sm:text-2xl">{labels.honestyTitle}</h2>
                </div>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {[
                    { icon: ShieldCheck, title: t({ ar: "حتمية 100%", en: "100% deterministic" }), body: t({ ar: "محركات بمعادلات مغلقة الصيغة — صفر ادعاءات ذكاء اصطناعي توليدي.", en: "Closed-form engines — zero generative-AI claims." }) },
                    { icon: Globe, title: t({ ar: "عربي أولًا", en: "Arabic-first" }), body: t({ ar: "عمق عربي مساوٍ للإنجليزية في كل منصة ومنتج.", en: "Arabic depth equal to English on every platform." }) },
                    { icon: Languages, title: t({ ar: "بلا اشتراكات خفية", en: "No hidden subscriptions" }), body: t({ ar: "الأدوات المجانية بلا تسجيل ولا رفع بيانات — ونقول لا عندما لا يكون شيء جاهزًا.", en: "Free tools with no signup and no uploads — and a clear no when something is not ready." }) },
                    { icon: ScrollText, title: t({ ar: "أرقام موثقة", en: "Verified numbers" }), body: t({ ar: "كل إحصاء في هذه البوابة يقابل محتوى حيًا على منصاتنا.", en: "Every figure here maps to live content on our platforms." }) },
                  ].map((item) => (
                    <div key={item.title} className="rounded-xl border bg-card p-4">
                      <item.icon className="mb-2 h-5 w-5 text-primary" aria-hidden="true" />
                      <h3 className="text-sm font-bold">{item.title}</h3>
                      <p className="mt-1 text-xs leading-6 text-muted-foreground">{item.body}</p>
                    </div>
                  ))}
                </div>
                <p className="max-w-4xl text-sm leading-8 text-muted-foreground">{labels.honestyItems}</p>
                <Button asChild variant="outline" className="gap-2">
                  <a href={HONESTY_LINK} target="_blank" rel="noopener noreferrer">
                    {labels.honestyCta}
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer id="footer" className="border-t bg-muted/20">
        <div className="mx-auto max-w-6xl space-y-6 px-4 py-12">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="space-y-3">
              <p className="text-base font-extrabold"><Ltr>M2Y Developers</Ltr></p>
              <p className="max-w-sm text-sm leading-7 text-muted-foreground">{labels.footerAbout}</p>
            </div>
            <div>
              <h2 className="mb-3 text-sm font-bold">{labels.footerPlatforms}</h2>
              <ul className="space-y-2 text-sm">
                {[
                  { label: <Ltr>smarteducation.sbs</Ltr>, href: EDUCATION_URL },
                  { label: <Ltr>invist.m2y.net</Ltr>, href: INVESTMENT_URL },
                  { label: <Ltr>smarteducation.sbs/engineering</Ltr>, href: `${EDUCATION_URL}/engineering` },
                  { label: <Ltr>smarteducation.sbs/free-tools</Ltr>, href: `${EDUCATION_URL}/free-tools` },
                ].map((link) => (
                  <li key={link.href}>
                    <a className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground" href={link.href} target="_blank" rel="noopener noreferrer">
                      {link.label}
                      <ExternalLink className="h-3 w-3 opacity-50" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="mb-3 text-sm font-bold">{labels.footerSectorLinks}</h2>
              <ul className="space-y-2 text-sm">
                {SECTORS.filter((sector) => sector.links.length > 0).map((sector) => (
                  <li key={sector.id}>
                    <a className="text-muted-foreground transition-colors hover:text-foreground" href={sector.links[0].href} target="_blank" rel="noopener noreferrer">
                      {t(sector.title)}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <Separator />
          <p className="text-center text-xs text-muted-foreground">{labels.footerLegal}</p>
        </div>
      </footer>
    </div>
  );
}
