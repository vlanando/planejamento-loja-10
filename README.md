# PLANEJAMENTO LOJA 10

Aplicativo web independente para organizar tarefas e responsabilidades de uma equipe. Desenvolvido com HTML, CSS e JavaScript puro, pronto para GitHub Pages.

## Funcionalidades

- Quadro Kanban com A fazer, Em andamento, Em revisão e Concluído.
- Cadastro, edição e exclusão de tarefas e funcionários.
- Atribuição de tarefas por funcionário.
- Pesquisa e filtros por responsável, prioridade e status.
- Histórico de tarefas concluídas.
- Geração de mensagem para WhatsApp e cópia do texto.
- Salvamento automático no armazenamento local do navegador.
- Exportação e importação de backup em JSON.
- Layout responsivo para computador, tablet e celular.

## Publicar gratuitamente pelo GitHub Pages

1. Entre em https://github.com e crie um repositório novo. Exemplo: `planejamento-loja-10`.
2. Deixe o repositório público (ou configure Pages conforme as permissões disponíveis na sua conta).
3. Na página do repositório, clique em **Add file → Upload files**.
4. Envie os arquivos `index.html`, `styles.css`, `app.js` e `README.md` que estão nesta pasta. Envie os arquivos diretamente para a raiz do repositório.
5. Clique em **Commit changes**.
6. Abra **Settings → Pages**.
7. Em **Build and deployment**, escolha **Deploy from a branch**.
8. Em **Branch**, selecione `main` e a pasta `/ (root)`, depois clique em **Save**.
9. Aguarde a publicação. O endereço normalmente será `https://SEU-USUARIO.github.io/planejamento-loja-10/`.

## Armazenamento e limites

Os dados são salvos automaticamente no `localStorage` do navegador e dispositivo em que o app está aberto. Não há login, servidor ou sincronização entre computadores nesta versão. Os dados podem ser apagados se os dados do site/navegador forem limpos, se o usuário trocar de navegador ou dispositivo, ou em algumas situações de navegação privada. Por isso, exporte backups JSON regularmente e guarde-os em local seguro.

Para levar os dados a outro computador, exporte o backup no primeiro dispositivo e use o botão de importar backup no segundo. A importação substitui os dados existentes naquele navegador.

## WhatsApp

O botão abre o WhatsApp (ou WhatsApp Web, conforme o dispositivo) com o texto preenchido. O envio precisa ser confirmado pelo usuário dentro do WhatsApp. O aplicativo não envia mensagens automaticamente.

## Estrutura

- `index.html`: estrutura e conteúdo.
- `styles.css`: identidade visual e responsividade.
- `app.js`: regras, armazenamento e interações.
- `README.md`: este guia.

## Próxima evolução

A estrutura pode receber uma camada de sincronização online no futuro, por exemplo com Supabase. Isso exigirá autenticação e regras de acesso para proteger os dados da equipe.
