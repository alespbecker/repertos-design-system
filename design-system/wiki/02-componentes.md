# 2. Componentes

Use elementos HTML nativos sempre que possível. Para padrões interativos, combine semântica, foco e contrato de teclado. Mantenha nomes e estados no mesmo ponto da interface.

| Componente | Estrutura e ação | Estados e teclado |
| --- | --- | --- |
| Botão | Verbo + objeto quando houver ambiguidade. Uma ação primária por grupo. Área-alvo de 44 × 44 px por padrão. | Repouso, hover, foco, pressionado, indisponível, ocupado. Enter/Espaço. Em processamento mantenha dimensões e informe o que está em andamento. |
| Link | Navega ou abre um recurso. Use texto descritivo. Marque o destino atual com `aria-current`. | Enter. Links no texto têm sublinhado. Indique antes de abrir em outra aba quando a mudança surpreender. |
| Ícone acionável | Botão com nome acessível específico. Mantenha rótulo visível em ação nova, crítica ou de baixo reconhecimento. | Mesmo contrato do botão. Tooltip complementar em foco/hover e dispensável com Esc, se houver. |
| Abas | Dentro da música, use Visão geral, Áudio, Stems, Letra e cifra, Notas e Arquivos. Partitura é uma vista especializada conforme disponibilidade. | Tab entra na seleção. Setas trocam foco, Home/End vão ao primeiro/último, Enter/Espaço ativam na ativação manual. Associe `aria-controls` e `aria-labelledby`. |
| Campo | Rótulo persistente, dica perto do campo, erro específico ligado ao controle. Indique requisito antes do envio. | Tab segue ordem visual. `aria-invalid` no erro. Evite apagar valor após falha. |
| Aviso | Ícone, mensagem e próxima ação quando houver reparo. Use estado visível também quando a informação aparece em tempo real. | Status discreto com `role=status` em mudanças normais. Anúncio urgente para falha que impede a ação principal. |
| Menu de ações | Reserve para ações secundárias de música e arquivos. Linguagem consistente com o conteúdo. | Foco inicial previsível, setas, Enter e Esc. Devolva o foco ao gatilho. |
| Diálogo | Título, efeito da ação, cancelar e confirmar. Abra somente quando a decisão precisar interromper o fluxo. | Foco inicial útil. Confine Tab. Feche com Esc quando seguro e devolva foco ao gatilho. |
| Cartão | Título identifica agrupamento. Linhas internas organizam informação sem aparência de botão quando estática. | Se houver ação, associe a um link ou botão específico. |
| Tabela/lista | Cabeçalhos semânticos, nome primeiro e ações no fim. Mostre tamanho e tipo sem suprimir o nome acessível. | Reordenação também por teclado e botões. Atualização anuncia a posição. Ordenação declara direção. |
| Progresso | Mostre quantidade e total quando medíveis ou rótulo indeterminado. | Atualize a região anunciada em marcos relevantes. Evite anunciar cada percentual. |
| Barra de áudio | Controle de reprodução, tempo atual/total e barra com nome acessível. Mostre controles por faixa no mixer. | Setas no slider. Pausa imediata. Posicionamento também sem arraste. Rótulo inclui a faixa em Mudo e Solo. |
| Editor de ensaio | Mantenha letra, cifras, seções e barra de transposição em ordem legível. Preserve a distinção entre tom exibido e tom de origem. | Todo controle acessível por teclado. Indique mudança pendente, salvando, salvo e falha. Preserve rascunho. |

## Densidade

Use linhas de 48–56 px no catálogo de desktop. Em celular ou em palco, prefira 52–60 px e área de toque confortável. Ícones de 16–24 px ficam centralizados na área do botão. O toque mínimo de 44 px é o padrão RepertOS. Onde houver uma exceção em edição densa, documente alternativa, espaçamento e conformidade com o critério 2.5.8.

## Casos de referência

- **Visão geral:** alertas acionáveis, etapas, estrutura e dados da música. Em telas estreitas preserve a ordem do trabalho.
- **Áudio e stems:** mantenha reprodução evidente. Distinga áudio original, faixa derivada e arquivo indisponível. Mostre visualização derivada de áudio com indicação de origem. Identifique uma forma de onda decorativa ou ilustrativa como tal.
- **Letra e cifra:** acorde acima do verso, seção com texto, quantidade de compassos, controles de exibição e exportação em grupos próprios. Use a mesma ordem no DOM e na tela.
- **Notas e arquivos:** autor e data claros. Ofereça revisão de alterações e uma ação nomeada para abrir, baixar, substituir ou remover.

[W3C — ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/)
