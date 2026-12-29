# Leitor de Livros

Aplicativo que lê livros em PDF em voz alta, com voz humana, destacando a
frase que está sendo falada.

## Como usar

1. Abra o link do aplicativo.
2. Toque em **Escolher o PDF** e coloque o livro.
3. Aperte o play grandão e ouça. Dá pra pausar, continuar de onde parou,
   mudar a velocidade e escolher a voz em **Voz**.

Os livros ficam guardados no navegador de quem usa, junto com o ponto
onde a leitura parou.

## Publicar o link (com a Francisca abrindo no Chrome)

A voz da Francisca (e do Antonio e da Thalita) é do serviço de leitura
da Microsoft, que só aceita conexão se apresentando como navegador Edge.
O Chrome não deixa a página trocar isso, então **só com arquivo parado
(GitHub Pages) a Francisca não abre no Chrome** — lá quem lê no Chrome
são outras vozes humanas de verdade, femininas e masculina (Marina,
Júlia e Rafael, dá pra escolher em **Voz**), e no navegador Edge lê a
Francisca.

Pra Francisca abrir em qualquer navegador, o link precisa do relayzinho
que já vai nesta pasta (`api/tts.mjs`). Com ele abrem **18 vozes humanas**
pra escolher (8 femininas e 10 masculinas; as recomendadas são as
brasileiras Francisca, Thalita e Antonio). Publicando na **Vercel** (grátis):

1. Suba todos os arquivos desta pasta pra raiz de um repositório no GitHub.
2. Entre em vercel.com com a conta do GitHub → **Add New → Project** →
   importe esse repositório → **Deploy** (não precisa mudar nada).
3. O link que a Vercel mostrar é o link do leitor, com as 18 vozes
   humanas funcionando no Chrome, no Edge e no celular.

Na **Netlify** também funciona: importe o mesmo repositório e publique
(o `netlify.toml` desta pasta já deixa tudo certo). Na **Cloudflare
Pages** também: importe o repositório e publique (a pasta `functions/`
desta exportação já deixa o relay pronto).

No **GitHub Pages** continua funcionando igual, só que no Chrome as
vozes são Marina, Júlia e Rafael (o app mostra isso na tela, sem
prometer Francisca):
**Settings → Pages → Source: Deploy from a branch → main / (root)**.

## Voz

A voz padrão já é humana e lê com calma, com respiro entre as frases
(precisa de internet). Em **Voz** dá pra ouvir e escolher entre voz
feminina e masculina. Sem internet, cai pra voz do aparelho e volta pra
humana sozinha quando a conexão volta. Se o aparelho não tiver voz em
português instalada:

- **Android:** Configurações → Acessibilidade → Saída de texto para voz →
  instalar português.
- **iPhone:** Ajustes → Acessibilidade → Conteúdo Falado → Vozes → Português.
- **Windows:** Configurações → Hora e idioma → Fala → adicionar português.
