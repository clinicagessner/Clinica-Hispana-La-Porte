import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import {
  Clock,
  DoorOpen,
  HeartHandshake,
  Phone,
  Navigation,
  Wallet,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/animations/reveal";
import { FaqAccordion } from "@/components/shared/faq-accordion";
import { JsonLdBreadcrumb, JsonLdFaqPage, JsonLdMedicalClinicRef } from "@/components/seo/json-ld";
import { CONTACT_INFO } from "@/lib/constants";
import { absoluteUrl, buildAlternates, buildSocial } from "@/lib/seo";
import { ctaButton } from "@/lib/button-styles";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types";

// COPY local bilingüe (sin message keys), propio de esta landing.
const COPY = {
  "es": {
    "metaTitle": "Clínica Sin Cita en La Porte, TX | Abierto 7 Días",
    "metaDescription": "Atención médica sin cita en La Porte, TX, en español y sin seguro. Lunes a sábado de 9 AM a 9 PM y domingo de 9 AM a 7 PM.",
    "eyebrow": "La Porte · consulta al momento",
    "title": "En La Porte te atendemos el día que llegues",
    "subtitle": "Para los vecinos de La Porte, Deer Park y Shoreacres: Clínica Hispana Nueva Salud La Porte da consulta sin reservación, de lunes a sábado de 9 AM a 9 PM y domingo de 9 AM a 7 PM. No necesitas seguro.",
    "call": "Llamar ahora",
    "directions": "Cómo llegar",
    "benefitsTitle": "Por qué nos eligen los vecinos",
    "benefits": [
      {
        "title": "Sin reservar",
        "body": "Decides venir y vienes."
      },
      {
        "title": "Tarifas claras",
        "body": "Sin sorpresas en la cuenta."
      },
      {
        "title": "En tu idioma",
        "body": "Toda la consulta se explica en español."
      },
      {
        "title": "Fines de semana incluidos",
        "body": "Lunes a sábado de 9 AM a 9 PM y domingo de 9 AM a 7 PM."
      }
    ],
    "stepsTitle": "El recorrido de tu visita",
    "steps": [
      {
        "n": "1",
        "title": "Aviso en recepción",
        "body": "Nos dices por qué vienes."
      },
      {
        "n": "2",
        "title": "Valoración médica",
        "body": "Te examinan y, si conviene, se toman muestras ahí mismo."
      },
      {
        "n": "3",
        "title": "Indicaciones",
        "body": "Te explicamos el tratamiento y resolvemos preguntas."
      }
    ],
    "faqTitle": "Preguntas frecuentes",
    "faqs": [
      {
        "question": "¿Necesito reservar con anticipación?",
        "answer": "No. Atendemos al momento, de lunes a sábado de 9 AM a 9 PM y domingo de 9 AM a 7 PM."
      },
      {
        "question": "¿Puedo ir aunque no tenga seguro?",
        "answer": "Sí, sin problema."
      },
      {
        "question": "¿Qué servicios dan el mismo día?",
        "answer": "Medicina general, laboratorio, exámenes físicos, tratamiento de infecciones y atención de heridas menores."
      }
    ],
    "finalTitle": "Cerca de casa, en Spencer Hwy.",
    "finalBody": "9606 Spencer Hwy Ste D, La Porte, TX 77571"
  },
  "en": {
    "metaTitle": "Walk-In Clinic in La Porte, TX | Open 7 Days",
    "metaDescription": "Walk-in medical care in La Porte, in Spanish, with affordable pricing, no insurance required. Mon–Sat 9 AM to 9 PM; Sunday 9 AM to 7 PM.",
    "eyebrow": "La Porte · care on the spot",
    "title": "In La Porte we see you the day you come",
    "subtitle": "For neighbors in La Porte, Deer Park and Shoreacres: Clínica Hispana Nueva Salud La Porte offers visits without reservation, Monday to Saturday from 9 AM to 9 PM and Sunday from 9 AM to 7 PM. Insurance isn't required.",
    "call": "Call now",
    "directions": "Get directions",
    "benefitsTitle": "Why neighbors choose us",
    "benefits": [
      {
        "title": "No reservation",
        "body": "You decide to come and you come."
      },
      {
        "title": "Clear rates",
        "body": "No surprises on the bill."
      },
      {
        "title": "In your language",
        "body": "The whole visit is explained in Spanish."
      },
      {
        "title": "Weekends included",
        "body": "Monday to Saturday from 9 AM to 9 PM and Sunday from 9 AM to 7 PM."
      }
    ],
    "stepsTitle": "The path of your visit",
    "steps": [
      {
        "n": "1",
        "title": "Notice at the desk",
        "body": "You tell us why you're here."
      },
      {
        "n": "2",
        "title": "Medical assessment",
        "body": "You're examined and, when useful, samples are taken right there."
      },
      {
        "n": "3",
        "title": "Instructions",
        "body": "We explain the treatment and answer questions."
      }
    ],
    "faqTitle": "Frequently asked questions",
    "faqs": [
      {
        "question": "Do I need to reserve in advance?",
        "answer": "No. We see people on the spot, Monday to Saturday from 9 AM to 9 PM and Sunday from 9 AM to 7 PM."
      },
      {
        "question": "May I come even without insurance?",
        "answer": "Yes, no problem."
      },
      {
        "question": "Which services are same-day?",
        "answer": "General medicine, lab work, physical exams, infection treatment and minor wound care."
      }
    ],
    "finalTitle": "Close to home, on Spencer Hwy.",
    "finalBody": "9606 Spencer Hwy Ste D, La Porte, TX 77571"
  }
} as const;

const BENEFIT_ICONS = [DoorOpen, Wallet, HeartHandshake, Clock];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const c = COPY[locale === "en" ? "en" : "es"];
  return {
    title: c.metaTitle,
    description: c.metaDescription,
    alternates: buildAlternates("/walk-in", locale as Locale),
    ...buildSocial({
      title: c.metaTitle,
      description: c.metaDescription,
      path: "/walk-in",
      locale: locale as Locale,
    }),
  };
}

export default async function WalkInPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const loc = locale as Locale;
  const c = COPY[loc === "en" ? "en" : "es"];

  return (
    <>
      <JsonLdMedicalClinicRef />
      <JsonLdBreadcrumb
        items={[
          { name: loc === "en" ? "Home" : "Inicio", url: absoluteUrl("/", loc) },
          { name: c.eyebrow, url: absoluteUrl("/walk-in", loc) },
        ]}
      />
      <JsonLdFaqPage
        faqs={c.faqs.map((f) => ({ question: f.question, answer: f.answer }))}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-linear-to-br from-blue-primary via-blue-dark to-blue-deep py-20 text-sky-bg lg:py-28">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-20 -top-16 h-96 w-96 rounded-full bg-teal/15 blur-3xl"
        />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-teal-light">
              {c.eyebrow}
            </span>
            <h1 className="mx-auto mt-6 max-w-3xl font-heading text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
              {c.title}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-sky-bg/85">
              {c.subtitle}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={`tel:${CONTACT_INFO.phone}`}
                className={cn(ctaButton({ variant: "gold", size: "lg" }))}
              >
                <Phone className="h-5 w-5" />
                {c.call}
              </a>
              <a
                href={CONTACT_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(ctaButton({ variant: "white", size: "lg" }))}
              >
                <Navigation className="h-5 w-5" />
                {c.directions}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Beneficios */}
      <section className="bg-linear-to-b from-cloud to-sky-bg py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-heading text-3xl font-extrabold tracking-tight text-slate-dark">
            {c.benefitsTitle}
          </h2>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {c.benefits.map((b, i) => {
              const Icon = BENEFIT_ICONS[i];
              return (
                <Reveal key={b.title} delay={i * 70}>
                  <div className="h-full rounded-2xl border border-blue-light bg-white p-6">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-bg text-blue-primary">
                      <Icon className="h-6 w-6" />
                    </span>
                    <h3 className="mt-4 font-heading text-lg font-bold text-slate-dark">
                      {b.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-muted">
                      {b.body}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Cómo funciona */}
      <section className="bg-linear-to-b from-sky-bg to-cloud py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-heading text-3xl font-extrabold tracking-tight text-slate-dark">
            {c.stepsTitle}
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {c.steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 80}>
                <div className="relative h-full rounded-2xl border border-blue-light bg-white p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-primary font-heading text-lg font-extrabold text-white">
                    {s.n}
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-bold text-slate-dark">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-muted">
                    {s.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-linear-to-b from-cloud to-sky-bg py-20 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-heading text-3xl font-extrabold tracking-tight text-slate-dark">
            {c.faqTitle}
          </h2>
          <div className="mt-8 rounded-2xl border border-blue-light bg-white px-6 py-2 shadow-sm">
            <FaqAccordion
              items={c.faqs.map((f) => ({ question: f.question, answer: f.answer }))}
            />
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="bg-linear-to-b from-sky-bg to-blue-deep py-16 text-center">
        <div className="mx-auto max-w-3xl rounded-4xl bg-linear-to-br from-blue-deep via-blue-dark to-blue-deep px-6 py-12 text-sky-bg shadow-2xl shadow-blue-deep/20 sm:px-10">
          <h2 className="font-heading text-2xl font-extrabold text-white sm:text-3xl">
            {c.finalTitle}
          </h2>
          <p className="mt-3 text-sky-bg/80">{c.finalBody}</p>
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={`tel:${CONTACT_INFO.phone}`}
              className={cn(ctaButton({ variant: "gold", size: "lg" }))}
            >
              <Phone className="h-5 w-5" />
              {CONTACT_INFO.phoneDisplay}
            </a>
            <Link
              href="/services"
              className={cn(ctaButton({ variant: "white", size: "lg" }))}
            >
              {loc === "en" ? "View services" : "Ver servicios"}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
