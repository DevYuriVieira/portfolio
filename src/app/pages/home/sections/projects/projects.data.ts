import { SupportedLang } from '@core';
import { Project } from './project.model';
import { PROJECTS_EN } from './projects.data.en';
import { PROJECTS_ES } from './projects.data.es';
import { PROJECTS_PT_BR } from './projects.data.pt';

const PROJECTS_I18N: Record<SupportedLang, readonly Project[]> = {
  'pt-BR': PROJECTS_PT_BR,
  en: PROJECTS_EN,
  es: PROJECTS_ES,
};

export const PROJECTS_DATA: readonly Project[] = PROJECTS_I18N['pt-BR'];

export function getProjectsData(lang: SupportedLang): readonly Project[] {
  return PROJECTS_I18N[lang];
}
