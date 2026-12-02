import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { I18nService, SupportedLang } from '@core';

const DEFAULT_LABELS: Record<SupportedLang, string> = {
  'pt-BR': 'Carregando...',
  en: 'Loading...',
  es: 'Cargando...',
};

@Component({
  selector: 'app-modal-loader',
  standalone: true,
  templateUrl: './modal-loader.html',
  styleUrl: './modal-loader.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ModalLoader {
  private readonly i18n = inject(I18nService);

  readonly label = input<string | null>(null);

  readonly resolvedLabel = computed<string>(
    () => this.label() ?? DEFAULT_LABELS[this.i18n.currentLang()] ?? DEFAULT_LABELS['pt-BR'],
  );
}
