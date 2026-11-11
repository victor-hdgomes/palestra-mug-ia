# Palestra MUG Brasília

**Como as empresas estão usando IA hoje**
Da etapa do processo seletivo até a linha de receita: o que elas já mudaram, que profissional elas procuram e o que ainda não conseguem provar.

Evento: **Data & AI in Practice**, MongoDB User Group Brasília.
Sábado, 28 de novembro de 2026, das 09:00 às 12:00, Faculdade CCI.
Palestrantes: Victor Gomes (PowerComm) e Filipe Neves (Zetti), com **MQL vs SQL**.
26 slides, previstos para 30 a 40 minutos.

## O que tem aqui

```
palestra-mug-ia/
├── research/
│   ├── DESIGN-SYSTEM.md      paleta e layouts do MUG Design Kit
│   ├── DADOS-E-FONTES.md     rodada 1: cada número com fonte e ressalva
│   ├── RODADA-2.md           rodada 2: etapas de entrevista, carreira, tipagem, testes, Playbook
│   ├── design-kit/           prints do Design Kit
│   └── co-speaker/           prints do deck do Filipe
└── site/
    ├── index.html            os 26 slides
    ├── styles.css            sistema visual, tela cheia
    ├── deck.js               navegação e transições
    ├── raffle.js             sorteio ao vivo
    ├── collector.js          le os comentarios na aba do LinkedIn
    ├── server.py             serve o deck e recebe os participantes
    ├── logo-mongodb*.svg     logo oficial da MongoDB, versão clara e escura
    ├── qr-mugfeedback.svg    QR oficial de feedback (mdb.link/mugfeedback)
    ├── qr-mug-brasilia.svg   QR do grupo (mdb.link/mug-brasilia)
    ├── qr-linkedin.svg       QR do seu LinkedIn
    └── victor-gomes.webp     sua foto, usada no avatar da capa e do fecho
```

## Rodar

Servidor já registrado em `.claude/launch.json` da raiz, nome `palestra-mug-ia`, porta 4321.

```bash
python palestra-mug-ia/site/server.py 4321
```

Precisa ser esse servidor, e não o `http.server`, porque ele também expõe `/api/raffle`, por onde o coletor do LinkedIn entrega os nomes do sorteio.

## Controles

| Tecla | Ação |
|---|---|
| `→` `espaço` `PageDown` | próximo slide |
| `←` `PageUp` | slide anterior |
| `Home` / `End` | primeiro / último |
| `O` | visão geral |
| `F` | tela cheia |
| clique na direita/esquerda | avança / volta |

A URL guarda o slide (`#/12`) e responde a mudança de hash, então dá para abrir direto num ponto.

## A história

Uma pergunta só: **onde a IA já entrou nas empresas e o que elas conseguem provar sobre ela**. Quatro portas, cada uma abrindo a seguinte.

| Slides | Bloco | O fio |
|---|---|---|
| 1 a 4 | Abertura | Banner do evento, capa da palestra, quem fala, mapa das quatro áreas |
| 5 a 8 | **01 Recrutamento e seleção** | A entrevista ganhou uma rodada de IA sem perder a de algoritmo, a prova da Meta com IA do lado e a regra que não mudou: pensar antes de fazer |
| 9 a 13 | **02 Engenharia** | Span por gestor subindo, a camada do meio encolhendo, os três caminhos de carreira, tipagem voltando e teste virando gargalo |
| 14 a 16 | **03 Produto e receita** | OKR e KPI com IA dentro, a gravata-borboleta do ciclo de receita, RevOps |
| 17 a 21 | **04 Operação e qualidade** | Software contra agente, as três formas de avaliar, o dataset como ativo, o ciclo de observabilidade e o produto que reage ao contexto |
| 22 a 26 | Fecho | Cinco coisas para levar, feedback com QR, sorteio e encerramento | Cinco coisas para levar, feedback oficial com QR, sorteio ao vivo, obrigado e entre na MUG |

A costura entre os blocos é a mesma frase dita de formas diferentes: **quando fica difícil julgar a saída, conserte o instrumento de medida**. Ela aparece na rubrica da entrevista, no grupo de controle do experimento e no dataset de avaliação. O slide 22 fecha o ciclo em voz alta: a linha de teste da tabela é a etapa 8 da lista do bloco 01, ou seja, a entrevista cobra hoje o que a empresa ainda não sabe fazer.

## Transições

Cada transição diz o que vem pela frente, e **a cor da animação acompanha o fundo do slide que está chegando**. Entrar num divisor âmbar traz faixas em tons de âmbar, não em verde.

| Efeito | Quando entra |
|---|---|
| `panels` | divisores de bloco e o slide de feedback |
| `bars` | slides de número, crescendo do chão como gráfico |
| `rows` | tabelas, listas e grades |
| `expand` | capa, gêmeo digital e encerramento |
| `push` | dentro do mesmo assunto, sem interromper |

Controlado por `data-tr` e `data-bg` em cada `<section class="slide">`. A paleta por fundo fica em `PALETTE` dentro de `deck.js`.

## Fidelidade ao MUG Playbook

Tipografia e cor agora saem do Playbook, não de escolha minha:

- Corpo em **Special Gothic**, títulos e numerais em **Special Gothic Condensed One** aplicada em negrito.
- Cores: `#001E2B`, `#FFFFFF`, `#00ED64`, `#FFAD00`, `#FF4F00`, `#FDFFF5`.
- **Divisores trocam de cor a cada bloco**, como no Playbook: 01 âmbar, 02 laranja, 03 verde, 04 creme.
- Logo oficial da MongoDB, trocando entre versão clara e escura conforme o fundo.

### O que entrou por causa do Playbook

A lista de Quick Links do Playbook mostra o que o MUG Event Deck Slides já traz pronto, e portanto o que se espera num evento. Faltavam três coisas no deck e foram adicionadas:

1. **Código de conduta do evento** (slide 3).
2. **Feedback do evento com QR** (slide 28).
3. **Entre na MUG e redes** (slide 29, junto do obrigado).

Ainda cabe, se você quiser e sobrar tempo: slide de chamada para palestrantes, slide de chamada para locais e template de competição (trivia, geoguessr, typeracer).

## O que falta você preencher

Nada. Todos os marcadores saíram do deck.

Se quiser trazer o dado de horário da sua empresa depois, o lugar natural é o slide **Parar de vender acesso e passar a vender trabalho feito**, logo abaixo do exemplo da saudação do Claude.

Os QR codes já estão prontos e não dependem de internet no dia.

## Sorteio (slide 25)

O painel está numerado e cada botão faz uma coisa só.

**1. Cole o link do post e clique em Abrir post.** Só abre o post numa aba nova.

**2. Copiar coletor.** Copia o script. Na aba do post, abra o console com F12, cole e dê enter. Ele lê os participantes, mostra quantos achou e os cinco primeiros, e **copia a lista** quando você confirma.

O botão ao lado, *arrastar p/ favoritos*, é alternativa para os próximos eventos: arraste uma vez para a barra de favoritos e depois é um clique dentro do post.

**3. Traga a lista para cá.** Volte ao deck e dê **Ctrl+V** com o slide aberto, em qualquer lugar da tela. O botão *Colar participantes* faz o mesmo, mas depende de o navegador liberar a leitura da área de transferência, e nem todo navegador libera. O Ctrl+V sempre funciona, porque o texto vem dentro do próprio evento.

Depois escolha quantos ganhadores e **Sortear**. Quem já ganhou sai da urna e não volta, nem recarregando. **Limpar urna** esvazia a lista, **Zerar sorteados** apaga o histórico.

### Como o coletor lê o post

Ele **não lê a tela**. Em novembro de 2026 o LinkedIn passou a gerar nomes de classe embaralhados (`i87ht3`, `i87mg3` e assim por diante), então todo seletor de CSS quebrou. O coletor pergunta direto para a mesma API interna que a página usa, na própria origem e com a sua sessão:

```
GET /voyager/api/feed/comments?count=100&q=comments&sortOrder=RELEVANCE&start=0&updateId=activity:<id>
```

Do JSON ele cruza cada comentário com o perfil de quem comentou e devolve nome limpo. Pagina sozinho, inclui respostas de comentários e **tira você da urna**, já que o dono do post não concorre.

**Qual post ele lê.** Nesta ordem: a URL que você colou no passo 1, que vai embutida no script quando você clica em *Copiar coletor*; depois a URL da aba; depois o urn de atividade que a própria página carrega. Se ainda assim houver dúvida, ele pergunta em vez de chutar.

O LinkedIn usa três formas de id na URL e as três são aceitas: `activity`, `ugcPost` e `share`. A API de comentários entende as duas primeiras. **`share` não funciona**, porque o id de share é diferente do id da atividade e a consulta volta vazia, então nesse caso o coletor troca pelo `activity` que a página carrega.

Um detalhe que custou um erro: a mesma página traz `urn:li:activity:…` e `urn:li:ugcPost:…` do mesmo post. Isso não são dois posts, e a versão anterior desistia achando que eram.

**Reações também entram.** O coletor varre os seis tipos, paginando cada um até o fim, e junta com quem comentou sem repetir ninguém. No post do MUG isso fez a diferença entre 4 e 103 participantes.

Testes feitos:

- Post do FIAP Sports Tech, rodando inclusive de dentro do feed, sem id na URL: 4 comentários lidos, 2 participantes, nenhum lixo de menu.
- Post do MUG, com 5 comentários e 103 reações: **103 participantes**, sendo 4 de comentário e 99 só de reação, com você removido.

Se um dia voltar um número menor que o esperado, olhe primeiro a versão na janelinha do coletor. Favorito guarda o código do dia em que foi arrastado, então re-copie pelo botão do deck depois de qualquer ajuste.

### Por que a lista vem pela área de transferência

A página do LinkedIn tem Content-Security-Policy que proíbe falar com `localhost`. Testei `fetch`, `XMLHttpRequest` e `fetch` nativo de iframe: os três são bloqueados antes de sair. Não existe jeito de o coletor entregar direto no deck sem desligar proteção do navegador, o que não vale a pena. Daí o clique a mais no passo 3.

O endpoint `/api/raffle` do `server.py` continua existindo e o slide continua escutando, então se um dia o coletor rodar de um contexto sem essa restrição, a lista chega sozinha.

### O slide 1, o banner do evento

O deck abre com o **banner do evento refeito em código**, com a mesma composição do Design Kit, slide 24: serra de montanhas em SVG sobre fundo creme, logo da MongoDB, data e horário, o título do encontro e a faixa escura embaixo com os dois palestrantes.

Foi refeito em HTML e SVG, e não usado como imagem, para escalar junto com o resto do deck em qualquer proporção de tela, sem barra preta nem corte. As duas fotos foram recortadas do PNG oficial, que ficou guardado em `research/design-kit/banner-evento-slide24.png` para comparação.

Nessa tela o rodapé com a logo e o contador **some sozinho**, para a foto sair limpa. Volta no slide seguinte. Isso é controlado por `data-chrome="off"` na seção.

No fim da palestra, aperte **Home** para voltar nele na hora da foto com o pessoal.

### A tela do pódio

Quando o sorteio termina, abre sozinha uma tela cheia com o nome dos ganhadores em letra grande, confete nas cores da marca, o nome do evento em cima, a data embaixo e a logo da MongoDB no canto. É a tela para chamar o pessoal na frente e tirar a foto.

O tamanho do nome se ajusta: um ganhador ocupa a tela inteira, dois ou três ficam empilhados, e de quatro em diante vai para duas colunas.

**Para sair:** clique em qualquer ponto da tela, aperte qualquer tecla, ou use o botão *Fechar* no canto. A própria tela avisa isso embaixo. O botão **Mostrar na tela** reabre o último resultado, caso você feche sem querer no meio da foto.

Não dependa só de Esc: em tela cheia o Esc sai da tela cheia antes de chegar no pódio. Por isso qualquer tecla serve.

### Limites honestos

- Depende de API interna do LinkedIn, que pode mudar sem aviso. Teste uma vez na véspera.
- Ler post por automação vai contra os termos do LinkedIn. É o seu post e o seu navegador, mas a responsabilidade é sua.
- O estado fica no navegador, então use a **mesma janela** do começo ao fim do sorteio.

## Pendências de acesso

O segundo link de Design Kit enviado (`1Jynp5RDg3MDwOXQGghlSquEsn5Pb_VFswNwckSifplY`) pede login do Google e não abriu. O Design Kit analisado é outro arquivo e abre normalmente. Se o novo tiver algo diferente, precisa ser compartilhado como "qualquer pessoa com o link".

## Decisões de redação

O texto evita travessão, listas com ritmo repetido e construções do tipo "não é X, é Y", que são as marcas mais reconhecíveis de texto gerado. Vale também para o que você acrescentar.
