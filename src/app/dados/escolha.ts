import { computed, signal } from '@angular/core';

/** Modalidade clicada nos cards. A seção de planos lê daqui. */
const clique = signal<{ nome: string; vez: number } | null>(null);

export const modalidadeEscolhida = computed(() => clique()?.nome ?? null);

/** Alterna entre 'a' e 'b' a cada clique, para a animação dos planos recomeçar. */
export const ritmoDaLuz = computed(() => {
  const c = clique();
  return c ? (c.vez % 2 ? 'acender-a' : 'acender-b') : '';
});

export const escolherModalidade = (nome: string): void =>
  clique.update((c) => ({ nome, vez: (c?.vez ?? 0) + 1 }));

export const limparEscolha = (): void => clique.set(null);
