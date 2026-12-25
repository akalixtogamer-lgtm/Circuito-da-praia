import { Directive, ElementRef, inject } from '@angular/core';

/** Guarda a posição do cursor em --mx e --my, para a luz do card seguir o ponteiro. */
@Directive({
  selector: '[appLuz]',
  host: { class: 'vivo', '(pointermove)': 'mover($event)' },
})
export class Luz {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  protected mover(e: PointerEvent): void {
    const r = this.el.getBoundingClientRect();
    this.el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    this.el.style.setProperty('--my', `${e.clientY - r.top}px`);
  }
}
