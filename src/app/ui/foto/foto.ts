import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { Gradiente } from '../../dados/site';

/**
 * Foto com crédito do Instagram. Sem foto, ou se o arquivo não carregar,
 * mostra o gradiente com o Elemento/Pista, como no quadro "Foto do grupo" do Figma.
 */
@Component({
  selector: 'app-foto',
  templateUrl: './foto.html',
  styleUrl: './foto.css',
  host: { '[class]': 'gradiente()' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Foto {
  readonly src = input<string>();
  readonly alt = input('');
  readonly post = input<string>();
  readonly gradiente = input<Gradiente>('orla');
  readonly prioridade = input(false);
  protected readonly falhou = signal(false);
}
