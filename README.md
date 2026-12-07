<div align="center"><img src="assets/logo.svg" alt="AestheticBrowser" width="540"><h1>AestheticBrowser ✿</h1><p><strong>browse softly, dream loudly.</strong><br>Seu cantinho na internet, com espaço para curiosidade e personalidade.</p><img src="https://img.shields.io/badge/Electron-desktop-9e87ce?style=for-the-badge&logo=electron"><img src="https://img.shields.io/badge/themes-3-df8da8?style=for-the-badge"><img src="https://img.shields.io/badge/JavaScript-vanilla-f3d88d?style=for-the-badge"></div>

## Uma janela para explorar

![Prévia da página inicial no tema Blush](assets/preview-blush.svg)

**AestheticBrowser** é um navegador desktop feito em Electron. A página inicial combina cores suaves, atalhos úteis e uma interface confortável. Sites abrem em abas reais com `<webview>`, enquanto favoritos, histórico e tema ficam salvos localmente.

## Veja em movimento

| Tema | Demonstração |
| --- | --- |
| Blush → Lilac → Matcha | ![GIF dos três temas do AestheticBrowser](assets/themes.gif) |
| Abas e coleções | ![GIF demonstrando abas e favoritos](assets/tabs.gif) |

## Recursos

- Abas independentes: abrir, trocar e fechar sem perder o estado das outras páginas.
- Barra de endereço com URLs e busca automática; navegação voltar, avançar e recarregar.
- Favoritos e histórico local de até 100 endereços, sem conta obrigatória.
- Página inicial com atalhos editáveis por meio dos favoritos.
- Três atmosferas: **Blush**, **Lilac** e **Matcha**.
- Atalhos: `Ctrl/Cmd+T` nova aba, `Ctrl/Cmd+W` fechar, `Ctrl/Cmd+L` endereço, `Ctrl/Cmd+D` favorito, `Ctrl/Cmd+R` recarregar, `Alt+←/→` navegar.

## Comece a usar

Requer Node.js e npm. Instale as dependências e inicie a janela:

```bash
git clone https://github.com/allyxzs/aesthetic-browser.git
cd aesthetic-browser
npm install
npm start
```

O app usa o Electron apenas em desenvolvimento neste repositório; ainda não há instalador empacotado. A interface funciona em sistemas compatíveis com Electron.

## Como usar

1. Abra uma nova aba pelo botão lateral ou `Ctrl/Cmd+T`.
2. Digite uma URL ou uma busca no campo principal e pressione Enter.
3. Clique no coração para salvar a página nos favoritos.
4. Acesse **Favoritos** ou **Histórico** na lateral para retomar sua exploração.
5. Clique em **Trocar atmosfera** para alternar as três paletas.

## Organização do projeto

```text
main.cjs       janela Electron e políticas dos webviews
preload.cjs    ponte mínima da interface local
index.html     estrutura da interface
styles.css     três temas e layout responsivo
app.js         abas, navegação, favoritos e histórico
assets/        logo, prévia visual e GIFs
```

## Privacidade e limites atuais

Os favoritos, histórico e tema são gravados no armazenamento local da interface. Sites remotos rodam em webviews sem integração com Node.js; permissões de sistema e popups são negados por padrão. Alguns sites podem recusar carregamento ou exigir recursos ainda não implementados, como downloads, autenticação externa ou permissões específicas. Este é um protótipo desktop, não um substituto de navegador com todas as proteções e recursos de Chrome/Firefox.

<div align="center"><sub>built for the curious hearts · ✿ · AestheticBrowser</sub></div>
