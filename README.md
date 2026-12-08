# Studio Deluxe — template-base da Convert Studio

O Studio Deluxe é o produto próprio da Convert Studio para sites de salões e negócios de beleza. Este repositório é a fonte principal do template, pronto para ser adaptado por negócio.

**Demonstração:** https://studio-deluxy.convertstudio.com.br/

## Estrutura incluída
- Header responsivo com CTA **Agendar**.
- Hero e letreiro de serviços.
- Vitrine de 6–8 cards de trabalhos, com categorias repetidas quando necessário.
- CTA de orientação por telefone fixo, exibido quando o telefone está configurado.
- Seção opcional de marcas e produtos profissionais.
- Comparador antes/depois padrão com as imagens de cabelo já incluídas.
- Seção de autoridade/diferenciais configurável.
- Avaliações demonstrativas e CTA configurável para avaliações do Google.
- CTA independente para Instagram.
- FAQ.
- Localização e contato com mapa incorporado, rota, telefone e horário.
- Pré-agendamento pelo WhatsApp, sujeito à confirmação do salão.
- Rodapé com dados e links configuráveis.

## Configuração por salão

As informações editáveis ficam centralizadas em `src/lib/salon.ts`:

- `SALON`: nome, tagline, endereço, horário, WhatsApp, telefone fixo, contato e imagem principal.
- `PRODUCT`: links do Instagram, Google Reviews, mapa incorporado e rota; texto de autoridade; texto do CTA telefônico; textos do Instagram; dados de reputação; título da localização; marcas/produtos.
- `SERVICES`: lista de serviços disponíveis para o formulário de pré-agendamento.
- `PORTFOLIO`: de 6 a 8 cards visuais; cada card representa um trabalho distinto, não necessariamente um serviço/categoria diferente.

Para adicionar marcas, preencher `PRODUCT.brands` com os nomes confirmados. A seção aparece automaticamente quando a lista contém itens. Se não houver telefone fixo, o CTA telefônico não é exibido. Links externos vazios ficam em modo demonstrativo ou são ocultados conforme a seção.

## Fluxo de adaptação

1. Receber o link público do Instagram do salão.
2. Pesquisar e classificar informações públicas: identidade, serviços, trabalhos, marcas, telefone, localização, horário, links do Google e perfil social.
3. Distinguir informação confirmada de informação que precisa ser validada com o negócio.
4. Preparar as alterações em `src/lib/salon.ts` e selecionar imagens adequadas.
5. Manter o par de antes/depois padrão do template nas prévias e adaptações iniciais.
6. Gerar o pacote ZIP com o projeto e a configuração preenchida para o Lovable.
7. Validar o fluxo de pré-agendamento e todos os links antes da publicação.

O Instagram fornece pistas para a adaptação, mas não garante que todos os dados estejam disponíveis. Não inventar telefone, endereço, marcas, avaliações, preços ou horários. Itens não encontrados ficam pendentes para confirmação.

## Diretrizes do produto
- O par de antes/depois de cabelo já incluído é o padrão visual. Só substituir se o cliente solicitar após o fechamento.
- Política de privacidade não é uma seção obrigatória do template-base.
- Imagens de IA podem compor a demonstração comercial do produto. Em projetos de clientes, usar o portfólio real autorizado ou imagens ilustrativas claramente acordadas.
- O pré-agendamento é uma solicitação; não confirma disponibilidade nem reserva automaticamente.
- Não copiar informações, textos, imagens, identidade visual ou dados de outro estabelecimento para um novo cliente.

## Desenvolvimento
React 19, TypeScript, TanStack Start, Tailwind CSS e componentes shadcn/ui.

Scripts: `npm run lint`, `npm test` e `npm run build`.
