import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{r as t}from"./react-select-D3GeTV7r.js";import{i as n,n as r}from"./react-bGbLlGqK.js";import{L as i,b as a,c as o,i as s,m as c,y as l}from"./vendor-nF8jv2TO.js";import{G as u,K as d,Q as f,a as p,c as m,ct as h,dt as g,f as _,ft as v,it as y,l as b,lt as x,m as S,n as ee,nt as C,o as w,pt as T,q as E,rt as D,tt as O,u as k,ut as A}from"./index-DL59bv05.js";import{c as j,i as M,n as N,o as P,r as F,s as I}from"./table-CAmMA1CR.js";import{t as L}from"./csv-D6CuxFBa.js";var R=e(t(),1),z=e=>typeof e==`object`&&!!e&&!Array.isArray(e)&&Object.values(e).every(e=>typeof e==`boolean`);function B(e,t,n){let[r,i]=(0,R.useState)(()=>t?P(t,{},z):{});(0,R.useEffect)(()=>{t&&I(t,r)},[t,r]);let{visibleColumns:a,isFallback:o}=(0,R.useMemo)(()=>{let t=new Set([...e,...n??[],...Object.keys(r)]),i=new Set([...t].filter(t=>r[t]??e.includes(t)));return n&&!n.some(e=>i.has(e))?{visibleColumns:new Set(e),isFallback:!0}:{visibleColumns:i,isFallback:!1}},[r,e,n]);return{visibleColumns:a,toggleColumn:e=>{i(t=>({...o?{}:t,[e]:!a.has(e)}))},isColumnVisible:e=>a.has(e),showAllColumns:e=>{i(Object.fromEntries(e.map(e=>[e,!0])))},hideAllColumns:()=>{i(Object.fromEntries([...a].map(e=>[e,!1])))},resetColumns:()=>i({})}}var V=i.div`
  position: relative;
  display: inline-block;
  margin-bottom: 1rem;
`,H=i.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  background: ${e=>e.theme.colors.primary};
  color: ${e=>e.theme.colors.onPrimary};
  border: 1px solid ${e=>e.theme.colors.primary};
  border-radius: 8px;
  cursor: pointer;
  font-size: ${e=>e.theme.typography.fontSize.base};
  transition: all ${e=>e.theme.animations.transitions.default};

  &:hover {
    background: ${e=>e.theme.colors.surfaceVariant};
    border-color: ${e=>e.theme.colors.borderHover};
  }
`,U=i.div`
  position: absolute;
  top: calc(100% + 0.5rem);
  left: 0;
  background: ${e=>e.theme.colors.background};
  border: 1px solid ${e=>e.theme.colors.border};
  border-radius: 8px;
  box-shadow: ${e=>e.theme.shadows.lg};
  min-width: 250px;
  max-height: 400px;
  overflow-y: auto;
  z-index: 1000;

  @media ${e=>e.theme.mediaQueries.maxMobile} {
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 90%;
    max-width: 350px;
  }
`,W=i.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 1rem;
  border-bottom: 1px solid ${e=>e.theme.colors.border};
  font-weight: 600;

  span {
    color: ${e=>e.theme.colors.textPrimary};
  }
`,G=i.button`
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: ${e=>e.theme.colors.textSecondary};
  padding: 0;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  transition: background-color ${e=>e.theme.animations.transitions.default};

  &:hover {
    background: ${e=>e.theme.colors.surfaceVariant};
  }
`,K=i.div`
  padding: 0.5rem;
`,q=i.label`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem 0.75rem;
  cursor: pointer;
  border-radius: 6px;
  transition: background-color ${e=>e.theme.animations.transitions.default};
  user-select: none;

  &:hover {
    background: ${e=>e.theme.colors.surfaceVariant};
  }

  input[type="checkbox"] {
    position: absolute;
    opacity: 0;
    pointer-events: none;
  }
`,J=i.span`
  width: 20px;
  height: 20px;
  border: ${e=>e.theme.spacing.xxs} solid ${e=>e.$checked?e.theme.colors.primary:e.theme.colors.border};
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: all ${e=>e.theme.animations.transitions.default};
  background: ${e=>e.$checked?e.theme.colors.primary:e.theme.colors.background};
  color: ${e=>e.$checked?e.theme.colors.textOnPrimary:`transparent`};
`,Y=i.span`
  flex: 1;
  font-size: ${e=>e.theme.typography.fontSize.sm};
  color: ${e=>e.theme.colors.textPrimary};
`,X=r();function Z({columns:e,visibleColumns:t,onToggle:n}){let[r,i]=(0,R.useState)(!1),a=(0,R.useRef)(null);return(0,R.useEffect)(()=>{function e(e){a.current&&!a.current.contains(e.target)&&i(!1)}return r&&document.addEventListener(`mousedown`,e),()=>{document.removeEventListener(`mousedown`,e)}},[r]),(0,X.jsxs)(V,{ref:a,children:[(0,X.jsxs)(H,{onClick:()=>i(!r),"aria-label":`Filtrar colunas`,children:[(0,X.jsx)(o,{size:20}),`Filtrar Colunas`]}),r&&(0,X.jsxs)(U,{children:[(0,X.jsxs)(W,{children:[(0,X.jsx)(`span`,{children:`Mostrar colunas`}),(0,X.jsx)(G,{onClick:()=>i(!1),"aria-label":`Fechar`,children:`×`})]}),(0,X.jsx)(K,{children:e.map(e=>(0,X.jsxs)(q,{children:[(0,X.jsx)(`input`,{type:`checkbox`,checked:t.has(e.key),onChange:()=>n(e.key)}),(0,X.jsx)(J,{$checked:t.has(e.key),children:t.has(e.key)&&(0,X.jsx)(s,{})}),(0,X.jsx)(Y,{children:e.label})]},e.key))})]})]})}function Q(e,t,n,r,i,a,o){let s=t.map(e=>e.id===a?{...e,price:o}:e),c=E(s),l=d(e,c,E(u(n,c)));return e.flatMap((e,t)=>{let n=r.get(e.frame),o=e.hydratedIngredients?.some(e=>e.ingredientId===a)||e.hydratedBundles?.some(e=>e.hydratedQuantities.some(e=>e.ingredientId===a&&e.quantity>0));if(!n||!o)return[];let s=O(e,i,n),c=O(l[t],i,n);return[{cake:e,size:n,currentPrice:s.sellingBasePrice,simulatedPrice:c.sellingBasePrice,currentSlicePrice:s.sellingSlicePrice,simulatedSlicePrice:c.sellingSlicePrice}]}).sort((e,t)=>Math.abs(t.simulatedPrice-t.currentPrice)-Math.abs(e.simulatedPrice-e.currentPrice))}var te=i.section`
  margin-bottom: ${e=>e.theme.spacing.lg};
  padding: ${e=>e.theme.spacing.md};
  border: 1px solid ${e=>e.theme.colors.border};
  border-radius: 8px;
  background: ${e=>e.theme.colors.surface};
`,ne=i.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.spacing.md};
  align-items: flex-end;
`;function re(e){return Math.abs(e)<.005?`—`:`${e>0?`+`:`−`} R$ ${C(Math.abs(e))}`}function ie({cakes:e,ingredients:t,bundles:n,sizesById:r,config:i}){let[a,o]=(0,R.useState)(``),[s,c]=(0,R.useState)(``),l=t.find(e=>e.id===a),u=f.parseDecimal(s),d=(0,R.useMemo)(()=>!a||!Number.isFinite(u)||u<0?[]:Q(e,t,n,r,i,a,u),[e,t,n,r,i,a,u]),h=f.getIngredientOptionsForSelect(t);return(0,X.jsxs)(te,{"aria-label":`Simulador de preço`,children:[(0,X.jsxs)(ne,{children:[(0,X.jsxs)(k,{children:[(0,X.jsx)(b,{htmlFor:`sim-ingredient`,children:`Ingrediente`}),(0,X.jsxs)(p,{id:`sim-ingredient`,value:a,onChange:e=>{o(e.target.value),c(``)},children:[(0,X.jsx)(`option`,{value:``,disabled:!0,children:`Selecione`}),h.map(e=>(0,X.jsx)(`option`,{value:e.value,children:e.label},e.value))]})]}),(0,X.jsxs)(k,{children:[(0,X.jsx)(b,{htmlFor:`sim-price`,children:`Novo preço do pacote (R$)`}),(0,X.jsx)(w,{id:`sim-price`,value:s,onChange:e=>c(e.target.value),placeholder:l?C(l.price):`Ex: 12,90`,disabled:!l})]})]}),l&&(0,X.jsxs)(m,{children:[`Hoje: R$ `,C(l.price),` por `,l.quantity,l.unit,`. A simulação não altera nenhum dado.`]}),l&&s.trim()&&!(Number.isFinite(u)&&u>=0)&&(0,X.jsx)(m,{role:`alert`,children:`Informe um preço válido (0 ou mais).`}),l&&Number.isFinite(u)&&u>=0&&(d.length===0?(0,X.jsx)(m,{children:`Nenhum bolo usa este ingrediente.`}):(0,X.jsx)(F,{children:(0,X.jsxs)(`table`,{children:[(0,X.jsx)(`thead`,{children:(0,X.jsxs)(`tr`,{children:[(0,X.jsx)(`th`,{children:`Bolo`}),(0,X.jsx)(`th`,{children:`Preço bolo atual`}),(0,X.jsx)(`th`,{children:`Preço bolo simulado`}),(0,X.jsx)(`th`,{children:`Diferença`}),(0,X.jsx)(`th`,{children:`Fatia atual`}),(0,X.jsx)(`th`,{children:`Fatia simulada`})]})}),(0,X.jsx)(`tbody`,{children:d.map(e=>(0,X.jsxs)(`tr`,{children:[(0,X.jsxs)(`td`,{children:[e.cake.name,` - `,e.size.name]}),(0,X.jsxs)(`td`,{children:[`R$ `,C(e.currentPrice)]}),(0,X.jsxs)(`td`,{children:[`R$ `,C(e.simulatedPrice)]}),(0,X.jsx)(`td`,{children:re(e.simulatedPrice-e.currentPrice)}),(0,X.jsxs)(`td`,{children:[`R$ `,C(e.currentSlicePrice)]}),(0,X.jsxs)(`td`,{children:[`R$ `,C(e.simulatedSlicePrice)]})]},e.cake.id))})]})}))]})}var $=[{key:`name`,label:`Nome`},{key:`sizeName`,label:`Tamanho`},{key:`ingredientsCost`,label:`Custo ingredientes`},{key:`indirectCost`,label:`Custos indiretos`},{key:`base`,label:`Custo total`},{key:`baseWithPackaging`,label:`Custo com embalagem`},{key:`baseSlice`,label:`Custo Fatia`},{key:`baseSliceWithPackaging`,label:`Custo Fatia com embalagem`},{key:`converted`,label:`Preço Bolo convertido`},{key:`convertedWithPackaging`,label:`Preço convertido com embalagem`},{key:`convertedSlice`,label:`Preço Fatia convertido`},{key:`convertedSliceWithPackaging`,label:`Preço Fatia convertido com embalagem`},{key:`sellingBasePrice`,label:`Preço Bolo praticado`},{key:`sellingSlicePrice`,label:`Preço Fatia praticado`},{key:`profitBase`,label:`Lucro Bolo`},{key:`profitSlice`,label:`Lucro Fatia`},{key:`ifoodSellingBasePrice`,label:`Preço Bolo Ifood`},{key:`ifoodSellingSlicePrice`,label:`Preço Fatia Ifood`},{key:`ifoodProfitBase`,label:`Lucro Bolo Ifood`},{key:`ifoodProfitSlice`,label:`Lucro Fatia Ifood`}],ae=[`name`,`sizeName`,`base`,`sellingBasePrice`,`sellingSlicePrice`,`profitBase`,`ifoodSellingBasePrice`,`ifoodSellingSlicePrice`],oe=i.div`
  @media (max-width: 640px) {
    width: 100%;
    padding: 0;
    background: transparent;
    box-shadow: none;

    table, tbody, tr, td { display: block; width: 100%; }
    thead { display: none; }

    tr {
      margin-bottom: ${e=>e.theme.spacing.sm};
      padding: ${e=>e.theme.spacing.sm} ${e=>e.theme.spacing.md};
      border: 1px solid ${e=>e.theme.colors.border};
      border-radius: 8px;
      background: ${e=>e.theme.colors.surface};
    }

    td {
      display: flex;
      justify-content: space-between;
      gap: ${e=>e.theme.spacing.md};
      padding: 2px 0;
      border: none;
      text-align: right;
    }

    td::before {
      content: attr(data-label);
      text-align: left;
      opacity: 0.75;
    }

    td:first-child {
      font-weight: 600;
      text-align: left;
      &::before { content: none; }
    }
  }
`,se=i.div`
  display: none;

  @media (max-width: 640px) {
    display: flex;
    align-items: center;
    gap: ${e=>e.theme.spacing.sm};
    margin-bottom: ${e=>e.theme.spacing.sm};
  }
`,ce=$.map(e=>({key:e.key,label:e.label})),le=$.map(e=>e.key);function ue(e,t){return t===`name`||t===`sizeName`||t===`id`?e[t]:`R$ ${C(e[t])}`}function de(){let{cakes:e,ingredients:t,bundles:r,sizesById:i,config:o,isLoading:s,error:u}=S(),[d,p]=(0,R.useState)(!1),m=_(),{visibleColumns:b,toggleColumn:C,isColumnVisible:w}=B(ae,`calculator.columns`,le),E=(0,R.useMemo)(()=>y(o),[o]),k=(0,R.useMemo)(()=>E.length>0?[]:e.flatMap(e=>{let t=i.get(e.frame);if(!t)return[];try{return[{id:e.id,name:e.name,sizeName:t.name,...O(e,o,t)}]}catch(t){return console.error(`Erro ao calcular o bolo "${e.name}":`,t),[]}}),[e,o,E,i]),P=e.length-k.length;(0,R.useEffect)(()=>{E.length>0&&m.error(`Configurações inválidas. Revise-as no menu Configurações.`)},[E,m]),(0,R.useEffect)(()=>{E.length===0&&P>0&&m.error(`${P} bolo(s) não puderam ser calculados (tamanho inválido ou removido).`)},[P,E,m]);let{data:I,sortColumn:z,sortDirection:V,handleSort:H}=j(k),U=$.filter(e=>w(e.key));function W(){let e=U,t=L(e.map(e=>e.label),I.map(t=>e.map(e=>e.key===`name`||e.key===`sizeName`||e.key===`id`?t[e.key]:D(t[e.key]))));f.downloadTextFile(`precos-${new Date().toISOString().slice(0,10)}.csv`,t,`text/csv;charset=utf-8`)}function G(){return s?(0,X.jsx)(ee,{}):u?(0,X.jsx)(h,{children:`Erro ao carregar os dados da calculadora. Recarregue a página.`}):E.length>0?(0,X.jsxs)(h,{children:[`Não é possível calcular os preços: `,E.join(` `)]}):k.length===0?(0,X.jsx)(h,{children:`Nenhum bolo encontrado.`}):(0,X.jsx)(oe,{as:F,children:(0,X.jsxs)(`table`,{children:[(0,X.jsx)(`thead`,{children:(0,X.jsx)(M,{children:U.map(e=>(0,X.jsx)(N,{column:{key:e.key,label:e.label},sortColumn:z,sortDirection:V,onSort:H},e.key))})}),(0,X.jsx)(`tbody`,{children:I.map(e=>(0,X.jsx)(M,{children:U.map(t=>(0,X.jsx)(`td`,{"data-label":t.label,children:ue(e,t.key)},t.key))},e.id))})]})})}return(0,X.jsxs)(A,{children:[(0,X.jsxs)(g,{children:[(0,X.jsx)(v,{children:`Calculadora`}),(0,X.jsxs)(x,{children:[(0,X.jsxs)(T,{variant:`secondary`,onClick:()=>p(e=>!e),disabled:k.length===0,children:[(0,X.jsx)(a,{size:18}),`Simular preço`]}),(0,X.jsxs)(T,{variant:`secondary`,onClick:W,disabled:k.length===0,children:[(0,X.jsx)(l,{size:18}),`Exportar CSV`]}),(0,X.jsx)(n,{to:`/cardapio`,children:(0,X.jsxs)(T,{variant:`secondary`,tabIndex:-1,children:[(0,X.jsx)(c,{size:18}),`Cardápio`]})}),(0,X.jsx)(Z,{columns:ce,visibleColumns:b,onToggle:C})]})]}),k.length>0&&(0,X.jsxs)(se,{children:[(0,X.jsx)(`label`,{htmlFor:`calc-sort`,children:`Ordenar por`}),(0,X.jsxs)(`select`,{id:`calc-sort`,value:z??``,onChange:e=>e.target.value&&H(e.target.value),children:[(0,X.jsx)(`option`,{value:``,children:`Padrão`}),U.map(e=>(0,X.jsx)(`option`,{value:e.key,children:e.label},e.key))]}),z&&(0,X.jsx)(`button`,{type:`button`,onClick:()=>H(z),"aria-label":`Inverter ordem`,children:V===`ascending`?`↑ crescente`:`↓ decrescente`})]}),d&&k.length>0&&(0,X.jsx)(ie,{cakes:e,ingredients:t,bundles:r,sizesById:i,config:o}),G()]})}export{de as DashboardCalculator};