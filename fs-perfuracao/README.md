# FS Perfuração — site

Site da FS Perfuração (perfuração, limpeza, higienização e manutenção de poços artesianos), refeito a partir da cópia salva do site (`saveweb2zip`).

## Como abrir

Dê dois cliques em `index.html` ou publique a pasta inteira (`index.html` + `css/`, `fonts/`, `images/`, `js/`).

## Antes de publicar

- [ ] **WhatsApp:** abra `js/app.js` e, no bloco `CONFIG` do início, preencha `whatsapp` com DDI + DDD + número, só dígitos (ex.: `'5511999998888'`). Enquanto estiver vazio, os botões de orçamento levam à seção Contato e o botão "Falar no WhatsApp" aparece como indisponível.
- A mensagem que chega no WhatsApp também fica no `CONFIG` (`mensagem`).

## O que foi corrigido em relação ao zip

- A cópia salva não trazia `js/config.js` nem `js/surface.js`. Sem eles, nenhum script rodava: o menu não abria e o topo ficava desalinhado (botão "Orçamento" esticado). Agora tudo está num único `js/app.js`, que funciona tanto publicado quanto aberto direto do computador.
- Menu: no computador (acima de 1100 px) os links ficam no topo; no celular e no tablet abrem pelo botão de três linhas, com fundo escurecido, Esc para fechar e foco preso dentro do menu.
- O link ativo do menu agora acompanha a seção certa ao clicar e ao rolar (antes "Projetos" marcava "Serviços").
- "Por baixo da superfície": pontos 01/02/03 e abas Estrutura/Operação/Detalhes trocam o destaque da foto, o texto e a lupa (setas do teclado também funcionam).
- Galeria: o "ampliar foto" apontava para uma pasta `assets/fs/` que não existia; agora usa as fotos de `images/`.

## Imagens

Ficam em `images/`. Para trocar, substitua o arquivo mantendo o mesmo nome. `-mobile` são as versões usadas em telas até 1100 px.
