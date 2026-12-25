# Circuito da Praia, site em Angular, versão final, fusão Muso e Claude

Visual do Design System no Figma, conteúdo da proposta do Instagram.
Base: versão do Claude, componentes por seção, tokens, vidro, espelho, ícones e logo.
Conteúdo e fotos: versão do Muso, 8 fotos reais do Instagram, preços com total e valor por mês.

Fonte: o Figma pede Fedora nos títulos. Fedora não existe no Google Fonts
nem no Fontsource, então o site usa Federo como substituta gratuita até o
dono enviar o arquivo da fonte. Se Fedora estiver instalada no computador,
ela vence, veja src/styles.css.

## Rodar

    npm install
    npm start

Abra http://localhost:4200. Para publicar, rode `npm run build` e envie a pasta `dist/circuito-da-praia/browser`.

## Fotos

As 8 fotos reais do Instagram já estão em public/images/, com os mesmos nomes da versão do Muso.
Enquanto uma foto não existir, o site mostra o gradiente do Figma no lugar dela.

## Onde mudar

- Textos, planos, links e dúvidas: `src/app/dados/site.ts`
- Cores, gradientes, fontes e raios: `src/styles/tokens.css`
- Peças do Figma: `src/app/ui/` e `src/styles/componentes.css`
- Seções da página, na ordem: `src/app/app.html`

## Antes de publicar

- Troque `og:image` em `src/index.html` pelo endereço completo da foto, com o domínio do site.
- Confirme com o dono os valores dos planos e as ofertas de Black Friday, que estão fora do site.
