import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-section-skeleton',
  standalone: true,
  templateUrl: './section-skeleton.html',
  styleUrl: './section-skeleton.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SectionSkeleton {}
