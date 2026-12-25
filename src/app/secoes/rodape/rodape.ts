import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CONTATO, LINK_AULA } from '../../dados/site';
import { Botao } from '../../ui/botao/botao';

@Component({
  selector: 'app-rodape',
  imports: [Botao],
  templateUrl: './rodape.html',
  styleUrl: './rodape.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Rodape {
  protected readonly contato = CONTATO;
  protected readonly linkAula = LINK_AULA;
}
