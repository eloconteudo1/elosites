# Padrão visual do site (Thaís Serafim, base para os demais)

Arquivo que manda: `apps/<cliente>/src/styles/padrao.css` (carregado por último em todas as páginas) e `packages/theme/src/styles/movimento.css` (animações).

## Fontes
- Títulos: Playfair Display 400, tamanho único de H2 (1.9rem no celular, 46px no desktop), destaque em itálico na cor verde;
- Seções de cards (padrão da Home): título centralizado, peso 600;
- Texto: DM Sans 400/500; botões 500.

## Cores (paleta.css)
- Azul #2f4157, verde #45594a, bege #d8c7bb, creme #f5f1ee, marrom #6c6056, branco;
- Fundos alternados: creme, branco, bege, e faixas azul e verde com textura (bg-azul/bg-verde) e curvas decorativas (curvas-bege/azul) nas seções claras;
- Título em seção escura: creme, com destaque em bege.

## Formas
- Cards: cantos assimétricos (34px/8px, 42px/8px no desktop), sombra suave; destaque em azul;
- Fotos: raio 24px; arco com formas verde e bege apenas onde aprovado (Quem sou e "O que é a avaliação");
- Heros: foto com esfumado (degradê) para a cor do fundo;
- Botões: raio 6px, mesma altura em todo o site (84px desktop, 56px celular); variantes cheia, contorno claro (fundo escuro) e contorno escuro (fundo claro).

## Ícones
- Ícones desenhados à mão da identidade (assets/icones/*.svg), 70px/84px, em cards;
- Sem ícones de traço genérico.

## Ritmo
- Seções: 80px de respiro vertical no desktop, 3rem no celular; container 1180px.

## Movimento
- Entrada ao rolar (fade + sobe 22px, escalonada nos grids), hover com elevação em botões, cards e locais, entrada do topo e do botão de WhatsApp;
- Tudo desligado com "reduzir movimento" do sistema; sem JS o conteúdo aparece normalmente.

## Celular
- Mínimo 44px de área de toque; menu fecha ao tocar num link, fora ou com Esc; sem rolagem lateral (decorações cortadas).
