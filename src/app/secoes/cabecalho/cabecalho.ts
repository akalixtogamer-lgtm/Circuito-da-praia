import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { LINK_AULA } from '../../dados/site';
import { Botao } from '../../ui/botao/botao';

@Component({
  selector: 'app-cabecalho',
  imports: [Botao],
  templateUrl: './cabecalho.html',
  styleUrl: './cabecalho.css',
  host: {
    '(window:scroll)': 'rolou.set(janela.scrollY > 40)',
    '(document:keydown.escape)': 'aberto.set(false)',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Cabecalho {
  protected readonly janela = window;
  protected readonly linkAula = LINK_AULA;
  protected readonly rolou = signal(false);
  protected readonly aberto = signal(false);
  protected readonly links = [
    { texto: 'Modalidades', href: '#modalidades' },
    { texto: 'CorreCP', href: '#correcp' },
    { texto: 'Planos', href: '#planos' },
    { texto: 'O lugar', href: '#lugar' },
    { texto: 'Dúvidas', href: '#duvidas' },
  ];
}
