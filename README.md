# Gecko Store — site

Site estático (HTML, CSS e JS), sem build. As animações usam GSAP, ScrollTrigger, MotionPath e Lenis, carregados por CDN.

## Estrutura
- `index.html` — todas as seções
- `css/style.css` — identidade visual (preto `#0A0A0A`, amarelo Gecko `#FFC20E`, creme `#EFECE4`)
- `js/products.js` — **catálogo**: para editar as peças e os preços, mexa só aqui
- `js/main.js` — animações, filtro, janela de detalhes, horário de funcionamento e links do WhatsApp
- `assets/img/` — fotos tratadas · `assets/raw/` — originais (fica fora do deploy pelo `.gitignore`)

## Adicionar uma peça
1. Salve a foto em `assets/img/` (de preferência no formato 4:5, com uns 600px de largura).
2. Em `js/products.js`, copie um bloco `{ ... }` e troque `code`, `name`, `cat`, `price`, `img` e `details`.

## Publicar no GitHub Pages
Para o endereço ficar `https://NOME.github.io`, o repositório precisa se chamar exatamente `NOME.github.io`, onde `NOME` é o usuário (ou a organização) dono dele no GitHub.
```
git init
git add .
git commit -m "Site Gecko Store"
git branch -M main
git remote add origin https://github.com/NOME/NOME.github.io.git
git push -u origin main
```
Depois, no GitHub, vá em Settings → Pages → Source: "Deploy from a branch" → `main` / root.

## Testar localmente
```
python -m http.server 5517
```
e abra http://localhost:5517
