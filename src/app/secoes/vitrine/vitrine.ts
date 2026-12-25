import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { escolherModalidade, limparEscolha } from '../../dados/escolha';
import { MODALIDADES } from '../../dados/site';
import { Icone } from '../../ui/icone/icone';

interface Produto {
  nome: string;
  icone: string;
  destino: string;
  modalidade: boolean;
}

const MODALIDADES_NA_VITRINE: Produto[] = MODALIDADES.map((m) => ({
  nome: m.nome, icone: m.icone, destino: '#planos', modalidade: true,
}));

const SERVICOS: Produto[] = [
  { nome: 'Massoterapia', icone: 'hidratacao', destino: '#massoterapia', modalidade: false },
  { nome: 'Consultoria online', icone: 'play', destino: '#planos', modalidade: false },
  { nome: 'Aula avulsa', icone: 'calendario', destino: '#planos', modalidade: false },
];

/** Vitrine em movimento: duas fileiras em sentidos opostos, com todos os produtos. */
@Component({
  selector: 'app-vitrine',
  imports: [Icone],
  templateUrl: './vitrine.html',
  styleUrl: './vitrine.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Vitrine {
  protected readonly fileiras: Produto[][] = [
    [...MODALIDADES_NA_VITRINE.slice(0, 5), SERVICOS[0]],
    [...MODALIDADES_NA_VITRINE.slice(5), SERVICOS[1], SERVICOS[2]],
  ];
  /** A lista se repete para o movimento não ter emenda. Só a primeira cópia é lida e recebe foco. */
  protected readonly copias = [0, 1, 2, 3];
  protected readonly parado = signal(false);

  protected abrir(p: Produto): void {
    if (p.modalidade) escolherModalidade(p.nome);
    else limparEscolha();
  }
}
