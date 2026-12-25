import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CONTATO } from '../../dados/site';
import { Botao } from '../../ui/botao/botao';

@Component({
  selector: 'app-lugar',
  imports: [Botao],
  templateUrl: './lugar.html',
  styleUrl: './lugar.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Lugar {
  protected readonly contato = CONTATO;
}
