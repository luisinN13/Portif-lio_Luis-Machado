# Portfólio — Luis Machado

Site estático (HTML/CSS/JS) baseado no modelo de portfólio pessoal.

## Como visualizar

Abra `index.html` no navegador, ou rode um servidor local:

```powershell
python -m http.server 8000
# depois acesse http://localhost:8000
```

## Como editar

Todos os dados (nome, cargo, bio, experiências, formação, redes sociais, currículo e projetos) ficam em **`profile.js`**. Seções sem dados são ocultadas automaticamente.

Para adicionar o currículo, preencha `resumeUrl` em `profile.js` com o link do arquivo (ou coloque o PDF na pasta e aponte para ele, ex.: `"curriculo.pdf"`).

## Publicação

Basta publicar esta pasta no Vercel, Netlify ou GitHub Pages — não precisa de build.
