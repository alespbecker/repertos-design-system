# 4. Iconografia

O conjunto reúne 85 desenhos de 24 px e seis versões ópticas de 16 px. Os ícones se organizam por navegação, música e ensaio, reprodução, ações e estados. Os nomes em português e inglês constam do [inventário](../icons/catalog.json). Consulte o [catálogo visual](../catalog/index.html) pelo servidor local.

## Construção

Desenhe na prancheta 24 × 24, com margem visual usual de 2 px. Use traço de 2 px, pontas e junções arredondadas. Alinhe linhas horizontais e verticais a coordenadas inteiras em escala nativa. Revise diagonais e curvas pelo peso visual. Preencha silhuetas de transporte como Tocar, Pausar e Parar. Renderize em 24 px em ações principais e use as variantes 16 px para controles compactos existentes. Confira em 1× e 2×, nos dois temas e com ampliação.

| Conceito | Ícone | Distinção |
| --- | --- | --- |
| Áudio original | `audio` | Forma de onda única |
| Stems | `stems` | Faixas horizontais separadas |
| Mixer | `mixer` | Controles verticais de nível |
| Letra e cifra | `lyrics-chords` | Linhas de acordes e versos |
| Partitura | `notation` | Pauta e nota musical |
| Ensaio | `practice` | Superfície de prática com comando de reprodução |

## Implementação

Use o [sprite de 24 px](../icons/repertos-icons.svg) ou [sprite compacto](../icons/repertos-icons-16.svg), servidos na mesma origem. Use `currentColor`. Espelhe Voltar/Avançar de navegação em RTL quando necessário. Preserve a direção dos controles de transporte.

```html
<button type="button">
  <svg width="24" height="24" aria-hidden="true" focusable="false">
    <use href="/icons/repertos-icons.svg#r-practice"></use>
  </svg>
  Abrir ensaio
</button>
```

Quando houver somente ícone, dê nome acessível ao botão. Mantenha texto visível nas ações pouco conhecidas e combine forma, cor e rótulo em estados. A área de toque pertence ao botão. Para adicionar um desenho, atualize o inventário, gere o sprite e revise possíveis colisões de significado. Os mestres e o comando de exportação estão no [guia de uso](../README.md).
