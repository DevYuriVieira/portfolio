import { ChangeDetectionStrategy, Component, HostListener, OnInit, inject, signal } from '@angular/core';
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
  readonly sectionsReady = signal<boolean>(false);

  ngOnInit(): void {
    this.seoService.updateSeo();
  }

  @HostListener('window:portfolio:hydrate-sections')
  onHydrateSections(): void {
    this.sectionsReady.set(true);
  }
}
