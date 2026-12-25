import { ChangeDetectionStrategy, Component } from '@angular/core';
import { whatsapp } from '../../dados/site';
import { Botao } from '../../ui/botao/botao';

@Component({
  selector: 'app-convenios',
  imports: [Botao],
  templateUrl: './convenios.html',
  styleUrl: './convenios.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Convenios {
  protected readonly nomes = ['Wellhub', 'TotalPass', 'ClassPass'];
  protected readonly link = whatsapp('Olá! Quero treinar no Circuito da Praia usando meu benefício.');
}
