## OBJETIVO

Crie somente o FRONT-END de um MVP de cardápio digital interativo para uma lanchonete/restaurante.

### Usuário

O usuário final é um cliente que deseja consultar rapidamente os produtos disponíveis, filtrar por categoria, adicionar produtos ao carrinho, ajustar quantidades e confirmar um pedido de forma simples.

### Problema

Atualmente, os clientes precisam consultar os produtos diretamente com os atendentes. O sistema deve oferecer uma experiência digital simples para visualizar o cardápio e montar um pedido sem depender do atendimento manual.

### Regra principal

Este projeto é EXCLUSIVAMENTE um protótipo funcional de FRONT-END.

Não criar:
- autenticação;
- login ou cadastro;
- banco de dados;
- API;
- backend;
- pagamentos;
- serviços externos;
- integrações externas;
- sistema de usuário;
- histórico de pedidos persistente;
- funcionalidades fora do escopo definido.

Utilize somente dados simulados/mockados dentro do front-end e deixe isso claramente identificado no código.

---

# PÁGINAS

## 1. Página principal — Cardápio

Criar uma única página principal contendo:

### Cabeçalho

- Nome/marca fictícia do restaurante.
- Referência visual sutil ao universo de Ratatouille, sem copiar personagens ou elementos protegidos.
- Navegação simples.
- Botão/indicador do carrinho com quantidade de itens.
- Layout limpo e responsivo.

### Área de apresentação

Exibir uma pequena introdução ao restaurante/cardápio.

Exemplo de conceito visual:

“Sabores simples, preparados com carinho.”

A estética deve transmitir a ideia de um pequeno bistrô/restaurante italiano.

### Categorias

Criar filtros para pelo menos duas categorias.

Exemplo:

- Todos
- Lanches
- Pratos
- Sobremesas
- Bebidas

Os filtros devem funcionar no próprio front-end.

### Catálogo

Exibir pelo menos 6 produtos fictícios.

Cada produto obrigatoriamente deve possuir:

- nome;
- preço;
- descrição;
- categoria;
- imagem ou placeholder visual apropriado;
- botão para adicionar ao carrinho.

Os produtos são exclusivamente dados simulados.

---

## 2. Carrinho

O carrinho pode ser apresentado como:

- painel lateral/drawer no desktop;
- painel adaptado para tela cheia ou modal no celular.

O usuário deve conseguir:

- visualizar os produtos adicionados;
- aumentar quantidade;
- diminuir quantidade;
- remover um produto;
- visualizar subtotal de cada item;
- visualizar o valor total;
- confirmar o pedido.

Cada item deve mostrar claramente:

- nome;
- preço unitário;
- quantidade;
- subtotal;
- controle de quantidade;
- opção de remoção.

---

## 3. Confirmação do pedido

Após confirmar um pedido válido, exibir uma tela, modal ou estado de confirmação.

Mostrar:

- mensagem clara de sucesso;
- resumo dos produtos;
- quantidades;
- subtotais;
- valor total;
- número fictício do pedido ou identificador visual, se necessário.

Deixar explícito visualmente que a confirmação é apenas uma simulação.

Exemplo:

“Pedido confirmado com sucesso — simulação”

Não implementar pagamento ou envio real do pedido.

---

# COMPORTAMENTOS

## Fluxo principal

O fluxo esperado é:

1. Usuário acessa o cardápio.
2. Visualiza os produtos.
3. Filtra uma categoria, se desejar.
4. Seleciona um produto.
5. Adiciona o produto ao carrinho.
6. O indicador do carrinho é atualizado.
7. Usuário abre o carrinho.
8. Aumenta ou diminui quantidades, se necessário.
9. Remove produtos, se desejar.
10. O sistema recalcula automaticamente os subtotais e o total.
11. Usuário confirma o pedido.
12. O sistema verifica se existem itens.
13. Se houver itens, exibe a confirmação simulada.
14. Se o carrinho estiver vazio, impede a confirmação e apresenta uma mensagem compreensível.

## Quantidades

- Ao adicionar um produto pela primeira vez, sua quantidade deve começar em 1.
- Aumentar a quantidade deve atualizar imediatamente o subtotal.
- Diminuir deve atualizar imediatamente o subtotal.
- Não permitir quantidade menor que 1 através do controle de quantidade.
- Caso a quantidade chegue a zero por alguma interação futura, remover o produto do carrinho.
- O total deve sempre ser calculado a partir de preço × quantidade.

## Cálculo

Para cada produto:

`subtotal = preço × quantidade`

Para o pedido:

`total = soma dos subtotais`

Não utilizar valores fixos para o total.

Formatar os preços em reais brasileiros:

`R$ 00,00`

## Categorias

Ao selecionar uma categoria, mostrar somente os produtos pertencentes a ela.

A categoria “Todos” deve restaurar a visualização completa.

## Confirmação

Se o carrinho estiver vazio:

- não confirmar o pedido;
- mostrar uma mensagem clara;
- manter o usuário no contexto atual.

Exemplo:

“Seu carrinho está vazio. Adicione pelo menos um item para continuar.”

Após confirmação simulada:

- mostrar o resumo do pedido;
- deixar claro que não houve pagamento real;
- permitir iniciar um novo pedido.

---

# ESTADOS DE INTERFACE

Implementar visualmente os seguintes estados:

### Estado normal

Produtos disponíveis e organizados por categoria.

### Estado de filtro

Mostrar apenas os produtos correspondentes à categoria selecionada.

### Carrinho vazio

Mostrar uma mensagem amigável e uma ação para voltar ao cardápio.

### Carrinho com produtos

Mostrar todos os itens, quantidades, subtotais e total.

### Produto adicionado

Fornecer feedback visual discreto indicando que o produto foi adicionado.

Evitar animações exageradas.

### Atualização de quantidade

O subtotal e o total devem mudar imediatamente.

### Remoção

Remover o item visualmente e atualizar o total imediatamente.

### Tentativa de confirmar carrinho vazio

Mostrar mensagem de validação compreensível.

### Pedido confirmado

Mostrar o resumo e a mensagem de confirmação simulada.

### Categoria sem resultados

Caso uma categoria não possua produtos, mostrar um estado vazio apropriado em vez de deixar uma área em branco.

---

# COMPONENTES

Organize o front-end em componentes reutilizáveis.

Sugestão:

- Header
- RestaurantIntro
- CategoryFilter
- ProductGrid
- ProductCard
- CartButton
- CartDrawer ou CartModal
- CartItem
- QuantityControl
- OrderSummary
- ConfirmationView
- EmptyState
- Feedback/Toast

Não criar componentes ou funcionalidades desnecessárias.

Os dados simulados devem ficar separados da apresentação sempre que possível.

---

# RESPONSIVIDADE

A aplicação deve ser mobile-first e funcionar adequadamente em:

- celular;
- tablet;
- desktop.

### Celular

- cards organizados em uma coluna ou grade adequada à largura;
- botões fáceis de tocar;
- carrinho adaptado para tela pequena;
- textos sem cortes;
- preços e informações importantes sempre visíveis;
- evitar rolagem horizontal.

### Tablet

Adaptar a quantidade de cards por linha conforme o espaço disponível.

### Desktop

Utilizar melhor o espaço horizontal, mantendo uma interface organizada e sem excesso de elementos.

Todos os componentes devem se adaptar ao tamanho da tela sem perder funcionalidade.

---

# ACESSIBILIDADE

Implementar boas práticas básicas de acessibilidade:

- HTML semântico;
- botões reais para ações;
- textos alternativos nas imagens;
- contraste adequado entre texto e fundo;
- foco visível para navegação por teclado;
- não depender somente de cores para comunicar estados;
- labels ou nomes acessíveis para controles;
- controles de quantidade claramente identificados;
- mensagens de erro/sucesso compreensíveis;
- áreas clicáveis suficientemente grandes em dispositivos móveis.

A interface deve continuar utilizável sem mouse.

---

# LIMITES DO ESCOPO

NÃO implementar:

- login;
- cadastro;
- autenticação;
- banco de dados;
- backend;
- API;
- Firebase;
- Supabase;
- serviços externos;
- pagamentos;
- cartão de crédito;
- Pix real;
- integração com WhatsApp;
- integração com delivery;
- localização;
- geolocalização;
- notificações externas;
- pedidos persistentes;
- histórico de pedidos;
- painel administrativo;
- gerenciamento real de estoque;
- gerenciamento real de produtos;
- avaliações;
- cupons;
- sistema de fidelidade;
- funcionalidades que não sejam necessárias para o fluxo do MVP.

Não instalar ou configurar serviços externos.

Os produtos, categorias e pedidos devem ser simulados localmente no front-end.

Não transformar o projeto em uma aplicação completa de restaurante.

---

# DESIGN E IDENTIDADE VISUAL

Criar uma interface:

- limpa;
- simples;
- intuitiva;
- elegante;
- rápida de entender;
- sem excesso de elementos;
- sem aparência excessivamente colorida;
- sem visual infantil;
- sem excesso de animações.

### Referência estética

Utilizar uma inspiração sutil em Ratatouille e na estética de um bistrô francês/italiano.

A referência deve aparecer principalmente através de:

- pequenos detalhes gráficos;
- sensação de restaurante artesanal;
- tipografia elegante;
- elementos discretos relacionados à culinária;
- apresentação cuidadosa dos pratos.

Não colocar personagens do filme como elementos principais da interface.

### Paleta

Utilizar predominantemente:

- branco/off-white;
- vermelho em detalhes;
- verde em detalhes;
- tons neutros para textos e superfícies.

As cores inspiradas na bandeira italiana devem ser utilizadas com moderação.

Não criar uma interface predominantemente vermelha ou verde.

### Cards de produtos

Os cards devem ter:

- imagem;
- nome;
- descrição curta;
- categoria;
- preço destacado;
- botão de adicionar.

Manter hierarquia visual clara.

Evitar sombras exageradas, gradientes chamativos, efeitos neon ou excesso de bordas.

---

# DADOS SIMULADOS

Criar pelo menos 6 produtos fictícios distribuídos em pelo menos 2 categorias.

Exemplo:

### Lanches

- Panino da Casa
- Sanduíche Caprese
- Focaccia Especial

### Sobremesas

- Tiramisu da Casa
- Panna Cotta
- Cannoli

Os nomes, descrições e preços são apenas dados de demonstração e não representam produtos reais.

Deixar os dados claramente separados da interface para facilitar futuras alterações.

---

# CRITÉRIOS DE ACEITAÇÃO VISUAL

O resultado será considerado aprovado quando:

1. A primeira tela deixar claro que se trata de um cardápio digital.
2. Os produtos estiverem organizados de forma visualmente clara.
3. Existirem pelo menos 6 produtos fictícios.
4. Existirem pelo menos 2 categorias funcionais.
5. O filtro de categorias funcionar sem recarregar a página.
6. Cada produto possuir nome, preço, descrição e categoria.
7. O usuário conseguir adicionar produtos ao carrinho.
8. O usuário conseguir aumentar e diminuir quantidades.
9. O usuário conseguir remover produtos.
10. Os subtotais forem atualizados automaticamente.
11. O valor total for calculado corretamente.
12. O carrinho vazio possuir estado visual próprio.
13. O sistema impedir a confirmação de pedido vazio.
14. A confirmação apresentar o resumo do pedido.
15. A confirmação deixar claro que é uma simulação.
16. O layout funcionar corretamente em celular, tablet e desktop.
17. Não existir rolagem horizontal em telas pequenas.
18. Os botões e controles forem fáceis de identificar e utilizar.
19. A interface possuir contraste e hierarquia visual adequados.
20. O visual seguir uma estética limpa de bistrô, com referências sutis a Ratatouille e às cores italiana, sem ficar excessivamente colorido.
21. Não existir login, banco de dados, backend, pagamento ou integração externa.
22. Todos os dados utilizados na demonstração forem simulados/localmente definidos.
23. O projeto não possuir funcionalidades fora do escopo deste MVP.

## INSTRUÇÃO FINAL

Gere somente o front-end funcional descrito acima.

Priorize simplicidade, organização, responsividade, acessibilidade e fidelidade aos requisitos.

Não invente funcionalidades adicionais.

Não adicione autenticação, banco de dados, APIs ou integrações externas.

Antes de implementar qualquer funcionalidade que não esteja explicitamente especificada, prefira manter o escopo mínimo do MVP.