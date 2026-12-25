import { ChangeDetectionStrategy, Component } from '@angular/core';
import { whatsapp } from '../../dados/site';
import { Botao } from '../../ui/botao/botao';
import { Foto } from '../../ui/foto/foto';
import { Icone } from '../../ui/icone/icone';

@Component({
  selector: 'app-correcp',
  imports: [Botao, Foto, Icone],
  templateUrl: './correcp.html',
  styleUrl: './correcp.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Correcp {
  protected readonly link = whatsapp('Olá! Quero participar do CorreCP na quarta, às 19h.');
}
