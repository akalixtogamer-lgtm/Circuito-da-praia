import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CONTATO, MODALIDADES } from '../../dados/site';
import { Botao } from '../../ui/botao/botao';
import { Foto } from '../../ui/foto/foto';

@Component({
  selector: 'app-comunidade',
  imports: [Botao, Foto],
  templateUrl: './comunidade.html',
  styleUrl: './comunidade.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Comunidade {
  protected readonly instagram = CONTATO.instagram;
  protected readonly fotos = ['Natação no mar', 'Funcional na areia', 'Altinha e Futetreino']
    .map((nome) => MODALIDADES.find((m) => m.nome === nome)!);
}
