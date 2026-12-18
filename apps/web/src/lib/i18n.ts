export type Locale = "en" | "es";

export interface Copy {
  badge: string;
  title: string;
  subtitle: string;
  statusTitle: string;
  statusBody: string;
  languageLabel: string;
  toggleLabel: string;
  toggleAriaLabel: string;
}

export const COPY: Record<Locale, Copy> = {
  en: {
    badge: "Under Development",
    title: "Doploy",
    subtitle:
      "Lightweight, self-hosted deployment platform for single-host Docker environments.",
    statusTitle: "Foundation Workspace",
    statusBody:
      "This interface is an initial shell. Deployment orchestration, authentication, and live host metrics are not yet enabled.",
    languageLabel: "Language",
    toggleLabel: "Español",
    toggleAriaLabel: "Switch language to Spanish",
  },
  es: {
    badge: "En desarrollo",
    title: "Doploy",
    subtitle:
      "Plataforma ligera y autoalojada para desplegar aplicaciones en un único host Docker.",
    statusTitle: "Base del espacio de trabajo",
    statusBody:
      "Esta interfaz es una base inicial. La orquestación de despliegues, la autenticación y las métricas en vivo aún no están habilitadas.",
    languageLabel: "Idioma",
    toggleLabel: "English",
    toggleAriaLabel: "Cambiar idioma a inglés",
  },
};
