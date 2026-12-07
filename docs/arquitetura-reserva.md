# Navegação pública e autenticação na reserva

## Princípio
O visitante explora tudo sem conta. Login/cadastro só são pedidos quando ele decide **confirmar uma reserva/compra**.

Livre, sem login: landing, categorias, busca, estabelecimentos, profissionais, fotos, preço normal e promocional, horários disponíveis, localização, avaliações, informações e comodidades do estabelecimento, escolha de serviço e de horário.

## Estado atual (Fase 1)
- `/explorar` é pública (`src/pages/explore/ExplorePage.tsx`), aceita `?q=` e `?categoria=`. Ainda não exibe ofertas — nenhuma oferta fictícia é mostrada.
- `/cliente/buscar` (endereço antigo) redireciona para `/explorar` preservando os parâmetros.
- `RequireAuth` protege apenas `/cliente/*` e `/profissional/*` e já envia `?redirect=<rota original>` ao login.
- `AuthProvider` é o ponto único de integração (hoje todo visitante é anônimo).

## Fluxo previsto (implementar nas Fases 2/3, não antes)
1. Visitante escolhe oferta → profissional → serviço → horário.
2. Ao clicar em reservar, o app grava a **intenção de reserva** (serviço, profissional, estabelecimento, horário, preço exibido, quantidade, etapa) — ex.: `sessionStorage` + parâmetro na URL.
3. Se não houver sessão, abre login/cadastro com `redirect` para a etapa de checkout.
4. Após autenticar, volta à mesma oferta/horário e continua o checkout, sem refazer a busca.
5. O backend **revalida** disponibilidade e preço (nunca confia no valor guardado no navegador), reserva o horário de forma atômica e só confirma o pagamento por webhook do provedor.

## Cadastro
Dois perfis separados: Cliente e Profissional. O profissional escolhe PF (CPF) ou PJ (CNPJ) — modalidades distintas. Comodidades (café, Wi-Fi, estacionamento…) pertencem ao estabelecimento e não são ofertas.
