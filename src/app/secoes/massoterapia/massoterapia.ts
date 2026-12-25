import { ChangeDetectionStrategy, Component } from '@angular/core';
import { whatsapp } from '../../dados/site';
import { Botao } from '../../ui/botao/botao';

@Component({
  selector: 'app-massoterapia',
  imports: [Botao],
  templateUrl: './massoterapia.html',
  styleUrl: './massoterapia.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Massoterapia {
  protected readonly link = whatsapp('Olá! Sou aluno e quero saber sobre a massoterapia.');
}
