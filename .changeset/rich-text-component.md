---
"@gabrielwasz/veo-ui": minor
---

**`VeoRichText`** — editor WYSIWYG genérico cujo `tools[]` monta o **schema** do
ProseMirror, não só a barra: uma ferramenta ausente não pode ser produzida nem
digitando, nem colando. Rótulos vêm do bundle de locale (`richText.*`).

Não é um sanitizador de segurança — é conveniência de edição. Quem persiste o
HTML continua responsável por sanitizar no servidor.

**Peers opcionais a instalar** (nenhum deles vem junto com outro):

```bash
npm install @tiptap/vue-3 @tiptap/starter-kit @tiptap/extensions @tiptap/html
# + @tiptap/extension-table   se usar a ferramenta `table`
# + @tiptap/extension-image   se usar a ferramenta `image`
```

`@tiptap/html` é exigido mesmo sem `table`/`image`: é ele que compara o HTML com
o schema.

Notas de comportamento:

- Ao ir do modo código para o modo visual, o componente emite
  `conversionWarning` com as tags perdidas **e** emite `update:modelValue` com o
  HTML já conformado ao schema. Na montagem o valor NÃO é reescrito — entrar no
  modo visual é escolha avisada do usuário; montar não é.
- Mudar `tools` depois de montado recria o editor com o schema novo e reprocessa
  o conteúdo atual por ele: o que não couber no schema novo **sai** (com perda,
  sem aviso — o aviso é só do modo código→visual). Religar uma ferramenta
  removida não traz de volta o que já foi achatado; no modo código o buffer não
  é tocado até o usuário ir ao visual.
- `link` e `image` existem no schema mas não têm botão nesta versão: sobrevivem a
  colagem e à ida e volta pelo modo código, não há como criá-los pela UI.
