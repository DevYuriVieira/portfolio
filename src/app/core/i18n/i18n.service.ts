import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { DEFAULT_LANG, SUPPORTED_LANGS, SupportedLang } from './i18n.model';

const STORAGE_KEY = 'portfolio-lang';

const SKIP_LINK_I18N: Record<SupportedLang, string> = {
  'pt-BR': 'Pular para o conteúdo principal',
  en: 'Skip to main content',
  es: 'Saltar al contenido principal',
};

@Injectable({
  providedIn: 'root',
})
export class I18nService {
  private readonly platformId = inject(PLATFORM_ID);

  readonly currentLang = signal<SupportedLang>(this.resolveInitialLang());

  setLang(lang: SupportedLang): void {
    if (!SUPPORTED_LANGS.includes(lang)) {
      return;
    }

    this.currentLang.set(lang);

    if (isPlatformBrowser(this.platformId)) {
      this.safeSetStorage(lang);
      this.syncDocumentLang(lang);
    }
  }

  toggleLang(): void {
    const cycle: Record<SupportedLang, SupportedLang> = {
      'pt-BR': 'en',
      en: 'es',
      es: 'pt-BR',
    };
    this.setLang(cycle[this.currentLang()]);
  }

  private resolveInitialLang(): SupportedLang {
    if (!isPlatformBrowser(this.platformId)) {
      return DEFAULT_LANG;
    }

    const fromQuery = this.resolveLangFromUrl();
    if (fromQuery) {
      this.safeSetStorage(fromQuery);
      this.syncDocumentLang(fromQuery);
      return fromQuery;
    }

    const stored = this.safeGetStorage();
    if (stored && SUPPORTED_LANGS.includes(stored)) {
      this.syncDocumentLang(stored);
      return stored;
    }

    const fromBrowser = this.resolveLangFromBrowser();
    if (fromBrowser) {
      this.syncDocumentLang(fromBrowser);
      return fromBrowser;
    }

    this.syncDocumentLang(DEFAULT_LANG);
    return DEFAULT_LANG;
  }

  private safeGetStorage(): SupportedLang | null {
    try {
      if (typeof localStorage === 'undefined') return null;
      return localStorage.getItem(STORAGE_KEY) as SupportedLang | null;
    } catch {
      return null;
    }
  }

  private safeSetStorage(lang: SupportedLang): void {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, lang);
      }
    } catch {}
  }

  private syncDocumentLang(lang: SupportedLang): void {
    try {
      if (typeof document === 'undefined') return;
      document.documentElement.lang = lang;
      const skipLink = document.querySelector<HTMLAnchorElement>('a.skip-link');
      if (skipLink) {
        skipLink.textContent = SKIP_LINK_I18N[lang] ?? SKIP_LINK_I18N['pt-BR'];
      }
    } catch {}
  }

  private resolveLangFromUrl(): SupportedLang | null {
    try {
      const params = new URLSearchParams(window.location.search);
      const raw = params.get('lang')?.toLowerCase();
      if (!raw) return null;
      if (raw === 'pt' || raw === 'pt-br') return 'pt-BR';
      if (raw === 'en' || raw.startsWith('en-')) return 'en';
      if (raw === 'es' || raw.startsWith('es-')) return 'es';
    } catch {}
    return null;
  }

  private resolveLangFromBrowser(): SupportedLang | null {
    try {
      const langs =
        Array.isArray(navigator.languages) && navigator.languages.length > 0
          ? navigator.languages
          : navigator.language
            ? [navigator.language]
            : [];

      for (const lang of langs) {
        const normalized = lang.toLowerCase();
        if (normalized.startsWith('pt')) return 'pt-BR';
        if (normalized.startsWith('es')) return 'es';
        if (normalized.startsWith('en')) return 'en';
      }
    } catch {}
    return null;
  }
}
