import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { limparEscolha, modalidadeEscolhida, ritmoDaLuz } from '../../dados/escolha';
import { CONTATO, LINK_AULA, PLANOS, whatsapp } from '../../dados/site';
import { Botao } from '../../ui/botao/botao';
import { Luz } from '../../ui/luz/luz';

@Component({
  selector: 'app-planos',
  imports: [Botao, Luz],
  templateUrl: './planos.html',
  styleUrl: './planos.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Planos {
  protected readonly planos = PLANOS;
  protected readonly nextfit = CONTATO.nextfit;
  protected readonly escolha = modalidadeEscolhida;
  protected readonly ritmo = ritmoDaLuz;
  protected readonly limpar = limparEscolha;
  protected readonly linkAula = computed(() => {
    const m = this.escolha();
    return m ? whatsapp(`Olá! Quero agendar uma aula experimental de ${m} no Circuito da Praia.`) : LINK_AULA;
  });
}
