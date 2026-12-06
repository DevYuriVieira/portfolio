import { SupportedLang } from '@core';
import { Project } from './project.model';
import { PROJECTS_PT_BR } from './projects.data.pt';

const PROJECTS_CACHE: Partial<Record<SupportedLang, readonly Project[]>> = {
  'pt-BR': PROJECTS_PT_BR,
};

export const PROJECTS_DATA: readonly Project[] = PROJECTS_PT_BR;

export function getProjectsData(lang: SupportedLang): readonly Project[] {
  return PROJECTS_CACHE[lang] ?? PROJECTS_PT_BR;
}

export function getCachedProjectsData(lang: SupportedLang): readonly Project[] | undefined {
  return PROJECTS_CACHE[lang];
}

export async function loadProjectsData(lang: SupportedLang): Promise<readonly Project[]> {
  const cached = PROJECTS_CACHE[lang];
  if (cached) {
    return cached;
  }

  if (lang === 'en') {
    const mod = await import('./projects.data.en');
    PROJECTS_CACHE.en = mod.PROJECTS_EN;
    return mod.PROJECTS_EN;
  }

  if (lang === 'es') {
    const mod = await import('./projects.data.es');
    PROJECTS_CACHE.es = mod.PROJECTS_ES;
    return mod.PROJECTS_ES;
  }

  return PROJECTS_PT_BR;
}
