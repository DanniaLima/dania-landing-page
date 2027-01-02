# Dannia Lima — Codice, caffè e benessere

**[Italiano](#italiano)** · **[English](#english)** · **[Português](#português)**

**Online:** https://preferiti.dannialima.com/

---

## Italiano

Sito personale in italiano con un po' di codice, un po' di caffè e tanto benessere. Raccoglie racconti personali e consigli di prodotti, con link affiliati Amazon.

### Pagine

| File                        | Contenuto                                                                    |
| --------------------------- | ---------------------------------------------------------------------------- |
| `index.html`                | Pagina principale: presentazione, «Chi sono» e le card delle raccomandazioni |
| `integratori.html`          | La mia esperienza con vitamine e integratori                                 |
| `benessere-quotidiano.html` | Pause, acqua, silenzio e altre piccole abitudini                             |
| `cura-della-persona.html`   | Il mio rituale di cura quotidiano                                            |
| `privacy.html`              | Privacy e contatti                                                           |
| `404.html`                  | Pagina per gli indirizzi che non esistono                                    |

### Tecnologie

- HTML e CSS puri, nessuna fase di build
- [Tailwind CSS](https://tailwindcss.com/) via CDN, con i colori del sito in `js/tailwind-config.js`
- [Font Awesome](https://fontawesome.com/) via CDN (icone)
- JavaScript semplice: `js/animations.js` (animazioni d'ingresso), `js/typewriter.js` (effetto macchina da scrivere nel titolo) e `js/current-year.js` (anno aggiornato nel piè di pagina)
- Font [Outfit](https://fonts.google.com/specimen/Outfit), servito dal sito stesso da `assets/fonts/` (licenza OFL inclusa)
- Hosting su [Cloudflare Pages](https://pages.cloudflare.com/), pubblicato dal ramo `main`

### Struttura

```
.
├── index.html
├── integratori.html
├── benessere-quotidiano.html
├── cura-della-persona.html
├── privacy.html
├── 404.html
├── sitemap.xml
├── robots.txt
├── assets/        immagini, scena animata (WebP), font e favicon
├── css/style.css  stili propri
└── js/            configurazione di Tailwind e script
```

### Come avviarlo in locale

Non serve installare nulla: apri `index.html` nel browser.

Se preferisci un server locale, in VS Code usa l'estensione **Live Server**, oppure, con Node installato:

```
npx serve .
```

### Pubblicazione

A ogni `git push` sul ramo `main`, Cloudflare Pages pubblica automaticamente la nuova versione.

### Note

- **Link affiliati:** i link verso Amazon usano `rel="sponsored nofollow noopener noreferrer"`. Le pagine con questi link hanno l'avviso in alto e nel footer, con la frase richiesta da Amazon.
- **Contenuti sul benessere:** raccontano un'esperienza personale e non sostituiscono il parere di un professionista sanitario.
- **Privacy:** il sito non usa cookie propri né strumenti di statistica. Se questo cambia, aggiornare `privacy.html`.
- **Immagini:** le immagini di copertina sono JPG ottimizzati (circa 200 KB). I PNG originali restano in `assets/`.
- **Tailwind via CDN** è comodo per un progetto piccolo. In futuro, compilare il CSS renderebbe il sito più leggero.

### Autrice

Realizzato da Dannia Lima (Amisterdania de O. Lima).

---

## English

A personal website in Italian with a bit of code, a bit of coffee and a lot of wellbeing. It collects personal stories and product recommendations, with Amazon affiliate links.

### Pages

| File                        | Content                                                                     |
| --------------------------- | --------------------------------------------------------------------------- |
| `index.html`                | Home page: introduction, "Chi sono" (about me) and the recommendation cards |
| `integratori.html`          | My experience with vitamins and supplements                                 |
| `benessere-quotidiano.html` | Breaks, water, silence and other small habits                               |
| `cura-della-persona.html`   | My daily self-care ritual                                                   |
| `privacy.html`              | Privacy and contact                                                         |
| `404.html`                  | Page shown for addresses that do not exist                                  |

### Tech stack

- Plain HTML and CSS, no build step
- [Tailwind CSS](https://tailwindcss.com/) via CDN, with the site colours in `js/tailwind-config.js`
- [Font Awesome](https://fontawesome.com/) via CDN (icons)
- Simple JavaScript: `js/animations.js` (entrance animations), `js/typewriter.js` (typewriter effect on the headline) and `js/current-year.js` (keeps the footer year up to date)
- [Outfit](https://fonts.google.com/specimen/Outfit) font, served by the site itself from `assets/fonts/` (OFL licence included)
- Hosted on [Cloudflare Pages](https://pages.cloudflare.com/), deployed from the `main` branch

### Structure

```
.
├── index.html
├── integratori.html
├── benessere-quotidiano.html
├── cura-della-persona.html
├── privacy.html
├── 404.html
├── sitemap.xml
├── robots.txt
├── assets/        images, animated scene (WebP), fonts and favicon
├── css/style.css  custom styles
└── js/            Tailwind config and scripts
```

### Running it locally

Nothing to install: open `index.html` in your browser.

If you prefer a local server, use the **Live Server** extension in VS Code, or, with Node installed:

```
npx serve .
```

### Deployment

Every `git push` to the `main` branch is published automatically by Cloudflare Pages.

### Notes

- **Affiliate links:** Amazon links use `rel="sponsored nofollow noopener noreferrer"`. Pages with these links show the affiliate notice at the top and in the footer, including the sentence required by Amazon.
- **Wellbeing content:** the texts describe a personal experience and do not replace the advice of a healthcare professional.
- **Privacy:** the site uses no first-party cookies and no analytics. If that changes, update `privacy.html`.
- **Images:** cover images are optimised JPGs (about 200 KB). The original PNGs remain in `assets/`.
- **Tailwind via CDN** is convenient for a small project. Compiling the CSS in the future would make the site lighter.

### Author

Made by Dannia Lima (Amisterdania de O. Lima).

---

## Português

Site pessoal em italiano, com um pouco de código, um pouco de café e muito bem-estar. Reúne relatos pessoais e recomendações de produtos, com links de afiliada Amazon.

### Páginas

| Arquivo                     | Conteúdo                                                                  |
| --------------------------- | ------------------------------------------------------------------------- |
| `index.html`                | Página principal: apresentação, "Chi sono" e os cartões das recomendações |
| `integratori.html`          | Minha experiência com vitaminas e integratori                             |
| `benessere-quotidiano.html` | Pausas, água, silêncio e outros pequenos hábitos                          |
| `cura-della-persona.html`   | Meu ritual de cuidado diário                                              |
| `privacy.html`              | Privacidade e contatos                                                    |
| `404.html`                  | Página para endereços que não existem                                     |

### Tecnologias

- HTML e CSS puros, sem etapa de build
- [Tailwind CSS](https://tailwindcss.com/) via CDN, com as cores do site em `js/tailwind-config.js`
- [Font Awesome](https://fontawesome.com/) via CDN (ícones)
- JavaScript simples: `js/animations.js` (animações de entrada), `js/typewriter.js` (efeito de máquina de escrever no título) e `js/current-year.js` (ano atualizado no rodapé)
- Fonte [Outfit](https://fonts.google.com/specimen/Outfit), servida pelo próprio site a partir de `assets/fonts/` (licença OFL incluída)
- Hospedagem no [Cloudflare Pages](https://pages.cloudflare.com/), publicada a partir da branch `main`

### Estrutura

```
.
├── index.html
├── integratori.html
├── benessere-quotidiano.html
├── cura-della-persona.html
├── privacy.html
├── 404.html
├── sitemap.xml
├── robots.txt
├── assets/        imagens, cena animada (WebP), fontes e favicon
├── css/style.css  estilos próprios
└── js/            configuração do Tailwind e scripts
```

### Como rodar no computador

Não precisa instalar nada: abra o `index.html` no navegador.

Se preferir um servidor local, no VS Code use a extensão **Live Server**, ou, com Node instalado:

```
npx serve .
```

### Publicação

A cada `git push` na branch `main`, o Cloudflare Pages publica a nova versão automaticamente.

### Notas

- **Links de afiliada:** os links para a Amazon usam `rel="sponsored nofollow noopener noreferrer"`. As páginas com esses links têm o aviso de afiliada no topo e no rodapé, com a frase exigida pela Amazon.
- **Conteúdo de bem-estar:** os textos contam uma experiência pessoal e não substituem o parecer de um profissional de saúde.
- **Privacidade:** o site não usa cookies próprios nem ferramentas de estatística. Se isso mudar, atualizar `privacy.html`.
- **Imagens:** as imagens de capa estão em JPG otimizado (cerca de 200 KB). Os PNG originais continuam em `assets/`.
- **Tailwind via CDN** é prático para um projeto pequeno. No futuro, compilar o CSS deixaria o site mais leve.

### Autoria

Feito por Dannia Lima (Amisterdania de O. Lima).
