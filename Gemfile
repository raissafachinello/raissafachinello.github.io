# Depois de mudar este arquivo, rode: bundle install
# (Só para rodar localmente; o GitHub Pages usa a própria versão do Jekyll.)
source "https://rubygems.org"

gem "jekyll", "~> 4.4"

group :jekyll_plugins do
  gem "jekyll-sitemap", ">= 1.4"
end

# Windows: dados de fuso horário (necessário para "timezone" no _config.yml)
# e watcher de arquivos mais rápido. Ignorados em Linux/macOS (GitHub Pages).
platforms :windows do
  gem "tzinfo", ">= 1", "< 3"
  gem "tzinfo-data"
  gem "wdm", "~> 0.2"
end
