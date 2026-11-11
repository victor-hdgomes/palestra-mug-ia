# Rodada 2 (10/11/2026)

Etapas de processo seletivo, carreira, tipagem, testes e o que o MUG Playbook exige.

## 1. As etapas que estão caindo hoje

Augusto Galego, "10 Conceitos de Backend Que Toda Entrevista Cobra", 3 de novembro de 2026, 9min23.
https://www.youtube.com/watch?v=KtBLoiGbk1c

Ele mesmo corrige no vídeo: não são 10 conceitos, são **10 etapas ou tipos de pergunta**.

1. **Coding com IA, estilo Meta.** Exigem que você quebre o problema em partes menores antes de usar IA. Mede raciocínio e aptidão com IA ao mesmo tempo, porque sem entender o problema você não consegue comunicar para a IA. Frase dele: "essa ideia de pensar antes de fazer não mudou".
2. **Verificar o output da IA.** Gerar com IA e depois provar que está certo: teste ponta a ponta, performance, como modelou no banco.
3. **Debugar código que você não escreveu.** Já existia, ficou popular porque ninguém mais escreve do zero.
4. **LeetCode.** Não morreu, perdeu força. Startups migraram para processo AI first. Big techs mantiveram, mas tiraram do remoto e levaram para presencial, sem IA.
5. **Explicar o porquê da decisão**, em todas as etapas. Surgiu porque desafio técnico em casa virou prompt.
6. **System design.** Ganha relevância com IA. Twist novo: onde a IA roda, local ou chamada, e como ela entra no desenho.
7. **Mudança de peso.** Perguntas de baixo nível perdem espaço (mutável e imutável em Python, o que é classe em Java). Ganham espaço RAG, harness e agentes.
8. **Evaluations e qualidade.** Determinismo no output, faithfulness (resposta fiel ao contexto e ao input) e quality gates para um sistema que recebe muito código novo.
9. **Segurança.** Prompt injection e como corrigir. IA na pipeline para detectar e corrigir vulnerabilidade.
10. **Quando você usa IA e quando não usa.** Julgamento humano ao quebrar feature e ao avaliar se o entendimento do problema e a solução estão adequados. Fecho dele: se você é só uma interface que faz prompt, a empresa não precisa te contratar.

## 2. A entrevista com IA da Meta

Hello Interview, "Meta AI-Enabled Coding Interview".
https://www.hellointerview.com/blog/meta-ai-enabled-coding

- Começou em **outubro de 2025**. Software Engineer e Engineering Manager no onsite, até E7 e M2.
- **Substitui uma das duas rodadas de código.** O loop mantém a rodada clássica de algoritmo sem IA, design para pleno em diante e comportamental. O recrutador avisa antes qual é qual.
- Ambiente: CoderPad em três painéis, explorador de arquivos, editor e chat de IA. A IA enxerga os arquivos mas só responde no chat, então todo código é digitado ou colado pelo candidato. Projeto multiarquivo escrito por outra pessoa, logo ler rápido é parte da prova.
- Modelos disponíveis incluem GPT-5, versões do Claude, Gemini 2.5 Pro e Llama 4 Maverick. Linguagens: Java, C++, C#, Python, Kotlin e TypeScript.
- **Três fases.** 1) achar e corrigir um bug não algorítmico. 2) implementação principal, mais difícil que um LeetCode médio, 120 linhas ou mais, é onde se espera o uso de IA. 3) otimização, com entradas maiores que expõem a fraqueza da solução anterior. Não terminar a fase 3 não reprova.
- **Quatro critérios.** Resolução do problema, qualidade de código (entender de verdade o que a IA produziu), verificação (rodar, testar, conferir a saída) e comunicação.
- Relato interno citado no artigo: "deve usar IA, mas precisa mostrar que entende o código, explique a saída" e "teste antes de usar, não tente sair no prompt".
- Vários candidatos relatam que a IA na prova real ajuda menos que no treino, provavelmente por instrução de sistema. Leitura prática: planeje como se a IA fosse ruim.
- Frase de fecho do bloco: **"você sempre precisa estar no controle"**.
- Dica que casa com o vídeo: diga o plano em voz alta e use a IA só para implementar. Um candidato que já sabia a solução terminou as três fases em 40 minutos. Outro: "cinco minutos lendo economizam quinze depurando".

## 3. Organização mais horizontal

- **Gallup, janeiro de 2026.** Média de reportes diretos por gestor nos Estados Unidos subiu de **10,9 em 2024 para 12,1 em 2025**. O crescimento vem de times muito grandes, com 25 reportes ou mais.
- **Meta.** A divisão de applied AI engineering opera com cerca de **50 pessoas por gestor**, aproximadamente o dobro do que se considerava limite funcional. A Business Insider reportou que a Meta ofereceu aos gestores escolher entre dobrar o time ou virar individual contributor.
  https://fortune.com/2026/03/14/metas-ai-team-50-flat-management-structure/
- **Microsoft.** Pressão por cerca de 10 engenheiros por gestor, aproximadamente o dobro de poucos anos atrás. ⚠️ newsletter, não documento primário.
- **Amazon.** Reorganização do varejo eliminou cerca de 5.500 de 7.800 posições de gestão, via caso da Harvard Business School citado pela Newsweek. ⚠️ secundário.
- **ASML.** Anúncio de corte de 1.700 posições majoritariamente de gestão em TI, convertidas em engenharia. ⚠️ secundário.
- Contraponto honesto, e é o que deixa o slide bom: pesquisa citada pela Riviera Partners associa span muito largo a queda de engajamento e mais turnover. Um gestor da AWS relatou que o achatamento transferiu para o time a carga de reportar o próprio trabalho.
- **Leitura para a palestra:** a carreira em Y deixou de ser benefício e virou consequência estrutural. Com menos cadeiras de gestão, o caminho técnico (tech lead, staff) e o de produto (PO, PM) absorvem quem antes viraria gerente.

## 4. Linguagens tipadas

- **Stack Overflow 2026.** TypeScript em **43,6%**, contra 38,5% no ano anterior, salto de 4,1 pontos. JavaScript em 66%.
- **State of JS 2025**, publicado no começo de 2026. Adoção entre profissionais passou de **69% em 2024 para 78%**, e cerca de 40% usam só TypeScript.
- ⚠️ Pesquisa Nitor fala em 80%, mas tem 96 respostas. Amostra pequena demais, não usar como número principal.
- ⚠️ Não existe estudo controlado ligando tipagem estática à qualidade de código gerado por IA. O que existe é argumento. Falar como argumento, não como dado.
- **Leitura para a palestra:** com volume grande de código gerado, o compilador vira o revisor mais barato que existe. Tipo é o teste que roda antes do teste.

## 5. Testes viraram o gargalo

- **DORA 2025.** Conforme a adoção de IA subiu, o throughput de entrega caiu **1,5%** e a estabilidade caiu **7,2%**.
- **30% dos desenvolvedores** declaram pouca ou nenhuma confiança no código gerado por IA (DORA).
- **CircleCI, State of Software 2026**, lido pela Thoughtworks: o passo limitante virou a **integração**, não a geração de código. Teste instável e suíte lenta viram gargalo agudo quando o throughput dobra.
  https://www.thoughtworks.com/insights/blog/generative-ai/a-thoughtworks-perspective-on-circleci-s-2026-state-of-software-
- **DeviQA**, 300 QA engineers: **52%** relatam aumento no volume de bugs desde que os desenvolvedores passaram a usar IA e **58%** relatam aumento da própria carga de teste. ⚠️ estudo de fornecedor de QA, viés óbvio, citar como direcional.
- O relatório de ROI da DORA de 2026 atribui a queda a três causas: curva de aprendizado, **imposto de verificação** e pressão sobre sistemas de teste dimensionados para menos código. ⚠️ esse relatório foi criticado por se apoiar mais em narrativa que em pesquisa primária.

## 6. MUG Playbook: o que faltava no deck

Fonte: External - MUG Playbook, Builder Relations, atualizado em outubro de 2026, 14 slides.
https://docs.google.com/presentation/d/13NG83KhwVlY4e8ps0dRtUdxlmVWMGLVbU1UNRRIHGY8/

O Playbook é guia de líder, não de palestrante, mas a lista de Quick Links diz o que o MUG Event Deck Slides já traz pronto, e portanto o que se espera num evento:

- pedir palestrantes
- pedir locais
- **feedback do evento**
- entrar na MUG
- agenda em branco
- **Código de Conduta do evento**
- template de competição (trivia, geoguessr, typeracer)
- **compartilhar nas redes**

Outros pontos: o líder recebe uma **URL única de feedback** por MUG, enviada via Slack. QR code de check-in faz parte do dia do evento. A exigência é de pelo menos 4 eventos por ano, 1 por trimestre, com retrospectiva em até 3 dias úteis.

**O que entrou no deck por causa disso:** Código de Conduta na abertura, feedback com QR no fim e "entre na MUG" com redes. Falta você colar a URL de feedback da MUG Brasília, que só o líder recebe.

## 7. Tipografia e cor do Playbook

Extraído do DOM do próprio Playbook, e agora é a fonte da verdade do site:

- Corpo de texto: **Special Gothic**, peso 400. Não é Inter.
- Títulos e numerais grandes: **Special Gothic Condensed One**, aplicada em negrito.
- Capa: **Special Gothic Expanded One** em negrito, uso raro.
- Cores presentes: `#001E2B`, `#FFFFFF`, `#00ED64`, `#FFAD00`, `#FF4F00`, `#FDFFF5`.
- **Divisores de seção trocam de cor.** 01 em âmbar `#FFAD00`, 02 em laranja `#FF4F00`. O Design Kit usa verde `#00ED64` no mesmo papel. A rotação de cor é da marca, não invenção minha.
- Slide de conteúdo padrão: fundo `#001E2B`, título em verde condensado caixa alta, colunas numeradas com numeral branco gigante, subtítulo verde, corpo cinza claro e rótulo verde ao pé de cada coluna.

## 8. Link que não abriu

O segundo link enviado (`1Jynp5RDg3MDwOXQGghlSquEsn5Pb_VFswNwckSifplY`) pede login do Google e não abre em sessão anônima. O Design Kit que já estava analisado é outro arquivo (`1IM7YOgcuGklF2dctPBIbGh0UUdg84Cfpud1irlqBYjg`) e esse abre normal. Se o novo tiver algo diferente, precisa ser compartilhado como "qualquer pessoa com o link".

## 9. A gravata-borboleta do ciclo de receita

O desenho é o **Bowtie**, da **Winning by Design** (Jacco van der Kooij), não da HubSpot. A HubSpot tem o **flywheel**, que é circular e substitui o funil pela ideia de impulso; o bowtie mantém o funil e acrescenta a metade de depois da venda.

Sete etapas, com o aperto no meio compartilhado pelos dois lados:
**Atenção · Educação · Seleção · Compromisso · Onboarding · Impacto · Expansão**

Esquerda é marketing e vendas, direita é produto e sucesso do cliente. A razão de existir, segundo o próprio material da Winning by Design: o funil clássico ficou insuficiente quando a receita passou a ser recorrente, porque ele termina na venda e o dinheiro continua depois dela.
https://winningbydesign.com/resources/research/bowtie-standard/

### Números usados no slide

- **Retenção líquida de receita (NRR): mediana de 102%** no ano de 2025, numa amostra de 230 empresas, contra 110 a 111% nos anos anteriores. Retenção bruta caiu de 88% para 84%.
- **Payback de CAC: de 18 para 16 meses**, amostra de 198 empresas. Foi a única métrica de eficiência que melhorou no período.
- Fonte: relatório Aleph e Benchmarkit de 2026, sobre o ano de 2025.
  https://www.getaleph.com/blog/2026-saas-benchmarks-takeaways
- ⚠️ "Receita de expansão já é 40 a 50% do novo ARR" aparece em blog secundário sem fonte primária. Não entrou no slide.
- ⚠️ A frase comum de que custa de 5 a 25 vezes mais conquistar cliente novo do que manter um não tem fonte primária confiável. Não usar.
