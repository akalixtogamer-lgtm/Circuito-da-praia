import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DUVIDAS } from '../../dados/site';

@Component({
  selector: 'app-faq',
  templateUrl: './faq.html',
  styleUrl: './faq.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Faq {
  protected readonly duvidas = DUVIDAS;
}
