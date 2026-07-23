---
"@gabrielwasz/veo-ui": patch
---

fix(Button): `box-sizing: border-box` na base do `.veo-button`. Sem isto um botão renderizado como `<a>` (variante `href`) com `-block` herda `content-box` e soma padding + borda por cima de `width:100%`, estourando o container em ~42px — anchors não recebem o `border-box` que o UA dá aos `<button>`. O overflow horizontal dentro de um corpo scrollável (ex.: VeoModal) ainda gerava uma scrollbar espúria.
