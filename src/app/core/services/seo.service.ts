import { DOCUMENT } from '@angular/common';
import { Injectable, effect, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { I18nService } from '../i18n/i18n.service';

export interface SeoConfig {
  readonly title?: string;
  readonly description?: string;
  readonly keywords?: string;
  readonly url?: string;
  readonly image?: string;
}

interface SeoDefaults {
  title: string;
  description: string;
  keywords: string;
  ogLocale: string;
  htmlLang: string;
}

const SEO_I18N: Record<string, SeoDefaults> = {
  'pt-BR': {
    title: 'Yuri Vieira | Engenheiro de Software | Full Stack Developer',
    description:
      'Portfolio de Yuri Vieira | Engenheiro de Software & Desenvolvedor Full Stack especializado em Java, Spring Boot, C#, .NET, TypeScript, React e Angular. Casos de estudo em arquitetura limpa, sistemas distribuídos e alta performance.',
    keywords:
      'Yuri Vieira, Yuri Vieira Engenheiro de Software, Software Engineer, Desenvolvedor Full Stack, Java Developer, .NET Developer, C#, ASP.NET Core, React Developer, Angular, Spring Boot, PostgreSQL, TypeScript, Portfolio',
    ogLocale: 'pt_BR',
    htmlLang: 'pt-BR',
  },
  en: {
    title: 'Yuri Vieira | Software Engineer | Full Stack Developer',
    description:
      "Yuri Vieira's Portfolio | Software Engineer & Full Stack Developer specialized in Java, Spring Boot, C#, .NET, TypeScript, React, and Angular. Open to remote software engineering roles in Canada, Europe, USA, and Brazil.",
    keywords:
      'Yuri Vieira, Software Engineer, Full Stack Developer, Java Developer, Spring Boot, .NET Developer, C#, ASP.NET Core, React Developer, Angular, TypeScript, PostgreSQL, Remote Software Engineer, Remote Developer Canada, Remote Developer Europe, B2B Contractor, Portfolio',
    ogLocale: 'en_US',
    htmlLang: 'en',
  },
  es: {
    title: 'Yuri Vieira | Ingeniero de Software | Desarrollador Full Stack',
    description:
      'Portafolio de Yuri Vieira | Ingeniero de Software & Desarrollador Full Stack especializado en Java, Spring Boot, C#, .NET, TypeScript, React y Angular. Disponible para roles remotos de ingeniería de software en Canadá, Europa, EE.UU. y Brasil.',
    keywords:
      'Yuri Vieira, Ingeniero de Software, Desarrollador Full Stack, Java Developer, .NET Developer, C#, React Developer, Angular, Spring Boot, PostgreSQL, TypeScript, Ingeniero Remoto, Desarrollador Remoto Canadá, Desarrollador Remoto Europa, Contratista B2B, Portafolio',
    ogLocale: 'es_ES',
    htmlLang: 'es',
  },
};

@Injectable({
  providedIn: 'root',
})
export class SeoService {
  private readonly titleService = inject(Title);
  private readonly metaService = inject(Meta);
  private readonly i18n = inject(I18nService);
  private readonly document = inject(DOCUMENT);

  private readonly defaultUrl = 'https://devyurivieira.vercel.app/';
  private readonly defaultImage = 'https://devyurivieira.vercel.app/og-image.png';
  private activeCustomConfig: SeoConfig = {};

  constructor() {
    effect(() => this.updateSeoForLanguage(this.i18n.currentLang(), this.activeCustomConfig));
  }

  public updateSeo(config: SeoConfig = {}): void {
    this.activeCustomConfig = config;
    this.updateSeoForLanguage(this.i18n.currentLang(), config);
  }

  private updateSeoForLanguage(lang: string, config: SeoConfig = {}): void {
    const defaults = SEO_I18N[lang] || SEO_I18N['pt-BR'];

    const title = config.title || defaults.title;
    const description = config.description || defaults.description;
    const keywords = config.keywords || defaults.keywords;
    const url = config.url || this.defaultUrl;
    const image = config.image || this.defaultImage;

    this.document.documentElement.lang = defaults.htmlLang;

    this.titleService.setTitle(title);
    this.updateCanonicalLink(url);

    this.metaService.updateTag({ name: 'description', content: description });
    this.metaService.updateTag({ name: 'keywords', content: keywords });
    this.metaService.updateTag({ name: 'author', content: 'Yuri Vieira' });

    this.metaService.updateTag({ property: 'og:title', content: title });
    this.metaService.updateTag({ property: 'og:description', content: description });
    this.metaService.updateTag({ property: 'og:url', content: url });
    this.metaService.updateTag({ property: 'og:image', content: image });
    this.metaService.updateTag({ property: 'og:image:type', content: 'image/png' });
    this.metaService.updateTag({ property: 'og:locale', content: defaults.ogLocale });

    this.metaService.updateTag({ name: 'twitter:title', content: title });
    this.metaService.updateTag({ name: 'twitter:description', content: description });
    this.metaService.updateTag({ name: 'twitter:image', content: image });
  }

  private updateCanonicalLink(url: string): void {
    if (!this.document?.head) return;
    let link = this.document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }
}
