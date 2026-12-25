import { ChangeDetectionStrategy, Component } from '@angular/core';
import { LINK_AULA } from '../../dados/site';
import { Botao } from '../../ui/botao/botao';
import { Foto } from '../../ui/foto/foto';

@Component({
  selector: 'app-hero',
  imports: [Botao, Foto],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hero {
  protected readonly linkAula = LINK_AULA;
}
