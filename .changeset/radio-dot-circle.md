---
"@gabrielwasz/veo-ui": patch
---

fix(RadioGroup): círculo do radio virava oval no app consumidor. O `.veo-radio-group__dot`
é flex item dentro de `__control` (18px) e não declarava `flex-shrink: 0` nem
`box-sizing: border-box` — sem o reset de `globals.scss` a borda de 1.5px levava a caixa
a 21px, o flex esmagava só a largura e a altura sobrava. Agora o dot (e o miolo `::after`)
travam com `box-sizing: border-box`, `flex: 0 0` e `aspect-ratio: 1`, ficando redondo com
ou sem reset no consumidor.
