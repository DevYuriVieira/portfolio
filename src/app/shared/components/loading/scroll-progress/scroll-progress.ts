import { isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  OnInit,
  PLATFORM_ID,
  inject,
  signal,
} from '@angular/core';

@Component({
  selector: 'app-scroll-progress',
  standalone: true,
  templateUrl: './scroll-progress.html',
  styleUrl: './scroll-progress.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ScrollProgress implements OnInit {
  private readonly platformId = inject(PLATFORM_ID);

  readonly progress = signal<number>(0);

  ngOnInit(): void {
    this.updateProgress();
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.updateProgress();
  }

  @HostListener('window:resize')
  onResize(): void {
    this.updateProgress();
  }

  private updateProgress(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const doc = document.documentElement;
    const scrollable = doc.scrollHeight - window.innerHeight;
    if (scrollable <= 0) {
      this.progress.set(0);
      return;
    }
    const ratio = Math.min(1, Math.max(0, window.scrollY / scrollable));
    this.progress.set(ratio);
  }
}
