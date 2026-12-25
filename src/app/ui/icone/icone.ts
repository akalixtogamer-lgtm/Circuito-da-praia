import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

/** Ícone do Figma. A cor segue o texto ao redor, como na instância do Design System. */
@Component({
  selector: 'app-icone',
  template: '',
  styleUrl: './icone.css',
  host: { 'aria-hidden': 'true', '[style.--icone]': 'url()' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Icone {
  readonly nome = input.required<string>();
  protected readonly url = computed(() => `url("icons/${this.nome()}.svg")`);
}
