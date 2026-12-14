import { isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, HostListener, OnInit, PLATFORM_ID, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SeoService } from '@core';
import { InteractiveParticles, SectionSkeleton } from '@shared';
import { AboutSection } from './sections/about';
import { ContactSection } from './sections/contact';
import { ExperienceSection } from './sections/experience';
import { HeroSection } from './sections/hero';
import { TechMarquee } from './sections/tech-marquee';
import { ProjectsSection } from './sections/projects';
import { AiExperienceSection } from './sections/ai-experience';
import { SkillsSection } from './sections/skills';

@Component({
  selector: 'app-home',
  imports: [
    InteractiveParticles,
    SectionSkeleton,
    HeroSection,
    TechMarquee,
    AboutSection,
    ExperienceSection,
    SkillsSection,
    AiExperienceSection,
    ProjectsSection,
    ContactSection,
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePage implements OnInit {
  private readonly seoService = inject(SeoService);
  private readonly route = inject(ActivatedRoute, { optional: true });
  private readonly platformId = inject(PLATFORM_ID);
  readonly sectionsReady = signal<boolean>(false);

  ngOnInit(): void {
    const hasProjectDeepLink =
      Boolean(this.route?.snapshot.paramMap.get('projectId')) ||
      Boolean(this.route?.snapshot.queryParamMap.get('project')) ||
      (isPlatformBrowser(this.platformId) &&
        typeof window !== 'undefined' &&
        (window.location.pathname.startsWith('/projects/') ||
          new URLSearchParams(window.location.search).has('project')));

    if (hasProjectDeepLink) {
      this.sectionsReady.set(true);
    } else {
      this.seoService.updateSeo();
    }
  }

  @HostListener('window:portfolio:hydrate-sections')
  onHydrateSections(): void {
    this.sectionsReady.set(true);
  }
}
