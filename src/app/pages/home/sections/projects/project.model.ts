export interface ProjectLinks {
  readonly github?: string;
  readonly githubLabel?: string;
  readonly backendGithub?: string;
  readonly demo?: string;
  readonly demoLabel?: string;
}

export interface Project {
  readonly id: string;
  readonly title: string;
  readonly category: string;
  readonly featured?: boolean;
  readonly contextTag?: string;
  readonly year?: string;
  readonly collaboration?: string;
  readonly client?: string;
  readonly confidential?: boolean;
  readonly description: string;
  readonly context?: string;
  readonly problem?: string;
  readonly solution?: string;
  readonly architectureDecisions?: readonly string[];
  readonly development?: string;
  readonly highlights?: readonly string[];
  readonly impactMetrics?: readonly string[];
  readonly previewImage?: string;
  readonly previewCaption?: string;
  readonly results?: string;
  readonly summaryProblem?: string;
  readonly summarySolution?: string;
  readonly summaryArch?: string;
  readonly summaryResults?: string;
  readonly technologies: readonly string[];
  readonly links: ProjectLinks;
}
