import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PwaUpdateService } from '@core';
import { BootLoader } from './shared/components/loading/boot-loader/boot-loader';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, BootLoader],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  private readonly pwaUpdateService = inject(PwaUpdateService);
}
