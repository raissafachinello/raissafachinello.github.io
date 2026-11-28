# raissafachinello.com.br

Site da psicóloga Raíssa Bueno Fachinello (CRP 08/20509), feito com [Jekyll](https://jekyllrb.com/)
e publicado pelo GitHub Pages.

## Onde editar

| O quê | Arquivo |
|---|---|
| Textos da página inicial | `_data/sitetext.yml` |
| Itens e botões do menu | `_data/navigation.yml` |
| Título, descrição, endereço, Formspree | `_config.yml` |
| Página de psicologia infantil | `psicologia-infantil.html` (textos no topo do arquivo) |
| Política de privacidade | `legal.md` |
| Seções da página inicial | `_includes/*.html` |
| Cores | `_sass/base/_variables.scss` |

## Rodar localmente (Windows)

1. Instale o Ruby+Devkit 3.3 (`winget install RubyInstallerTeam.RubyWithDevKit.3.3`) e reabra o terminal.
2. Na pasta do projeto:

   ```powershell
   bundle install
   bundle exec jekyll serve --livereload
   ```

3. Abra http://localhost:4000.

Mudanças no `_config.yml` só valem depois de reiniciar o servidor.

## Créditos

Baseado no tema [Agency Jekyll Theme](https://github.com/raviriley/agency-jekyll-theme)
(licença MIT, ver `LICENSE.txt`). Fotos da página infantil: [Unsplash](https://unsplash.com/license).
