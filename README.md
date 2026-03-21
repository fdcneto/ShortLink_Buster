# 💥 ShortLink Buster

O **ShortLink Buster** é uma extensão de navegador (baseada no Manifest V3 do Chromium) construída como uma tentativa de burlar encurtadores de links irritantes, buscando anular temporizadores artificiais e revelar botões ocultos em tempo real.

## 🚀 Como Funciona

A extensão atua com uma arquitetura de rotas:

1. **Dicionário de Regras:** Aplica "vacinas" específicas dependendo do domínio (ex: EncurtaNet).
2. **Modo Força-Bruta (Panaceia):** Se o site for desconhecido, um script genérico caça links ofuscados em Base64 e destrói overlays transparentes que forçam cliques em anúncios.

## 🛠️ Instalação (Modo Desenvolvedor)

1. Baixe ou clone este repositório.
2. Abra seu navegador baseado em Chromium (Chrome, Edge, Brave, Opera).
3. Acesse a página de extensões (ex: `chrome://extensions/`).
4. Ative o **Modo do Desenvolvedor** no canto superior direito.
5. Clique em **Carregar sem compactação** e selecione a pasta do projeto.

---

## ⚠️ Aviso Legal (Disclaimer)

Este projeto foi desenvolvido estritamente com **fins educacionais** para demonstrar conceitos de manipulação de DOM (Document Object Model), injeção de scripts no lado do cliente (Client-Side) e a mecânica por trás de bloqueadores de conteúdo e temporizadores web.

O criador deste código **não se responsabiliza** pelo uso indevido da ferramenta, nem por eventuais violações de termos de serviço de sites de terceiros, perdas de receita de plataformas, bloqueios de IP ou quaisquer danos diretos e indiretos causados pela sua utilização.

O uso desta extensão e a navegação em sites de terceiros são de inteira responsabilidade do usuário final.

## Author: Francisco C. Neto
