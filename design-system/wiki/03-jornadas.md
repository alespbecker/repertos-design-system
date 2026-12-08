# 3. Jornadas, inclusão e conteúdo

## Preparar o primeiro repertório

| Etapa | Necessidade | Decisão de UX | Sinal de êxito |
| --- | --- | --- | --- |
| Entender | Saber o que a ferramenta faz | Explique o resultado em uma frase e dê acesso a um exemplo identificado. | A pessoa identifica como começar sem consultar ajuda. |
| Importar | Inserir playlist ou arquivo permitido | Explicite formatos, alternativa local, progresso e possibilidade de corrigir entradas. | Primeira música localizável no repertório. |
| Preparar | Entender o que foi gerado | Mostre status por etapa. Aceite progresso parcial e dê ação de retomada a cada falha. | Áudio acessível ou próximo passo claro. |
| Revisar | Confiar nas letras, cifras e dados | Mostre o que exige revisão e onde. Mantenha original e edição distinguíveis. | Música marcada como pronta para ensaio após revisão. |
| Ensaiar | Ler e ouvir rapidamente | Inicie com controles essenciais. Use letra/cifra ampliável, seções úteis e opção de retorno à música. | Pessoa encontra o trecho e altera velocidade sem ajuda. |
| Compartilhar | Controlar acesso ao material | Mostre público, escopo do link e eventual validade antes de emitir. Deixe a revogação localizável. | Dono e destinatário entendem o acesso concedido. |

### Aprendizagem dentro do produto

Mostre uma ação de cada vez na primeira experiência. Ofereça exemplos identificados e instruções curtas junto ao controle. Em escolha avançada, descreva a consequência com um resultado concreto. Dê uma saída de qualquer introdução e mantenha ajuda disponível para retorno. Para estudos, apoie repetição por trechos, pausa e velocidade ajustável. Representações visuais informativas precisam de equivalentes textuais.

### Conversão responsável

O evento de ativação é abrir uma primeira música com material utilizável ou um próximo passo de revisão explícito. Avalie tempo até essa ativação, sucesso na importação, retorno ao ensaio e abandono por etapa. Para pesquisa formativa, observe músicos iniciantes e experientes em desktop e celular, com e sem tecnologias assistivas. Instrumentação, quando aprovada, deve usar contagens e resultados agregados. Use consentimento quando aplicável e preserve títulos, trechos de letras e links pessoais fora da telemetria de produto.

### Voz e microcopy

| Caso | Exemplo |
| --- | --- |
| Vazio | “Adicione uma música para começar este repertório.” |
| Processando | “Separando as faixas. Você já pode revisar os dados da música.” |
| Erro recuperável | “O arquivo não abriu. Escolha outro arquivo ou tente baixar novamente.” |
| Revisão | “Revise as cifras da ponte.” |
| Ação destrutiva | “Remover ‘Voz.wav’ desta música?” |
| Sem internet | “Sem conexão. Abra um arquivo já disponível neste dispositivo.” |

Use “arquivo”, “letra”, “cifra”, “partitura” e “stem” de forma consistente. Explique “stem” como faixa separada no primeiro contato. Separe texto do dado e mantenha chaves de tradução estáveis. Use `Intl` para datas e números, plurais com revisão local, `lang` para idioma e propriedades lógicas para direção. Teste português e inglês, expansão de 40% em rótulos e uma variante RTL quando houver tradução RTL. Preserve título, nome de artista e grafia da fonte. Mantenha direções de transporte de mídia consistentes com convenções do player.
