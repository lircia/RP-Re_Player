# 🎬 Re Player (RP)

**Biblioteca multimédia baseada em ligações, criada com Astro e Cloudflare Workers.**

## Sobre o projeto

O administrador monta ligações externas de vídeo, áudio e imagens sob o caminho virtual `/root`. Os visitantes percorrem a árvore e reproduzem os conteúdos no navegador. O projeto não monta diretamente um fornecedor de armazenamento e não precisa de servidor dedicado.

## Início rápido

Requisitos: Node.js 22 ou posterior e npm ou pnpm.

```sh
npm install
npm run local
```

O serviço local escuta por predefinição em `http://127.0.0.1:12067`; altere a porta com `RP_HTTP_PORT`. A palavra-passe predefinida do administrador é `masteradmin`; altere-a com `P` e entre em `/admin`. Para publicar no Cloudflare Workers, execute `npm run cf:deploy`.

## Funcionalidades e rotas

- Reprodução de vídeo, áudio e imagens; mounts virtuais sob `/root`.
- Legendas ASS com JASSUB/libass e letras LRC sincronizadas.
- 45 idiomas selecionáveis, cinco temas e análise de visitas.
- `/` é o leitor principal; `/<pasta>/...` abre diretamente a mídia ou pasta correspondente.
- As letras suportam cinco faixas LRC: principal, tradução, romanização e dois idiomas adicionais. A montagem de ficheiros já não é suportada.
- `/Tree/...` reproduz conteúdo de `/root/tree`; `/admin` gere mounts e definições.
- `/table` mostra atividade dos visitantes e exige a palavra-passe de administrador.
- `/302` fica disponível com `R302=1`; `/api/v1` gere mounts remotamente.

## API

A API fica ativa por predefinição; `V1=false` desativa-a. `API` contém chaves separadas por vírgulas, por exemplo `aress,oprt`. Se estiver vazio ou ausente, os pedidos recebem HTTP 502. A API permite listar, consultar, adicionar e eliminar registos de mounts. A eliminação remove o registo, não o ficheiro remoto. Consulte o [guia da API](API_pt.md).

## Cloudflare e armazenamento

`wrangler.toml` inclui a ligação D1 `D1`. Para outra conta, crie uma base D1 e configure também um espaço KV chamado `KV`. `DB=d1` é o valor predefinido; `DB=kv` usa KV para mounts e para o tema dos visitantes. Se nenhum estiver disponível, usa-se armazenamento em memória. As tabelas D1 de mounts, redirecionamentos, progresso de reprodução, eventos, definições e tema são criadas automaticamente.

## Variáveis de ambiente

`A`/`B`/`C` controlam o conteúdo introdutório e a duração. `N`/`PI`/`VA` definem nome, favicon e marca; `P` é a palavra-passe administrativa. `V1`/`API` controlam a API, `R302` os redirecionamentos e `T` o comportamento de redirecionamento de fornecedores cloud. `VP`/`AP` são imagens de fundo; `VPS`/`APS` controlam a opacidade. `WM` altera o tamanho das legendas Movi e `PBN` a transparência da barra de controlos. `DB`/`D1`/`KV` selecionam o armazenamento; `US`/`UI`/`UH`/`UD` configuram o Umami. `RP_HTTP_PORT` usa `12067` por predefinição. Os valores aceites estão no [README em inglês](README.en.md).

## Legendas e idiomas

Indique um URL HTTP(S) público para uma legenda ASS. Os MKV usam por predefinição a primeira faixa ASS incorporada; **H5 difficult playback** muda esse vídeo para Movi e permite escolher faixas incorporadas. O áudio aceita ficheiros LRC sincronizados; **Multilingual lyrics** oferece cinco URL LRC: letra principal, tradução, romanização e dois idiomas adicionais. O servidor encaminha pedidos de legendas e letras para evitar as restrições CORS comuns dos navegadores. O país ou o idioma do navegador podem escolher o idioma; línguas históricas e `lzh` requerem seleção manual.

## Estrutura e licença

O código da aplicação está em `src/`, os ficheiros estáticos em `public/` e os scripts em `scripts/`. O código original do Re Player usa a licença MIT; as dependências mantêm as respetivas licenças. Consulte os [avisos de terceiros](../THIRD-PARTY-NOTICES.md), o README [latino](../README.md), [inglês](README.en.md), [chinês](README.zh.md) e [japonês](README.ja.md).
