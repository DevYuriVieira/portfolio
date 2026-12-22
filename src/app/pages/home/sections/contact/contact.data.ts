import { SupportedLang } from '@core';
import { ContactSectionData } from './contact.model';

interface ContactI18n extends ContactSectionData {
  labels: {
    emailLabel: string;
    locationLabel: string;
    availabilityLabel: string;
    socialLabel: string;
    sendEmail: string;
    sendEmailAria: string;
    copyEmail: string;
    copied: string;
    whatsappCta: string;
    whatsappAria: string;
    secondaryWhatsappText: string;
    whatsappHighlightLabel: string;
    whatsappHighlightText: string;
  };
}

const CONTACT_I18N: Record<SupportedLang, ContactI18n> = {
  'pt-BR': {
    eyebrow: '06 // CONTATO',
    title: 'Vamos construir algo sólido juntos.',
    subtitle:
      'Disponível em horário comercial para posições Full-Stack, Back-End ou Front-End (Java, .NET e TypeScript) nos modelos 100% Remoto (Brasil e exterior), Híbrido ou Presencial, além de projetos sob demanda.',
    primaryChannel: 'whatsapp',
    info: {
      email: 'yurivieirateixeira98@gmail.com',
      whatsappUrl:
        'https://wa.me/5522998962216?text=Ol%C3%A1%20Yuri%21%20Vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar%20sobre%20uma%20oportunidade.',
      location: 'Nova Friburgo, RJ, Brasil',
      availability:
        '100% Remoto (Brasil & Exterior) · Híbrido · Presencial (aberto a mudança)',
      linkedinUrl: 'https://linkedin.com/in/yuri-vieira-teixeira/',
      githubUrl: 'https://github.com/DevYuriVieira',
    },
    hiring: {
      label: '03B // CONTRATAÇÃO & FUSO HORÁRIO',
      liveClockPrefix: 'Agora no Brasil',
      overlapSummary: 'Horário comercial BRT alinhado no Brasil e 7–8h de overlap com EUA/Canadá (EST).',
      contractModes: ['100% Remoto', 'Híbrido', 'Presencial', 'CLT', 'PJ (CNPJ Ativo)', 'Contractor B2B'],
    },
    labels: {
      emailLabel: '01 // E-MAIL DE CONTATO DIRETO',
      locationLabel: '02 // LOCALIZAÇÃO',
      availabilityLabel: '03 // DISPONIBILIDADE PROFISSIONAL',
      socialLabel: '04 // REDES & LINKS',
      sendEmail: 'Enviar E-mail ↗',
      sendEmailAria: 'Enviar e-mail direto para Yuri Vieira',
      copyEmail: 'Copiar E-mail',
      copied: '✓ Copiado!',
      whatsappCta: 'Chamar no WhatsApp ↗',
      whatsappAria: 'Falar diretamente com Yuri Vieira pelo WhatsApp',
      secondaryWhatsappText: 'Ou chamar no WhatsApp ↗',
      whatsappHighlightLabel: 'CANAL PREFERENCIAL • TEMPO REAL',
      whatsappHighlightText:
        'Canal direto para conversas rápidas sobre oportunidades, propostas de trabalho ou novos projetos.',
    },
  },
  en: {
    eyebrow: '06 // GET IN TOUCH',
    title: 'Let’s build reliable software together.',
    subtitle:
      'Available during business hours for Full-Stack, Back-End, or Front-End roles (Java, .NET, TypeScript): 100% Remote across the US, Canada, Europe, and Brazil, as well as Hybrid or On-site relocation.',
    primaryChannel: 'linkedin',
    info: {
      email: 'yurivieirateixeira98@gmail.com',
      whatsappUrl:
        'https://wa.me/5522998962216?text=Hi%20Yuri%21%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect%20regarding%20an%20opportunity.',
      location: 'Nova Friburgo, RJ, Brazil',
      availability:
        '100% Remote (US · CA · EU · BR) · Hybrid · On-site (Relocation-ready)',
      linkedinUrl: 'https://linkedin.com/in/yuri-vieira-teixeira/',
      githubUrl: 'https://github.com/DevYuriVieira',
    },
    hiring: {
      label: '03B // TIMEZONE OVERLAP & HIRING READY',
      liveClockPrefix: 'Local time',
      overlapSummary: '7–8h daily overlap with US/Canada (EST) and 4–5h afternoon overlap with Europe (GMT/CET).',
      contractModes: ['100% Remote', 'Hybrid', 'On-site', 'B2B Contractor', 'Deel / Remote / EOR'],
    },
    labels: {
      emailLabel: '01 // DIRECT CONTACT EMAIL',
      locationLabel: '02 // LOCATION',
      availabilityLabel: '03 // PROFESSIONAL AVAILABILITY',
      socialLabel: '04 // SOCIAL & LINKS',
      sendEmail: 'Send Email ↗',
      sendEmailAria: 'Send direct email to Yuri Vieira',
      copyEmail: 'Copy Email',
      copied: '✓ Copied!',
      whatsappCta: 'Message on LinkedIn ↗',
      whatsappAria: 'Message Yuri Vieira directly on LinkedIn',
      secondaryWhatsappText: 'Prefer WhatsApp? Message here ↗',
      whatsappHighlightLabel: 'FAST-TRACK FOR RECRUITERS • DIRECT INBOX',
      whatsappHighlightText:
        'Fastest channel for US, Canadian, and European recruiting teams, interview scheduling, and B2B/EOR contract discussions.',
    },
  },
  es: {
    eyebrow: '06 // CONTACTO',
    title: 'Construyamos software sólido juntos.',
    subtitle:
      'Disponible en horario comercial para roles Full-Stack, Back-End o Front-End (Java, .NET y TypeScript) en modalidad 100% Remota (Europa, EE.UU., Canadá y LATAM), Híbrida o Presencial.',
    primaryChannel: 'linkedin',
    info: {
      email: 'yurivieirateixeira98@gmail.com',
      whatsappUrl:
        'https://wa.me/5522998962216?text=Hola%20Yuri%21%20Vi%20tu%20portafolio%20y%20me%20gustar%C3%ADa%20conversar%20sobre%20una%20oportunidad.',
      location: 'Nova Friburgo, RJ, Brasil',
      availability:
        '100% Remoto (UE · EE.UU. · LATAM) · Híbrido · Presencial (Reubicación)',
      linkedinUrl: 'https://linkedin.com/in/yuri-vieira-teixeira/',
      githubUrl: 'https://github.com/DevYuriVieira',
    },
    hiring: {
      label: '03B // ZONA HORARIA & CONTRATACIÓN',
      liveClockPrefix: 'Hora local',
      overlapSummary: '7–8h de solapamiento diario con Américas (EST) y 4–5h con España/Europa (CET).',
      contractModes: ['100% Remoto', 'Híbrido', 'Presencial', 'Contractor B2B', 'Deel / Remote.com'],
    },
    labels: {
      emailLabel: '01 // CORREO DE CONTACTO DIRECTO',
      locationLabel: '02 // UBICACIÓN',
      availabilityLabel: '03 // DISPONIBILIDAD PROFESIONAL',
      socialLabel: '04 // REDES & ENLACES',
      sendEmail: 'Enviar Correo ↗',
      sendEmailAria: 'Enviar correo directo a Yuri Vieira',
      copyEmail: 'Copiar Correo',
      copied: '✓ ¡Copiado!',
      whatsappCta: 'Escribir por LinkedIn ↗',
      whatsappAria: 'Contactar directamente a Yuri Vieira por LinkedIn',
      secondaryWhatsappText: 'O hablar por WhatsApp ↗',
      whatsappHighlightLabel: 'CANAL DIRECTO RECLUTADORES • RESPUESTA RÁPIDA',
      whatsappHighlightText:
        'Canal ágil para coordinación de entrevistas técnicas, equipos de Europa/EE.UU. y propuestas de contratación remota.',
    },
  },
};

export const CONTACT_SECTION_DATA: ContactSectionData = CONTACT_I18N['pt-BR'];

export function getContactData(lang: SupportedLang): ContactI18n {
  return CONTACT_I18N[lang];
}
