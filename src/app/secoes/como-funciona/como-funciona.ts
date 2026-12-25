import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-como-funciona',
  templateUrl: './como-funciona.html',
  styleUrl: './como-funciona.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ComoFunciona {
  protected readonly passos = [
    { titulo: 'Faça uma aula avulsa', texto: 'Custa R$ 50 e vale por 1 dia. Você conhece a turma, o professor e o treino.' },
    { titulo: 'Escolha o plano', texto: 'Mensal, trimestral ou semestral. A contratação é online, pelo NextFit.' },
    { titulo: 'Treine na areia', texto: 'De segunda a sexta, a partir das 06:30, na tenda laranja da Praia do Flamengo.' },
  ];
}
