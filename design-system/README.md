# Design System · 1.0.0

Use a [wiki](wiki/README.md) para decisões de produto, o [MIV](brand/README.md) para aplicações de marca e os [tokens](tokens/repertos.tokens.json) para integração. Os exemplos usam músicas e arquivos fictícios.

## Catálogo visual · Visual catalog

Clone ou baixe este repositório. Na raiz do repositório, execute:

```sh
node design-system/scripts/serve.mjs
```

Abra [http://127.0.0.1:4177](http://127.0.0.1:4177) para ver os exemplos de componentes, testar os temas e consultar os ícones a 16 e 24 px. O catálogo roda com Node.js 22 ou superior, sem instalação de dependências.

Clone or download this repository. Run the command above at its root and open the local address to try the component examples, switch themes and inspect the icons at 16 and 24 px.

## Verificação · Verification

```sh
node design-system/scripts/verify.mjs
node design-system/scripts/build-icons.mjs --individual
```

O comando de verificação testa contraste, consistência dos SVGs, tokens e links locais. O segundo exporta cada ícone de 24 px em `icons/individual/` para uso em ferramentas de design ou no código.
