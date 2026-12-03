# Minha Energia BA — PWA 2.0

## Execução local
Na pasta do projeto, execute `python -m http.server 8000` e abra http://localhost:8000. Testes: `node test.js`.

## Publicação gratuita
Crie um repositório público no GitHub, envie os arquivos desta pasta para a raiz, abra Settings > Pages, escolha Deploy from a branch, main / root e salve. Use o endereço HTTPS fornecido pelo GitHub. Android: Chrome > Instalar aplicativo. iPhone: Safari > Compartilhar > Adicionar à Tela de Início.

## Offline
O primeiro acesso requer conexão. O service worker armazena a interface e o motor. A instalação depende do navegador. Preferências ficam no dispositivo.

## Limitações do cálculo
Motor herdado do MVP: residencial B1 convencional Salvador, sem benefícios ou geração própria. Tarifas de referência 22/04/2026–21/04/2027; meses de transição exigem parâmetros manuais. Tributos, bandeira e TIP B4a exigem confirmação manual. Não há atualização automática nem validação fiscal com faturas reais. CBS/IBS e Tarifa Social não implementados. Consulte as fontes na interface. Não publique como calculadora fiscal definitiva.

## Atualização
Revise fontes oficiais e parâmetros em index.html; incremente CACHE em sw.js antes de publicar.

## Automação v3
O arquivo dados.json contém a bandeira verde confirmada para dezembro de 2026. O aplicativo carrega esse arquivo e preserva a substituição manual. O script atualizar.py consulta o catálogo CKAN oficial e importa bandeiras verdes com adicional zero; outras bandeiras permanecem pendentes até validação das unidades. Execute `python atualizar.py` com internet. O workflow diário requer repositório GitHub com Actions habilitado e permissão de escrita. Para publicar atualizações feitas por Actions, configure um fluxo de deploy Pages apropriado ou publique manualmente; commits feitos com GITHUB_TOKEN podem não disparar o deploy Pages. TE/TUSD continuam fixas no período previamente confirmado. Tributos e TIP continuam manuais. Não validado em rede real.

## V4 — dois modos
Selecione Convencional ou Energia solar. GD calcula saldo compensado e COSIP sobre consumo medido, não sobre saldo. Valores líquidos TE/TUSD/bandeira do regime GD são entradas manuais; não há cálculo automático do Fio B, benefícios ou disponibilidade GD. Confirme vigência do comunicado no ciclo. Tributos GD só são estimados se o usuário confirmar base uniforme; caso contrário permanecem pendentes. Não é uma validação fiscal. A rotina ANEEL anterior permanece sem teste de rede. Não foram realizados testes em celulares. Nenhum dado pessoal das faturas foi incluído.

## Versão 5.0 — incremental
Adiciona projeção local de lotes por ordem de expiração, sem novas entradas, com hipótese conservadora de indisponibilidade no mês de vencimento. Não movimenta créditos reais. Histórico observado de tributos em três competências; não é fonte universal. Tarifas históricas anteriores ao reajuste e posteriores são referências condicionais; ciclos de transição exigem entrada manual. O cálculo solar continua exigindo valores líquidos confirmados; Fio B oficial, COSIP completa, incidências especiais e automação em rede continuam pendentes. Não validado em navegador ou celular. Execute `node test.js` para os 16 cenários unitários.

## Versão 6
B4a oficial 0,48275 (REH 3578, 22/04/2026–21/04/2027). Seleção por mês integral, sem rateio. Fio B GD II = compensação × componente integral × percentual legal. Estimativa parcial até confirmação de disponibilidade e tributação. GD I/III continuam manuais. Faixas COSIP herdadas da v5, 101–200 pendente; vigência da mudança solar precisa confirmação. Não há validação independente do motor solar.

`python coletor.py` consulta o datastore ANEEL e grava candidatos Fio B para revisão. A consulta real não foi validada neste ambiente; filtros podem precisar de ajuste. Não publica candidatos automaticamente: confirmar base de aplicação, classe, unidade R$/MWh ou R$/kWh e vigência antes de acrescentar registro `campo: fio` em dados.json (valor em R$/kWh). O workflow anterior atualiza apenas bandeiras verdes; não automatiza tributos ou todas as tarifas. A COSIP é condicional e as faixas herdadas precisam revisão. Não usar como conferência fiscal definitiva.

## Versão 7.0 — revisão de segurança tarifária
- Coletor Fio B integrado à rotina diária; aceita apenas classificação residencial B1 convencional, tarifa de aplicação e unidade explícita. Falha fechada em caso de ambiguidade. A consulta real não pôde ser executada neste ambiente (DNS indisponível); os filtros podem exigir adaptação aos valores reais do catálogo.
- COSIP: Lei 9.823/2024 (3,22%) e Decreto 39.755/2025 (4,88%) divergem para 101–200 kWh. A faixa permanece pendente. Fonte: https://www2.sefaz.salvador.ba.gov.br/storage/9751/11.-Anexo-XI---Tabela-de-Receita-X---COSIP---9.823.2024---2026.pdf e https://www2.sefaz.salvador.ba.gov.br/storage/9555/Dec-n%C2%BA-32.120-2020-COSIP-ALT-DEC-n%C2%BA-39.755.2025-e-41.036.2025.pdf
- COSIP solar exige confirmação da regra no ciclo; removida a presunção de vigência em novembro. Removidos fallbacks tarifários sem registro de vigência.
- Ainda pendentes: PIS/COFINS automáticos, bandeiras não verdes, rateio de ciclo, regras completas GD e tarifa social, CBS/IBS, validação independente e publicação. Não é versão definitiva de produção.
- Teste local: `node test.js`; `python3 -m http.server 8000` e abrir http://localhost:8000. Publicação: GitHub Pages via workflow de implantação que use o JSON atualizado; commits do GITHUB_TOKEN não disparam automaticamente publicação Pages por branch. Configure implantação explícita ou publique manualmente. 

## Versão 8.0
Remove colunas de comparação por item e apresenta resumo de consumo, tributos, demais cobranças e total. Seleciona alíquotas observadas em faturas da Coelba por competência; se ausentes, usa a última competência anterior como estimativa explicitamente identificada, inclusive ICMS. Não há coletor mensal oficial de PIS/COFINS validado. O atualizador ANEEL mantém o histórico tributário. A incidência solar permanece condicional. Não usar como valor oficial de cobrança.

## Versão 9.0
Remove da interface conferência da conta real, exportação PDF/CSV e gestão de lotes solares. Mantém cálculo solar, tributos e fontes. Motor e dados tarifários inalterados. O módulo de créditos permanece apenas como código legado e testes, sem uso pela interface.

## Versão 10.0
Seção final de simulação particular: 60% de TE + TUSD, mais as demais linhas integrais, com descontos negativos. Não recalcula tributos nem representa regra oficial GD II. Valores pendentes não são tratados como zero. Mantém as limitações da versão anterior.
