import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Icone } from '../icone/icone';

export type VarianteBotao = 'primario' | 'secundario' | 'vidro' | 'espelho';

/** Button do Figma: pill com 4 variantes. Uso: <a appBotao="espelho" href="#">Texto</a> */
@Component({
  selector: 'a[appBotao], button[appBotao]',
  imports: [Icone],
  templateUrl: './botao.html',
  styleUrl: './botao.css',
  host: { '[class]': 'classe()' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Botao {
  readonly appBotao = input<VarianteBotao | ''>('');
  readonly icone = input('play');
  protected readonly classe = computed(() => this.appBotao() || 'primario');
}
