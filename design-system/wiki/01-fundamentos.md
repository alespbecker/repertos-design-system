# 1. Fundamentos

## Princípios

1. **Mostre o próximo passo.** Use um verbo observável como “Importar músicas”, “Revisar cifra” ou “Abrir ensaio”.
2. **Preserve o contexto.** Mantenha nome da música, repertório e posição do áudio reconhecíveis ao alternar a tela.
3. **Dê controle durante o ensaio.** Permita pausar, voltar, reduzir velocidade e ampliar a leitura com ações previsíveis.
4. **Dê explicações no ponto de uso.** Revele informações avançadas quando ajudarem a tarefa. Rótulos curtos e estados honestos vêm primeiro.

## Cor

| Papel | Claro | Escuro | Regra |
| --- | --- | --- | --- |
| Canvas | `#F7F7F5` | `#141413` | Fundo contínuo. |
| Panel | `#FFFFFF` | `#1F1F1E` | Listas e cartões. |
| Ink | `#1C1C1A` | `#EEEEEA` | Título, texto de leitura e controles. |
| Muted | `#62625B` | `#A4A49E` | Metadados que a pessoa precisa ler. |
| Accent | `#3552CF` | `#8FA2F2` | Fundo da ação primária. Combine com `onAccent`. |
| Accent text | `#2F49B8` | `#B1BFFF` | Links, cifras e seleção, acompanhado por texto ou forma. |
| Control | `#7B7B72` | `#75756D` | Contorno indispensável para reconhecer o controle. |
| Rule | `#DEDED8` | `#363632` | Linha decorativa. |
| Focus | `#3552CF` | `#A8B6FA` | Contorno de 2 px com separação de 3 px em superfície neutra. |

Os estados usam pares próprios de fundo e texto. Aplique ícone e rótulo (“Pronto”, “Processando”, “Revisar”, “Falhou”). A forma de onda usa cor de dados. A posição de reprodução também aparece como texto e valor da barra. Consulte os [pares verificados](../tokens/contrast.md). Preserve contraste durante hover, edição, foco e seleção.

## Tipografia

Use o stack de sistema presente no produto. Prefira UI proporcional para texto e monoespaçada com números tabulares para acordes, duração, tamanho e BPM. Use `rem`, pesos 400–600 e alturas relativas. Itálico e maiúsculas são recursos pontuais. Navegação e instrução devem manter a caixa natural do idioma.

| Papel | Medida de referência | Uso |
| --- | --- | --- |
| Display | 44/52, 600 | Abertura e comunicação de marca |
| Página | 32/40, 600 | Nome da música ou do repertório |
| Título | 24/32, 600 | Cabeçalho de conteúdo |
| Seção | 18/24, 600 | Visão geral, Arquivos, Notas |
| Ensaio | 18/28, 500 | Letra e cifra com tamanho ajustável |
| Corpo | 15/22, 400 | Texto geral |
| Rótulo | 14/20, 600 | Abas, botões e campos |
| Legenda | 13/18, 400 | Metadados e ajuda |
| Monoespaçado | 13/20, 500 | Cifras, compassos e dados temporais |

Textos de leitura longa usam cerca de 45–75 caracteres por linha. Permita nomes longos e caracteres de qualquer alfabeto. Use o tipo musical específico apenas nos símbolos que exigem notação. Mantenha uma representação textual equivalente onde a notação for necessária.

## Espaçamento e forma

Trabalhe em múltiplos de 4 px. Use 2 px para correção ótica, 4–8 px entre ícone e rótulo, 12–16 px dentro dos grupos, 16–24 px nas bordas de cartões e 32–48 px entre seções principais. Bordas de 1 px, raios 6/8 para controles, 12 para painéis, 16 para sobreposições e pílula para estado. Use sombra apenas em superfícies sobrepostas. Preserve texto, seleção e foco em `forced-colors`.

| Largura | Disposição recomendada |
| --- | --- |
| 320–639 px | Uma coluna, margem de 16 px e navegação recolhível. Abra a coluna auxiliar em sequência. |
| 640–1023 px | Margem de 24 px e uma coluna principal. Use duas apenas quando ambas preservarem largura legível. |
| 1024–1279 px | Navegação lateral de 220 px quando houver espaço, margens de 32 px e área auxiliar de 230–280 px. |
| A partir de 1280 px | Margem de 40 px, painel auxiliar de até 300 px, conteúdo total até 1440 px. |

Use 760 px para arquivos e notas, 900 px para áudio e 1100 px para stems. Quebre nomes, metadados e controles sem mudar a ordem semântica. A leitura com zoom de 400% deve permitir executar a tarefa principal. Em partitura e tabelas genuinamente bidimensionais, limite a rolagem à região necessária e identifique-a.

## Movimento

Use 120 ms para respostas de estado e até 200 ms para entrada de painéis, com transição de opacidade ou deslocamento curto. Atenda a `prefers-reduced-motion` e mantenha resposta visível. Evite autoplay, rolagem automática e movimento do cursor de leitura sem controle explícito.
