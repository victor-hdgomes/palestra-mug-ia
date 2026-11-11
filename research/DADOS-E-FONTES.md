# Dados e fontes da palestra

> Regra: todo número no slide aparece com a fonte embaixo. Onde a fonte é fraca, está marcado ⚠️ — ou não usar, ou falar "estimativa de blog".

## 1. LeetCode e entrevistas

- **30,2% → 30,5%** dos relatos de entrevista técnica tiveram questão de algoritmo/LeetCode (Q1/2025 → Q3/2026). A rodada de IA é *somada*, não substitui o coding screen; uso de IA na entrevista subiu **4x**.
  [Interview Query — Tech Interviews Got Harder in 2026](https://www.interviewquery.com/p/ai-in-technical-interviews-2026-data)
  ⚠️ São relatos auto-reportados por candidatos, não censo de empresas. Falar assim.
- **62%** das startups AI-native fundadas nos últimos 24 meses teriam eliminado ou reduzido muito o peso de LeetCode. ⚠️ Blog de empresa, sem metodologia — usar só como provocação.
  [Recruiting From Scratch](https://www.recruitingfromscratch.com/blog/is-leetcode-dead-how-ai-startups-are-changing-technical-interviews)
- **Não existe** survey representativo de 2026 com "X% das empresas ainda usam LeetCode". Números de 73%/85%/90% que circulam no dev.to não têm fonte primária. Não usar.

## 2. Google / processo seletivo

- **3 milhões de candidaturas por ano, ~7.000 contratados = 0,2%** (1 em 428). Laszlo Bock, então chefe de RH do Google, no LinkedIn Talent Connect (2014).
  [Quartz](https://qz.com/285001/heres-why-you-only-have-a-0-2-chance-of-getting-hired-at-google) · [Nextgov](https://www.nextgov.com/digital-government/2014/10/want-work-google-you-have-only-02-percent-chance-getting-hired/97133/)
- Bock: brainteasers são "ridículos" e case interviews são treináveis; o Google padronizou em **entrevista estruturada**. Mesma fonte.
  ⚠️ Dado de 2014. Falar "há dez anos o Google já dizia isso" — isso reforça o argumento, não enfraquece.
- Estimativas de mercado para a taxa de aceite variam de 0,2% a 0,5% (o Google não publica).

## 3. OKR e KPI

- OKR nasce no **Intel com Andy Grove**, documentado em *High Output Management* (1983); reação ao MBO de Drucker, considerado vago demais.
- **John Doerr** leva ao Google em **1999/2000**; populariza em *Measure What Matters* (2018).
  [What Matters — The OKR Origin Story](https://www.whatmatters.com/stories/the-origin-story) · [Coda — 6 key moments that shaped OKRs](https://coda.io/blog/okrs/6-key-moments-that-have-shaped-okrs)
- ⚠️ "Google cresceu 10x por causa de OKR" é atribuição solta de blog. Não usar como causa.

## 4. Experimentação / A/B / feature flags

- **~1/3** dos experimentos melhoram a métrica-alvo; 1/3 fica neutro; 1/3 **piora** e é estatisticamente significativo. Dado da plataforma de experimentação da Microsoft (Kohavi & Thomke, HBR).
  [Microsoft Experimentation Platform (PDF)](https://www.exp-platform.com/Documents/2016-12PavelUPittNR.pdf)
- Em produtos muito otimizados a taxa cai muito: relatos de **~85% de falha no Bing** e ~92% no Airbnb (palestras do Kohavi). ⚠️ Secundário.
- "10–15% no Booking/Netflix/Google Ads" ⚠️ é secundário, sem fonte primária. Evitar.
- Revisão acadêmica: **mais de 50%** das ideias não geram melhoria relevante. [arXiv 2212.11366](https://arxiv.org/pdf/2212.11366)

**Leitura para o slide:** feature flag não é chave liga/desliga, é o *instrumento de medição*. Sem flag + experimento, 2 em cada 3 entregas são fé.

## 5. RevOps (a partir de DevOps)

- **48%** das empresas já têm função de Revenue Operations — +15% ano a ano desde 2021. [Revenue.io](https://revenue.io/blog/revenue-operations-the-ultimate-guide-to-revops-and-revops-benchmarks)
- Survey LeanData + Sales Hacker (~2.500 profissionais): **+55%** de adoção de RevOps em um ano. [LeanData](https://leandata.com/newsroom/leandata-and-sales-hacker-release-findings-from-world-s-largest-survey-of-sales-and-marketing-leaders-on-the-state-of-revenue-operations) ⚠️ estudo antigo.
- Clari (via terceiros): **59%** relatam melhora de win rate, **53%** de retenção. ⚠️ secundário.
- ⚠️ "36% mais crescimento / 3x mais rápido" circula sem fonte primária. Não usar.

## 6. Gêmeo digital

- Mercado global em **2026**: estimativas entre **US$ 26,4 bi** (Global Market Insights) e **US$ 44,5 bi** (Stratview); Fortune Business Insights fica em US$ 33,97 bi. CAGR projetado entre ~25% e ~45%.
  [GMI](https://www.gminsights.com/industry-analysis/digital-twin-market) · [Stratview](https://www.stratviewresearch.com/market-reports/digital-twin-market) · [Fortune BI](https://www.fortunebusinessinsights.com/digital-twin-market-106246)
  **Como falar:** "dependendo de quem conta, o mercado de 2026 vale entre 26 e 44 bilhões de dólares — a diferença é a definição, não a bola de cristal." Isso já é um mini-argumento sobre métrica.
- **Gêmeo digital ≠ imersão (VR/óculos)**: gêmeo digital é modelo vivo alimentado por telemetria, existe sem tela; VR é camada de apresentação. Um responde "o que acontece se…", o outro responde "como é estar lá".

## 7. Agentes em produção

- **Mais de 40%** dos projetos de agentic AI devem ser cancelados até o fim de 2027 — custo, valor de negócio pouco claro e controles de risco inadequados. Gartner, jun/2025. Gartner também diz que, de milhares de fornecedores, ~130 oferecem solução real.
  [CDO Magazine](https://www.cdomagazine.tech/aiml/over-40-of-agentic-ai-projects-likely-to-be-abandoned-by-2027-gartner-forecast)
- **11%** das organizações têm sistemas agênticos *production-ready* — Deloitte Tech Trends 2026. ⚠️ citado via secundário; conferir no relatório.
- **56%** dos CEOs não veem aumento de receita nem redução de custo mensuráveis vindos de IA — PwC CEO Survey, jan/2026.
- Gartner CIO Survey 2026 (via secundário ⚠️): **17%** já têm agentes em produção, **>60%** pretendem em 2 anos.

## 8. MCP

- **10.000+** servidores MCP públicos ativos (contagem da Anthropic, dez/2025); diretórios como o Pulse MCP listam mais de 20 mil.
- **97 milhões** de downloads mensais dos SDKs em mar/2026; em out/2026 o projeto fala em "quase meio bilhão" por mês.
- **41%** das organizações de software pesquisadas já têm MCP em produção limitada ou ampla — Stacklok, *State of MCP in Software 2026*, 300 líderes técnicos de grandes empresas, 3 setores.
  [Stacklok (PDF)](https://stacklok.com/wp-content/uploads/2026/01/State-of-MCP-in-Software-2026_FINAL.pdf)
- Segurança: Equixly (2025) encontrou **injeção de comando em 43%** dos servidores MCP testados. Bom para o slide de "não é só plugar".

## 9. Banco vetorial / RAG

- Retrieval híbrido (denso + esparso + full-text) chega a **+41,27%** de acurácia de recuperação vs. métodos isolados (framework NoLLMRAG, 2026).
- "RAG reduz alucinação em 70–90%" ⚠️ é número de vendor, sem fonte primária. Não colocar no slide.
- Achado útil e honesto: **a maior parte das falhas de RAG em empresa é falha de retrieval que *parece* alucinação do modelo** — e RAG pode *criar* alucinação ao trazer documento irrelevante que o modelo costura de forma plausível.
  [Open RAG Benchmark / discussão](https://www.dio.me/en/articles/vector-db-e-rag-em-2026-como-avaliar-com-rigor-ec2f993f07ea)
- Para banco vetorial, recall e latência não bastam: filtro por metadado, atualização frequente e concorrência decidem na prática.

## 10. Observabilidade de agentes — Langfuse, LangChain, Microsoft Foundry

- **Microsoft Foundry** (ex-Azure AI Foundry) organiza observabilidade em três pilares: **evaluation** (antes de produção), **tracing** (o que aconteceu numa execução), **monitoring** (comportamento ao longo do tempo). Evaluations, Monitoring e Tracing ficaram **GA** no Foundry Control Plane em mar/2026; tudo é publicado no Azure Monitor. Tracing GA para prompt e hosted agents; workflow e external agents em preview. Suporta LangChain, Semantic Kernel e OpenAI Agents SDK.
  [Microsoft Learn — Observability](https://learn.microsoft.com/azure/foundry/concepts/observability) · [Anúncio de GA](https://techcommunity.microsoft.com/t5/microsoft-foundry-blog/generally-available-evaluations-monitoring-and-tracing-in/ba-p/4502760)
- **Langfuse**: checagens determinísticas em código para tudo que é decidível, LLM-as-a-judge onde o julgamento é semântico, e fila de anotação humana para calibrar os dois (revisar discordâncias e casos de baixa confiança). O juiz precisa de modelo com structured output.
  [Langfuse — AI agent evaluation](https://langfuse.com/resources/engineering/ai-agent-evaluation) · [Model-based evals](https://langfuse.com/docs/scores/model-based-evals)
- **Arize**: evaluator em código para schema válido, exact match, regex, latência, contagem de tokens, nome da tool, campos obrigatórios; LLM judge para correção, fidelidade e adequação da chamada de tool. **Validar o juiz contra rótulos humanos antes de usá-lo como gate.**
  [Arize — agent evaluation LLM judge](https://arize.com/blog/agent-evaluation-llm-judge/)
- **O juiz não pode ser o mesmo modelo avaliado** — scoring circular.
- *Agent-as-a-Judge* (ICML 2025): agente que avalia a trajetória inteira de outro agente supera LLM-as-a-Judge e chega à confiabilidade do baseline humano no benchmark DevAI (código). ⚠️ um benchmark, domínio de código.
  [arXiv 2508.02994](https://arxiv.org/pdf/2508.02994)

## 11. Software tradicional vs agente de IA (tabela do slide)

| | Software tradicional | Agente de IA |
|---|---|---|
| Saída | determinística — mesma entrada, mesma saída | distribuição — mesma entrada, saídas diferentes |
| Teste | unitário, integração, e2e → passa/falha | eval → score (ex.: 1–5) sobre um dataset |
| Regressão | quebra o build, CI fica vermelho | **invisível**: build verde, qualidade caiu |
| Cobertura | % de linhas/branches executadas | % de **cenários** do dataset cobertos |
| Debug | stack trace | trace de execução: prompt, contexto, tool calls, tokens |
| Gate de deploy | testes verdes | score mínimo + ausência de regressão no golden set |
| Custo por execução | ~constante e previsível | varia com tokens, retry e caminho escolhido |

## 12. Personalização por horário (caso da empresa + exemplo Claude)

- Exemplo observável: a saudação do Claude muda conforme a hora do dia. É o caso mais barato de "o produto se ajusta ao contexto do usuário".
- **[PREENCHER]** dado da sua empresa: distribuição de uso por faixa horária, e o que mudou na mensagem/conversão depois do ajuste. Esse é o slide mais forte da palestra porque é dado primário seu — colocar número real, período e amostra.

## 13. Evento FIAP Rio — gêmeo digital

- **[PREENCHER]** nome do evento, data e o que foi demonstrado. Sem isso, falar como relato ("estive num evento na FIAP Rio sobre gêmeo digital") sem número.
