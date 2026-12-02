# Calculadora Deleite 🍰

Aplicação web para calcular custos e preços de bolos a partir de ingredientes, receitas-base (conjuntos), tamanhos, embalagens e custos indiretos. Desenvolvida com React + TypeScript + Vite, usando Firebase para autenticação e armazenamento de dados.

## 🚀 Funcionalidades

- **Ingredientes**: preço, quantidade e unidade do pacote, com **histórico de preços** (inclusive trocas de unidade) e aviso de preço desatualizado
- **Conjuntos (receitas-base)**: recheios, coberturas etc., com a quantidade de cada ingrediente
- **Bolos**: conjuntos (receita-base, ajustável por bolo) + ingredientes extras, tamanho e tempo de preparo. Dá para **duplicar** um bolo para criar outro tamanho
- **Tamanhos**: cadastro livre (aro 15, aro 20, bolo de pote...) com número de fatias e embalagem
- **Calculadora**:
  - Custo de ingredientes + custos indiretos (mão de obra, gás/energia, perdas)
  - Preço convertido (CMV), com embalagem, por fatia e no iFood
  - **Lucro em R$** (balcão e iFood)
  - Colunas configuráveis e **exportação em CSV**
  - **Simulador**: "e se o preço deste ingrediente mudar?"
- **Vendas / encomendas**: pedidos com vários itens (bolo inteiro, **fatia** ou conjunto com o preço da calculadora, ou item livre; no iFood, preço e comissão do iFood), cliente com autocompletar e opção de salvar, entrega/retirada, pagamento, próximas entregas, filtros e totais do período, lucro por pedido, **calendário** mensal, exportação em CSV e atalho para conversar no **WhatsApp**
- **Clientes**: cadastro com telefone/WhatsApp, endereço e observações, total gasto, último pedido e histórico de pedidos
- **Cardápio**: lista de preços por tamanho, pronta para imprimir ou salvar em PDF
- **Visão geral**: vendas do mês (faturamento vs. mês anterior, lucro, ticket médio, a receber, mais vendidos, por canal) e métricas do catálogo: bolos de maior custo, ingredientes e conjuntos mais usados, distribuição por tamanho e gráfico do custo de produção por bolo (ingredientes x custos indiretos)
- **Migração de dados**: converte dados antigos para o formato atual, com backup obrigatório (Configurações → Manutenção de dados)
- **Autenticação Google** com contas autorizadas, garantida pelas regras de segurança do Firestore
- **PWA**: instalável e funciona offline (cache do Firestore no navegador)
- **Usabilidade**: calculadora em cartões no celular, colunas e tamanho de página lembrados no navegador, tabelas e modais acessíveis pelo teclado, páginas carregadas sob demanda

## 🛠️ Tecnologias

- **Frontend**: React 19, TypeScript 5.8, Vite 7
- **Dados**: Firebase (Firestore + Authentication), TanStack Query (cache compartilhado)
- **Estilização**: styled-components (design tokens, tema claro/escuro)
- **Testes**: Vitest + Testing Library (domínio e telas com Firestore simulado)
- **Qualidade**: ESLint com checagem de tipos
- **CI/Deploy**: GitHub Actions + GitHub Pages

## ⚙️ Como rodar

```bash
cp .env.example .env   # preencha com os dados do Firebase
npm install
npm run dev
```

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm test` | Testes (Vitest) |
| `npm run lint` | ESLint |
| `npm run typecheck` | Checagem de tipos |
| `npm run build` | Build de produção |
| `npm run deploy` | Build + publicação manual no GitHub Pages |

## 🚢 Deploy

- **CI** (`.github/workflows/ci.yml`): lint, typecheck, testes e build em cada PR e push na `main`.
- **Deploy** (`.github/workflows/deploy.yml`): depois que o CI passa na `main`, publica o `dist/` na branch `gh-pages`. Também pode ser disparado manualmente (Actions → Deploy → Run workflow).
- Cadastre em **Settings → Secrets and variables → Actions** os secrets: `VITE_API_KEY`, `VITE_MESSAGING_SENDER_ID`, `VITE_APP_ID` e `VITE_MEASUREMENT_ID`.

## 📁 Estrutura do Projeto

```
src/
├── auth/           # Contexto e provider de autenticação
├── components/     # Componentes reutilizáveis (atoms, form, table, layout)
├── contexts/       # Tema e toasts
├── data/           # Constantes (endpoints, aros legados)
├── domain/         # Regras de negócio puras e testadas (preço, catálogo, migração...)
├── helpers/        # Firebase e utilitários
├── hooks/          # Hooks (useCatalog, ordenação, paginação, modais...)
├── models/         # Interfaces TypeScript
├── pages/          # Páginas (Dashboard, Ingredientes, Conjuntos, Bolos, Tamanhos, Cardápio, Vendas, Clientes)
├── requests/       # CRUD genérico do Firestore
└── styles/         # Tema, tokens e estilos globais
```

## 🔐 Autenticação

A aplicação usa Google OAuth através do Firebase. Só acessam os dados as contas com um documento na coleção **`allowedUsers`** do Firestore, cujo id é o e-mail em minúsculas (por exemplo, `allowedUsers/pessoa@gmail.com`), e com o e-mail verificado.

- As **regras de segurança** (`firestore.rules`) garantem isso no servidor; o app só usa a mesma checagem para decidir o que mostrar.
- As regras também checam o **formato** do que é gravado (tipos e tamanhos dos campos, status/canal válidos). Os campos são opcionais, para que documentos antigos continuem editáveis.
- Para **autorizar alguém**: no console do Firebase → Firestore → coleção `allowedUsers` → adicionar documento com o e-mail como id (os campos podem ficar vazios). Para remover o acesso, apague o documento. Não é preciso publicar nada.
- O app não consegue criar nem alterar `allowedUsers`.
- Testes das regras (precisam de Java): `npm run test:rules`. Publicar: `firebase deploy --only firestore:rules`.

## 🧮 Cálculo de Preços

A lógica fica em `src/domain/pricing.ts` (funções puras, testadas com `npm test`):

1. **Custo dos ingredientes**: ingredientes extras + ingredientes dos conjuntos (receita com os ajustes do bolo; kg/l convertidos para g/ml)
2. **Custos indiretos**: perdas e gás/energia (% sobre os ingredientes) + mão de obra (`tempo de preparo × R$/hora`). Todos 0 por padrão
3. **Preço convertido**: `custo total ÷ (CMV% / 100)`. CMV 33,33% equivale a multiplicar o custo por 3
4. **Embalagem**: somada **depois** da conversão (sem lucro sobre embalagem): a do tamanho para o bolo inteiro, a de fatia para fatias
5. **iFood**: `preço ÷ (1 − taxa / 100)`, para que, depois da comissão, você receba o preço praticado
6. **Arredondamento**: sempre **para cima** (centavo, próximo ,90, próximo ,50 ou próximo inteiro), nunca abaixo do calculado
7. **Fatia**: custo ÷ número de fatias do tamanho e depois o mesmo fluxo
8. **Lucro**: `preço praticado − (custo + embalagem)`; no iFood, sobre o valor que fica depois da comissão

Exemplo: custo R$ 18, CMV 40%, embalagem R$ 5, iFood 20% → convertido R$ 45 → praticado R$ 50 (lucro R$ 27) → iFood R$ 62,50.

> Se o seu CMV atual já embute os custos indiretos (ex.: ×3), aumente o CMV ao lançá-los nas Configurações para não cobrá-los duas vezes.

## 📝 Licença

Uso privado: todos os direitos reservados (veja `LICENSE`). Este projeto é de uso exclusivo da Calculadora D'Leite; o repositório estar visível não concede permissão de uso, cópia ou distribuição.

## 👥 Autor

Desenvolvido por Adriel GImenes

---

**Versão atual**: Veja no footer da aplicação ou em `package.json`
