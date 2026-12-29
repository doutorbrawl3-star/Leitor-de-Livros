# Leitor de Livros

Aplicativo que lê livros em PDF em voz alta, com voz boa de verdade,
destacando a frase que está sendo falada.

## Como usar

1. Abra o link do aplicativo.
2. Toque em **Escolher o PDF** e coloque o livro.
3. Aperte o play grandão e ouça. Dá pra pausar, continuar de onde parou,
   mudar a velocidade e escolher a voz em **Voz**.

Os livros ficam guardados no navegador de quem usa, junto com o ponto
onde a leitura parou.

## Voz no Chrome (link do GitHub Pages)

No Chrome quem lê são **10 vozes boas** (5 femininas e 5 masculinas,
pronúncia brasileira) que rodam dentro do próprio navegador. Na
primeira vez a voz baixa uma vez só (uns 96 MB, com porcentagem na
tela) e fica guardada no navegador; depois começa na hora, sem
depender de servidor de ninguém. Em **Voz** dá pra ouvir cada uma e
escolher a melhor. Não tem voz de máquina e não tem voz que só abre em
outro navegador aparecendo na lista.

## Publicar com as 15 vozes da Microsoft no Chrome (opcional)

As 15 vozes neurais da Microsoft (Francisca, Antonio, Thalita e outras)
só aceitam conexão se apresentando como navegador Edge, então no link
parado do GitHub Pages elas não abrem no Chrome — lá quem lê são as 10
vozes boas acima, e no navegador Edge leem as 15. Pra as 15 abrirem em
qualquer navegador, o link precisa do relayzinho que já vai nesta
pasta (`api/tts.mjs`). Publicando na **Vercel** (grátis):

1. Suba todos os arquivos desta pasta pra raiz de um repositório no GitHub.
2. Entre em vercel.com com a conta do GitHub → **Add New → Project** →
   importe esse repositório → **Deploy** (não precisa mudar nada).
3. O link que a Vercel mostrar é o link do leitor, com as 15 vozes
   funcionando no Chrome, no Edge e no celular.

Na **Netlify** também funciona: importe o mesmo repositório e publique
(o `netlify.toml` desta pasta já deixa tudo certo). Na **Cloudflare
Pages** também: importe o repositório e publique (a pasta `functions/`
desta exportação já deixa o relay pronto).

No **GitHub Pages** continua funcionando com as 10 vozes boas no
Chrome: **Settings → Pages → Source: Deploy from a branch → main /
(root)**.

## Leitura

A voz lê com calma, em ritmo de livro: respiro depois de cada frase,
pausa maior no fim do parágrafo, da página e do capítulo, conversa
mais viva entre falas, e a entonação da pergunta e do diálogo do
jeito que o autor escreveu. Abreviação, número, dinheiro, data, hora
e medida saem por extenso ("Sr." é "senhor", "R$ 1.500,50" é "mil e
quinhentos reais e cinquenta centavos") — só muda o jeito de falar, o
texto na tela continua o do livro. A velocidade escolhida já nasce na
síntese (sem esticar o áudio). Se a internet cair no meio, a leitura
pausa e avisa — nunca troca pra voz robótica sem você pedir.
