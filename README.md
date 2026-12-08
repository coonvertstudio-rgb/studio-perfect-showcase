# Studio Deluxe — Produto demonstrativo da Convert Studio

O Studio Deluxe é uma demonstração própria da Convert Studio: um exemplo navegável de site para negócios de beleza e estética, com vitrine de serviços, apresentação visual, resultados antes/depois, avaliações demonstrativas, FAQ e fluxo de pré-agendamento via WhatsApp.

**Demonstração:** https://studio-deluxy.convertstudio.com.br/

## Não é um salão cliente

Studio Deluxe é uma marca/ambiente demonstrativo criado para apresentar o produto. Textos, fotos e elementos visuais ilustrativos servem para comunicar a experiência e as possibilidades da solução. Não apresentar avaliações, endereço, agenda ou trabalhos ilustrativos como fatos de um estabelecimento real.

## Estrutura atual

- Header responsivo com navegação e CTA de horário.
- Hero com apresentação e CTA.
- Letreiro animado com os serviços.
- Grade de serviços com filtros por categoria.
- Comparador interativo de antes e depois.
- Bloco de avaliações demonstrativas.
- CTA demonstrativo para avaliar no Google.
- FAQ expansível.
- Rodapé com contato.
- Modal de pré-agendamento: escolha do serviço, preferências e resumo.
- Mensagem final deixa claro que o salão confirma a disponibilidade; não há reserva automática.

## Seções e recursos atuais

- Hero, navegação mobile-first e letreiro de serviços.
- Vitrine de serviços e pré-agendamento via WhatsApp.
- Comparador antes/depois.
- Bloco de autoridade/história configurável, inspirado em referências de projetos anteriores.
- Avaliações demonstrativas com reputação configurável.
- CTAs independentes para Google Reviews e Instagram.
- FAQ, localização/mapa configurável e rodapé.

## Melhorias de produto planejadas

- Adicionar localização configurável (endereço, mapa e link de rota), sem inventar dados.
- Adicionar CTAs de Instagram e avaliação com URLs configuráveis; manter modo demonstrativo quando não houver URL real.
- Expandir o catálogo visual de trabalhos para 6–8 cards na prévia e 8 na oferta completa. Cards podem repetir a mesma categoria/serviço se mostrarem trabalhos distintos.
- Separar dados do negócio de conteúdo estrutural, facilitando adaptação para cada cliente.
- Atualizar textos/metadados da demonstração para identificá-la claramente como produto próprio da Convert Studio.

## Regras de adaptação por cliente

Preservar a arquitetura visual e o fluxo já implementado. Adaptar nome, identidade, serviços, imagens reais autorizadas, avaliações verificadas, endereço/localização, links sociais e WhatsApp. Não transportar dados demonstrativos como se pertencessem ao cliente. Pré-agendamento é solicitação, não reserva confirmada.

## Desenvolvimento

Projeto React 19 + TypeScript, TanStack Start, Tailwind CSS e componentes shadcn/ui. O código-fonte é sincronizado com Lovable e GitHub.

## Diretrizes de adaptação
- O comparador de antes/depois usa por padrão o par visual de cabelo já incluído no Studio Deluxe. Preserve essas imagens nas prévias e adaptações iniciais.
- A troca desse par é uma personalização opcional, realizada somente se o cliente solicitar após o fechamento.
- Política de privacidade não faz parte das seções obrigatórias do template-base.
