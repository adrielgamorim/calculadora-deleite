# Calculadora Deleite 🍰

Aplicação web para calcular preços de bolos baseado em ingredientes, conjuntos e embalagens. Desenvolvida com React + TypeScript + Vite, usando Firebase para autenticação e armazenamento de dados.

## 🚀 Funcionalidades

- **Gestão de Ingredientes**: Cadastro de ingredientes com preço, quantidade e unidade
- **Conjuntos (receitas-base)**: Receitas como recheios e coberturas, com as quantidades de cada ingrediente
- **Receitas de Bolos**: Crie bolos usando conjuntos (com a receita-base, ajustável por bolo) e ingredientes extras
- **Migração de dados**: Converte dados antigos para o formato atual, com backup obrigatório (Configurações → Manutenção de dados)
- **Calculadora de Preços**: Calcule automaticamente:
  - Preço base (custo dos ingredientes)
  - Preço com embalagem (por tamanho: 15cm, 25cm, 35cm)
  - Preço convertido (com margem de lucro)
  - Preço por fatia
- **Dashboard com Estatísticas**: 
  - Visão geral com métricas
  - Top 3 bolos mais caros
  - Ingredientes e conjuntos mais usados
  - Distribuição por tamanho
- **Busca e Filtros**: Procure por ingredientes, conjuntos e bolos
- **Filtro de Colunas**: Personalize quais colunas exibir na calculadora
- **Autenticação Google**: Login seguro com lista de emails autorizados
- **PWA**: Funciona offline após primeira visita

## 🛠️ Tecnologias

- **Frontend**: React 19.1, TypeScript 5.8, Vite 7
- **Backend**: Firebase (Firestore + Authentication)
- **Roteamento**: React Router DOM 7
- **Componentes**: react-select, react-icons
- **Estilização**: CSS Modules
- **Deploy**: GitHub Pages

## 📁 Estrutura do Projeto

```
src/
├── auth/           # Contexto e provider de autenticação
├── components/     # Componentes reutilizáveis
├── data/           # Constantes e configurações
├── helpers/        # Funções utilitárias
├── hooks/          # Hooks customizados
├── models/         # Interfaces TypeScript
├── pages/          # Páginas da aplicação
│   ├── Dashboard/  # Dashboard com calculadora e overview
│   ├── Bundles.tsx
│   ├── Cakes.tsx
│   ├── Config.tsx
│   └── Ingredients.tsx
├── requests/       # Camada de comunicação com Firebase
└── styles/         # Arquivos CSS
```

## 🔐 Autenticação

A aplicação usa Google OAuth através do Firebase. O acesso é restrito a emails listados na variável de ambiente `VITE_WHITELIST` (separados por vírgula).

## 🧮 Cálculo de Preços

A lógica fica em `src/domain/pricing.ts` (funções puras, testadas com `npm test`):

1. **Custo base**: soma dos custos dos ingredientes diretos + ingredientes dos conjuntos (kg/l convertidos para g/ml)
2. **Preço convertido**: `custo ÷ (CMV% / 100)`. O CMV é o percentual do preço que corresponde ao custo (ex.: 30% → custo × 3,33)
3. **Embalagem**: somada **depois** da conversão (sem lucro sobre embalagem), com valor por aro ou por fatia
4. **iFood**: `preço ÷ (1 − taxa / 100)`, para que, depois da comissão, você receba o preço praticado
5. **Arredondamento**: sempre **para cima** (centavo, próximo ,90, próximo ,50 ou próximo inteiro), nunca abaixo do calculado
6. **Fatia**: custo ÷ número de fatias (15cm: 8, 25cm: 12, 35cm: 16) e depois o mesmo fluxo, com a embalagem de fatia

Exemplo: custo R$ 18, CMV 40%, embalagem aro 15 R$ 5, iFood 20% → convertido R$ 45 → praticado R$ 50 → iFood R$ 62,50.

## 📝 Licença

Este projeto é privado e de uso exclusivo da Calculadora D'Leite.

## 👥 Autor

Desenvolvido por Adriel GImenes

---

**Versão atual**: Veja no footer da aplicação ou em `package.json`

