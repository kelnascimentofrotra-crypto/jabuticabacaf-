# Vacancy — FASE 3: painéis + segurança da plataforma

> **Não iniciar** antes da conclusão e validação das Fases 1 e 2 **e** da autorização expressa do fundador (ver `roadmap.md`).
> Especificação registrada a pedido do fundador em 2026-12-07.

## Objetivo
Transformar o projeto em plataforma funcional, segura e escalável, com três áreas:
1. Painel do cliente. 2. Painel do profissional/fornecedor. 3. Painel administrativo da Vacancy.
Prioridade: proteger dados, contas, agendas, agendamentos e operações financeiras.

## 1. Regras inegociáveis
- Analisar a estrutura existente (frontend, backend, banco, auth, APIs, integrações) antes de codar.
- Preservar a landing page; não substituir o que funciona; não criar outro projeto; não duplicar funcionalidades.
- Nenhuma alteração destrutiva no banco sem autorização. Nenhum dado fictício apresentado como real.
- Nada importante apenas visual; nada "concluído" sem teste real. Documentar qualquer mudança de arquitetura.

## 2. Painel do cliente
Cadastro e login; recuperação de senha; edição de dados; histórico e próximos agendamentos; cancelamento conforme regras; comprovantes; código/QR Code de confirmação; avaliações; favoritos; notificações; exclusão/encerramento de conta.
Navegação pública (categorias, serviços, profissionais, preços, horários) continua sem login; cadastro só na reserva ou operação que exija identificação.

## 3. Painel do profissional (CPF ou CNPJ)
Cadastro/autenticação; perfil profissional ou empresarial; foto e logomarca; equipe; serviços (descrição, duração, preço normal e promocional); fotos de serviços e profissionais; informações do estabelecimento; comodidades (café, cappuccino, chás, bebidas etc.); horários disponíveis; agenda; histórico; cancelamentos; recebimentos; repasses; avaliações; notificações de reservas; configurações. Controle total do profissional sobre horários, serviços, descontos e disponibilidade.

## 4. Proteção total da agenda (requisito crítico)
**4.1 Isolamento** — cada profissional acessa só a própria agenda; cliente não vê agenda interna; trocar ID em URL/requisição não dá acesso a outra conta; nunca confiar só no frontend.
**4.2 Disponibilidade pública** — pode mostrar: serviço, profissional (se autorizado), preço promocional, horários liberados, informações públicas do estabelecimento. Nunca: agenda completa, compromissos particulares, dados de outros clientes, motivos de bloqueio, anotações internas, finanças privadas, histórico completo.
**4.3 Alterações** — só o dono da agenda ou admin com permissão específica cria/bloqueia horários, altera disponibilidade, cancela, edita dados internos. Tudo validado no backend.
**4.4 Concorrência** — impedir reserva dupla: confirmação atômica no banco (transação, restrição de unicidade ou equivalente).

## 5. Segurança e autenticação
Hash seguro de senhas (nunca texto puro); sessões protegidas com expiração/renovação; recuperação por token temporário; verificação de e-mail; limite de tentativas de login; rate limiting em endpoints sensíveis; validação no frontend e backend; proteção contra SQL Injection, XSS e CSRF (quando aplicável); controle de acesso por função/permissão; encerramento de sessões; proteção de dados sensíveis. Autorização sempre confirmada no servidor.

## 6. Banco de dados e isolamento
Se Supabase: RLS em todas as tabelas com dados privados; políticas específicas para cliente, profissional e admin; isolamento entre profissionais e contas; bloqueio de leitura/alteração indevida e de anônimos. Revisar e testar cada política. `service_role` nunca no frontend. Usuário nunca escolhe o próprio nível de acesso; permissões atribuídas no backend.

## 7. Painel administrativo
Área independente e protegida (permissões próprias, não só condição visual): clientes, profissionais, verificação de cadastros, categorias, serviços, denúncias, reclamações, agendamentos, pagamentos, comissões, repasses, suspensão de contas, indicadores.

## 8. Proteção financeira
Comissão de **20%** Vacancy / **80%** profissional. Registrar transações: reserva, valor total, comissão, líquido do profissional, status do pagamento e do repasse, histórico, reembolsos, cancelamentos. Cálculos só no backend; nunca confiar em valores do frontend. Pagamento confirmado por webhook autenticado do provedor, com proteção contra processamento duplicado.

## 9. Logs e monitoramento
Registrar: logins e tentativas; alterações de dados sensíveis; mudanças de agenda; cancelamentos; alterações financeiras; mudanças de permissão; ações administrativas. Não registrar senhas, tokens ou dados sensíveis desnecessários. Preparar detecção de comportamento suspeito.

## 10. Testes obrigatórios de segurança (no backend, não só pela interface)
1. Cliente acessando agenda privada de profissional. 2. Profissional acessando agenda de outro. 3. Cliente editando preço pelo navegador. 4. Troca de ID de conta na URL. 5. Anônimo no painel profissional. 6. Cliente no painel admin. 7. Profissional em funções admin. 8. Reserva dupla do mesmo horário. 9. Alterar agendamento de outra pessoa. 10. Dados privados direto pela API. 11. Manipular valores de pagamento. 12. Sessão expirada.
Corrigir vulnerabilidades e repetir os testes.

## 11. Desempenho e experiência
Interface moderna, responsiva, rápida, intuitiva; feedback, estados de carregamento, erros claros, acessibilidade; identidade visual preservada.

## 12. Etapas
1 Auditoria · 2 Autenticação e permissões · 3 Banco e políticas · 4 Painel profissional · 5 Painel cliente · 6 Agendamentos e disponibilidade · 7 Pagamentos e repasses · 8 Painel admin · 9 Testes funcionais e de segurança · 10 Auditoria final e preparação para lançamento.
Não avançar com problemas críticos ou falhas de autorização pendentes.

## 13. Relatório final obrigatório
Arquitetura; funcionalidades; tabelas; políticas RLS; regras de autorização; proteções; testes executados; vulnerabilidades encontradas e corrigidas; pendências; custos adicionais de infraestrutura; recomendações pré-lançamento. Não declarar a plataforma "segura" só porque testes básicos passaram; separar o que foi testado do que exige auditoria especializada.
