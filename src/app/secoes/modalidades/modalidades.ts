import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { escolherModalidade } from '../../dados/escolha';
import { Grupo, MODALIDADES } from '../../dados/site';
import { Foto } from '../../ui/foto/foto';
import { Icone } from '../../ui/icone/icone';
import { Luz } from '../../ui/luz/luz';

@Component({
  selector: 'app-modalidades',
  imports: [Foto, Icone, Luz],
  templateUrl: './modalidades.html',
  styleUrl: './modalidades.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Modalidades {
  protected readonly filtros: { valor: Grupo | null; texto: string }[] = [
    { valor: null, texto: 'Todas' },
    { valor: 'Areia', texto: 'Na areia' },
    { valor: 'Bola', texto: 'Com bola' },
    { valor: 'Mar', texto: 'No mar' },
    { valor: 'Corrida', texto: 'Com corrida' },
  ];
  protected readonly escolher = escolherModalidade;
  protected readonly filtro = signal<Grupo | null>(null);
  protected readonly lista = computed(() =>
    MODALIDADES.filter((m) => !this.filtro() || m.grupo === this.filtro()),
  );
}
