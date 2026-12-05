// Single source of truth for the pre-attendance registration form (Google Forms).
// Every "solicitar atendimento" button on the site points here.
export const FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSfzTu36OtM18yqnN6957AlZTlKCDFlI8_RGylAJTXvWHkN29A/viewform";

export const FORM_LABEL = "Solicitar meu atendimento";

// What the form asks, mirrored on the page so a client knows what to expect before clicking.
export const FORM_QUESTIONS = [
  "Nome completo, WhatsApp (com DDD e código do país) e e-mail",
  "O que fez você procurar um atendimento neste momento",
  "Qual questão mais se aproxima do que você está vivendo",
  "O que você gostaria de compreender ou transformar em si mesma",
  "Se já realizou acompanhamento psicológico ou terapêutico",
  "Se tem disponibilidade para encontros online semanais de 50 a 60 minutos",
];
