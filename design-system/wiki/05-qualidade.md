# 5. Validação, acessibilidade e manutenção

## Critérios de aceitação

A referência para interfaces Web é WCAG 2.2 nível AA. Uma verificação de tokens, componentes ou protótipo cobre apenas a superfície testada. A auditoria de conformidade fica vinculada às telas e fluxos efetivamente lançados.

| Teste | Resultado esperado |
| --- | --- |
| Teclado | Ordem previsível, foco perceptível e desobstruído. A tarefa funciona sem arraste. |
| Leitor de tela | Nome, papel, estado, valor e mensagens são compreensíveis. As abas anunciam seleção e painel. |
| Contraste | Texto comum ≥ 4,5:1; texto grande ≥ 3:1; indicadores e contornos necessários ≥ 3:1 contra o fundo adjacente. |
| Zoom e texto | A 200% de texto e 400% de zoom a tarefa principal continua alcançável. Teste a 320 px CSS e com espaçamento de texto personalizado. |
| Ponteiro | Alvos de 44 px como padrão do produto; avalie o mínimo WCAG de 24 px e suas exceções. |
| Preferências | Temas claro/escuro, cores forçadas, movimento reduzido e preferência de idioma. |
| Feedback | Formulários preservam dados, erros sugerem correção e alterações importantes são anunciadas sem interromper o ensaio. |
| Áudio e leitura | Pausa acessível, posição informada em texto, controles por faixa identificados e leitura de material em ordem lógica. |

Execute `node design-system/scripts/verify.mjs` e abra o catálogo. Revise o app com teclado, NVDA no Windows ou VoiceOver no macOS/iOS, e pelo menos um navegador móvel. Registre versão, tela, idioma, viewport, passos, resultado e evidências. Priorize os fluxos Importar → Preparar → Revisar → Ensaiar → Compartilhar.

## Adoção e versão

Aplique os tokens semânticos em um fluxo por vez e compare resultados antes da migração seguinte. Mapeie componentes existentes para os padrões da wiki. Em revisão, inclua tema claro/escuro, dispositivo estreito, estado vazio, ocupado, erro e indisponível. Mantenha um changelog ao publicar versões seguintes. Corrija erros em patch, adicione opções compatíveis em minor e reserve major para remoções ou mudanças incompatíveis. Preserve o identificador de ícones existentes ou publique migração explícita.

[WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [ARIA APG](https://www.w3.org/WAI/ARIA/apg/)
