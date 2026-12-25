import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Cabecalho } from './secoes/cabecalho/cabecalho';
import { Hero } from './secoes/hero/hero';
import { Vitrine } from './secoes/vitrine/vitrine';
import { Modalidades } from './secoes/modalidades/modalidades';
import { ComoFunciona } from './secoes/como-funciona/como-funciona';
import { Correcp } from './secoes/correcp/correcp';
import { Planos } from './secoes/planos/planos';
import { Lugar } from './secoes/lugar/lugar';
import { Comunidade } from './secoes/comunidade/comunidade';
import { Convenios } from './secoes/convenios/convenios';
import { Massoterapia } from './secoes/massoterapia/massoterapia';
import { Faq } from './secoes/faq/faq';
import { Rodape } from './secoes/rodape/rodape';

@Component({
  selector: 'app-root',
  imports: [
    Cabecalho, Hero, Vitrine, Modalidades, ComoFunciona, Correcp, Planos,
    Lugar, Comunidade, Convenios, Massoterapia, Faq, Rodape,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {}
