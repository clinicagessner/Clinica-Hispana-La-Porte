import type { Locale } from "@/types";

export interface PromotionsLandingContent {
  metaTitle: string;
  metaDescription: string;
  backToHome: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  limitedTime: string;
  priceLabel: string;
  includesLabel: string;
  viewDetails: string;
  ctaCall: string;
  ctaDirections: string;
  ctaForm: string;
  close: string;
  faqTitle: string;
  faqs: { question: string; answer: string }[];
  finalTitle: string;
  finalBody: string;
}

// Contenido de UI de la página /promociones. Las promociones (título, precio,
// descripción) viven en PROMOTIONS (constants.ts) porque son datos de negocio
// que también usa el carrusel de la home.
const CONTENT: Record<Locale, PromotionsLandingContent> = {
  es: {
    metaTitle:
      "Promociones del Mes | Clínica Hispana La Porte, TX",
    metaDescription:
      "Promociones del mes en Clínica Hispana Nueva Salud La Porte: chequeos y exámenes en promoción, en español, sin cita y sin seguro en La Porte, TX.",
    backToHome: "Volver al inicio",
    eyebrow: "Promociones del mes",
    title: "Promociones de nuestra clínica hispana",
    subtitle:
      "En La Porte, TX, estas ofertas reúnen exámenes y servicios de salud a menor precio. Atendemos 100% en español, sin cita previa y sin seguro. Confirma la disponibilidad por teléfono.",
    limitedTime: "Oferta por tiempo limitado",
    priceLabel: "Por solo",
    includesLabel: "Incluye",
    viewDetails: "Ver detalles",
    ctaCall: "Llamar ahora",
    ctaDirections: "Cómo llegar",
    ctaForm: "Llenar formulario",
    close: "Cerrar",
    faqTitle: "Preguntas frecuentes",
    faqs: [
      {
        question: "¿Hasta cuándo son válidas las promociones?",
        answer:
          "Por tiempo limitado. Como van cambiando, lo mejor es una llamada antes de tu visita para saber qué promoción está vigente y si queda disponibilidad.",
      },
      {
        question: "¿Necesito cita o seguro para aprovecharlas?",
        answer:
          "No hace falta. La atención es sin cita, de lunes a sábado de 9 AM a 9 PM y domingo de 9 AM a 7 PM, y no pedimos seguro.",
      },
      {
        question: "¿Cómo reservo una promoción?",
        answer:
          "Escríbenos por el formulario, llámanos o pasa por la clínica de Spencer Hwy sin cita. Toda la atención es 100% en español.",
      },
    ],
    finalTitle: "Aprovecha la promoción. Tu salud no espera.",
    finalBody:
      "Déjanos tu nombre y teléfono, o llámanos, y te recibimos hoy mismo con atención en español.",
  },
  en: {
    metaTitle:
      "Monthly Promotions | Hispanic Clinic La Porte, TX",
    metaDescription:
      "This month's promotions at Clínica Hispana Nueva Salud La Porte: checkups and exams on promotion, in Spanish, walk-ins and no insurance needed.",
    backToHome: "Back to home",
    eyebrow: "This month's offers",
    title: "Promotions at our Hispanic clinic",
    subtitle:
      "In La Porte, TX, these offers bring together exams and health services at a lower price. Care is 100% in Spanish, walk-ins welcome and no insurance needed. Confirm availability by phone.",
    limitedTime: "Limited-time offer",
    priceLabel: "For only",
    includesLabel: "Includes",
    viewDetails: "View details",
    ctaCall: "Call now",
    ctaDirections: "Get directions",
    ctaForm: "Fill out the form",
    close: "Close",
    faqTitle: "Frequently asked questions",
    faqs: [
      {
        question: "How long are the promotions valid?",
        answer:
          "For a limited time. Since they change, a call before your visit is the best way to know which promotion is running and whether spots remain.",
      },
      {
        question: "Do I need an appointment or insurance to use them?",
        answer:
          "Not needed. We see walk-ins Monday to Saturday 9 AM to 9 PM and Sunday 9 AM to 7 PM, and we do not ask for insurance.",
      },
      {
        question: "How do I book a promotion?",
        answer:
          "Write to us through the form, call us or stop by the Spencer Hwy clinic without an appointment. All care is 100% in Spanish.",
      },
    ],
    finalTitle: "Take advantage of the offer. Your health can't wait.",
    finalBody:
      "Leave us your name and phone number, or call, and we will see you today with care in Spanish.",
  },
};

export function getPromotionsLandingContent(
  locale: Locale,
): PromotionsLandingContent {
  return CONTENT[locale === "en" ? "en" : "es"];
}
