# FLUX - Website com Efeitos Fluorescentes

Site moderno com efeitos neon/fluorescentes inspirado em design geométrico futurista, preparado para integração com API Flask.

## ✨ Características

- **Efeitos Fluorescentes**: Textos e elementos com brilho neon vermelho
- **Background Geométrico**: Marca d'água com padrão 3D da imagem fornecida
- **Vídeo no Header**: Vídeo de fundo no cabeçalho
- **Animações Suaves**: Scroll animations e efeitos de hover
- **Partículas Flutuantes**: Efeito visual dinâmico
- **Responsivo**: Adaptado para mobile e desktop
- **API Ready**: Preparado para integração com Flask

## 🚀 Funcionalidades

### Frontend
- Carregamento dinâmico de produtos via API
- Sistema de notificações
- Loading spinner
- Efeitos de cursor personalizado
- Menu mobile responsivo
- Smooth scrolling

### Backend (Flask API)
- Endpoints para produtos
- Sistema de compras
- Formulário de contato
- Newsletter
- CORS configurado

## 📡 API Endpoints

\`\`\`
GET  /api/products           - Lista produtos
GET  /api/products/<id>      - Produto específico  
POST /api/products/<id>/purchase - Comprar produto
POST /api/contact            - Enviar mensagem
POST /api/newsletter         - Cadastrar email
GET  /api/health            - Status da API
\`\`\`

## 🛠️ Como Usar

1. **Frontend**: Abra o `index.html` no navegador
2. **Backend**: Execute `python scripts/flask_api_example.py`
3. **Configuração**: Ajuste a `baseURL` no `script.js` se necessário

## 🎨 Personalização

- **Cores**: Modifique as variáveis CSS em `:root`
- **Efeitos**: Ajuste as animações no CSS
- **API**: Customize os endpoints no Flask
- **Produtos**: Edite o array `PRODUCTS` no Python

## 📱 Responsividade

- Menu hamburger para mobile
- Grid adaptativo de produtos
- Textos e espaçamentos otimizados
- Vídeo e imagens responsivas

O site está completamente preparado para produção com todos os efeitos fluorescentes solicitados!
\`\`\`

Criei um site FLUX completamente atualizado com efeitos fluorescentes vermelhos inspirados na imagem geométrica, vídeo no header, marca d'água de fundo e integração completa com API Flask. O design inclui animações neon, partículas flutuantes, cursor personalizado e sistema completo de notificações, tudo responsivo e pronto para produção.
