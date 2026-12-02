import{r as h,j as t,L as V}from"./react-Dlav_2yw.js";import{T as b,a5 as W,a6 as Q,a7 as q,a8 as G,a9 as U}from"./vendor-DtCMEsGU.js";import{i as O,h as J,e as X,g as E,j as z,F as M,L as N,S as Y,I as Z,f as j,H as w,d as _,k as K,v as ee,P as te,l as re,m as ie,n as ne,B,r as se,o as oe,E as I}from"./index-BQEWrcbT.js";import{r as ae,w as le,T as A,u as ce,a as T,b as de}from"./Pagination.styled-BIedQ75z.js";import{t as me}from"./csv-BsNz6yUN.js";import"./firebase-DCMyRTAy.js";const ue=e=>typeof e=="object"&&e!==null&&!Array.isArray(e)&&Object.values(e).every(n=>typeof n=="boolean");function he(e,n,p){const[l,o]=h.useState(()=>ae(n,{},ue));h.useEffect(()=>{le(n,l)},[n,l]);const{visibleColumns:a,isFallback:d}=h.useMemo(()=>{const c=new Set([...e,...p??[],...Object.keys(l)]),r=new Set([...c].filter(u=>l[u]??e.includes(u)));return p&&!p.some(u=>r.has(u))?{visibleColumns:new Set(e),isFallback:!0}:{visibleColumns:r,isFallback:!1}},[l,e,p]);return{visibleColumns:a,toggleColumn:c=>{o(r=>({...d?{}:r,[c]:!a.has(c)}))},isColumnVisible:c=>a.has(c),showAllColumns:c=>{o(Object.fromEntries(c.map(r=>[r,!0])))},hideAllColumns:()=>{o(Object.fromEntries([...a].map(c=>[c,!1])))},resetColumns:()=>o({})}}const pe=b.div`
  position: relative;
  display: inline-block;
  margin-bottom: 1rem;
`,be=b.button`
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
`,ge=b.div`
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
`,xe=b.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 1rem;
  border-bottom: 1px solid ${e=>e.theme.colors.border};
  font-weight: 600;

  span {
    color: ${e=>e.theme.colors.textPrimary};
  }
`,fe=b.button`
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
`,ye=b.div`
  padding: 0.5rem;
`,je=b.label`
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
`,ke=b.span`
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
  color: ${e=>e.$checked?e.theme.colors.textOnPrimary:"transparent"};
`,Ce=b.span`
  flex: 1;
  font-size: ${e=>e.theme.typography.fontSize.sm};
  color: ${e=>e.theme.colors.textPrimary};
`;function Pe({columns:e,visibleColumns:n,onToggle:p}){const[l,o]=h.useState(!1),a=h.useRef(null);return h.useEffect(()=>{function d(g){a.current&&!a.current.contains(g.target)&&o(!1)}return l&&document.addEventListener("mousedown",d),()=>{document.removeEventListener("mousedown",d)}},[l]),t.jsxs(pe,{ref:a,children:[t.jsxs(be,{onClick:()=>o(!l),"aria-label":"Filtrar colunas",children:[t.jsx(W,{size:20}),"Filtrar Colunas"]}),l&&t.jsxs(ge,{children:[t.jsxs(xe,{children:[t.jsx("span",{children:"Mostrar colunas"}),t.jsx(fe,{onClick:()=>o(!1),"aria-label":"Fechar",children:"×"})]}),t.jsx(ye,{children:e.map(d=>t.jsxs(je,{children:[t.jsx("input",{type:"checkbox",checked:n.has(d.key),onChange:()=>p(d.key)}),t.jsx(ke,{$checked:n.has(d.key),children:n.has(d.key)&&t.jsx(Q,{})}),t.jsx(Ce,{children:d.label})]},d.key))})]})]})}function ve(e,n,p,l,o,a,d){const g=n.map(s=>s.id===a?{...s,price:d}:s),y=O(g),m=J(e,y,O(X(p,y)));return e.flatMap((s,x)=>{const c=l.get(s.frame),r=s.hydratedIngredients?.some(P=>P.ingredientId===a)||s.hydratedBundles?.some(P=>P.hydratedQuantities.some(k=>k.ingredientId===a&&k.quantity>0));if(!c||!r)return[];const u=E(s,o,c),C=E(m[x],o,c);return[{cake:s,size:c,currentPrice:u.sellingBasePrice,simulatedPrice:C.sellingBasePrice,currentSlicePrice:u.sellingSlicePrice,simulatedSlicePrice:C.sellingSlicePrice}]}).sort((s,x)=>Math.abs(x.simulatedPrice-x.currentPrice)-Math.abs(s.simulatedPrice-s.currentPrice))}const $e=b.section`
  margin-bottom: ${e=>e.theme.spacing.lg};
  padding: ${e=>e.theme.spacing.md};
  border: 1px solid ${e=>e.theme.colors.border};
  border-radius: 8px;
  background: ${e=>e.theme.colors.surface};
`,Se=b.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.spacing.md};
  align-items: flex-end;
`;function Fe(e){return Math.abs(e)<.005?"—":`${e>0?"+":"−"} R$ ${j(Math.abs(e))}`}function we({cakes:e,ingredients:n,bundles:p,sizesById:l,config:o}){const[a,d]=h.useState(""),[g,y]=h.useState(""),m=n.find(r=>r.id===a),s=z.parseDecimal(g),x=h.useMemo(()=>!a||!Number.isFinite(s)||s<0?[]:ve(e,n,p,l,o,a,s),[e,n,p,l,o,a,s]),c=z.getIngredientOptionsForSelect(n);return t.jsxs($e,{"aria-label":"Simulador de preço",children:[t.jsxs(Se,{children:[t.jsxs(M,{children:[t.jsx(N,{htmlFor:"sim-ingredient",children:"Ingrediente"}),t.jsxs(Y,{id:"sim-ingredient",value:a,onChange:r=>{d(r.target.value),y("")},children:[t.jsx("option",{value:"",disabled:!0,children:"Selecione"}),c.map(r=>t.jsx("option",{value:r.value,children:r.label},r.value))]})]}),t.jsxs(M,{children:[t.jsx(N,{htmlFor:"sim-price",children:"Novo preço do pacote (R$)"}),t.jsx(Z,{id:"sim-price",value:g,onChange:r=>y(r.target.value),placeholder:m?j(m.price):"Ex: 12,90",disabled:!m})]})]}),m&&t.jsxs(w,{children:["Hoje: R$ ",j(m.price)," por ",m.quantity,m.unit,". A simulação não altera nenhum dado."]}),m&&g.trim()&&!(Number.isFinite(s)&&s>=0)&&t.jsx(w,{role:"alert",children:"Informe um preço válido (0 ou mais)."}),m&&Number.isFinite(s)&&s>=0&&(x.length===0?t.jsx(w,{children:"Nenhum bolo usa este ingrediente."}):t.jsx(A,{children:t.jsxs("table",{children:[t.jsx("thead",{children:t.jsxs("tr",{children:[t.jsx("th",{children:"Bolo"}),t.jsx("th",{children:"Preço bolo atual"}),t.jsx("th",{children:"Preço bolo simulado"}),t.jsx("th",{children:"Diferença"}),t.jsx("th",{children:"Fatia atual"}),t.jsx("th",{children:"Fatia simulada"})]})}),t.jsx("tbody",{children:x.map(r=>t.jsxs("tr",{children:[t.jsxs("td",{children:[r.cake.name," - ",r.size.name]}),t.jsxs("td",{children:["R$ ",j(r.currentPrice)]}),t.jsxs("td",{children:["R$ ",j(r.simulatedPrice)]}),t.jsx("td",{children:Fe(r.simulatedPrice-r.currentPrice)}),t.jsxs("td",{children:["R$ ",j(r.currentSlicePrice)]}),t.jsxs("td",{children:["R$ ",j(r.simulatedSlicePrice)]})]},r.cake.id))})]})}))]})}const R=[{key:"name",label:"Nome"},{key:"sizeName",label:"Tamanho"},{key:"ingredientsCost",label:"Custo ingredientes"},{key:"indirectCost",label:"Custos indiretos"},{key:"base",label:"Custo total"},{key:"baseWithPackaging",label:"Custo com embalagem"},{key:"baseSlice",label:"Custo Fatia"},{key:"baseSliceWithPackaging",label:"Custo Fatia com embalagem"},{key:"converted",label:"Preço Bolo convertido"},{key:"convertedWithPackaging",label:"Preço convertido com embalagem"},{key:"convertedSlice",label:"Preço Fatia convertido"},{key:"convertedSliceWithPackaging",label:"Preço Fatia convertido com embalagem"},{key:"sellingBasePrice",label:"Preço Bolo praticado"},{key:"sellingSlicePrice",label:"Preço Fatia praticado"},{key:"profitBase",label:"Lucro Bolo"},{key:"profitSlice",label:"Lucro Fatia"},{key:"ifoodSellingBasePrice",label:"Preço Bolo Ifood"},{key:"ifoodSellingSlicePrice",label:"Preço Fatia Ifood"},{key:"ifoodProfitBase",label:"Lucro Bolo Ifood"},{key:"ifoodProfitSlice",label:"Lucro Fatia Ifood"}],Be=["name","sizeName","base","sellingBasePrice","sellingSlicePrice","profitBase","ifoodSellingBasePrice","ifoodSellingSlicePrice"],Ie=b.div`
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
`,Ee=b.div`
  display: none;

  @media (max-width: 640px) {
    display: flex;
    align-items: center;
    gap: ${e=>e.theme.spacing.sm};
    margin-bottom: ${e=>e.theme.spacing.sm};
  }
`,ze=R.map(e=>({key:e.key,label:e.label})),Re=R.map(e=>e.key);function Le(e,n){return n==="name"||n==="sizeName"||n==="id"?e[n]:`R$ ${j(e[n])}`}function He(){const{cakes:e,ingredients:n,bundles:p,sizesById:l,config:o,isLoading:a,error:d}=_(),[g,y]=h.useState(!1),m=K(),{visibleColumns:s,toggleColumn:x,isColumnVisible:c}=he(Be,"calculator.columns",Re),r=h.useMemo(()=>ee(o),[o]),u=h.useMemo(()=>r.length>0?[]:e.flatMap(i=>{const f=l.get(i.frame);if(!f)return[];try{return[{id:i.id,name:i.name,sizeName:f.name,...E(i,o,f)}]}catch(v){return console.error(`Erro ao calcular o bolo "${i.name}":`,v),[]}}),[e,o,r,l]),C=e.length-u.length;h.useEffect(()=>{r.length>0&&m.error("Configurações inválidas. Revise-as no menu Configurações.")},[r,m]),h.useEffect(()=>{r.length===0&&C>0&&m.error(`${C} bolo(s) não puderam ser calculados (tamanho inválido ou removido).`)},[C,r,m]);const{data:P,sortColumn:k,sortDirection:L,handleSort:F}=ce(u),S=R.filter(i=>c(i.key));function D(){const i=S,f=me(i.map(v=>v.label),P.map(v=>i.map($=>$.key==="name"||$.key==="sizeName"||$.key==="id"?v[$.key]:se(v[$.key]))));z.downloadTextFile(`precos-${new Date().toISOString().slice(0,10)}.csv`,f,"text/csv;charset=utf-8")}function H(){return a?t.jsx(oe,{}):d?t.jsx(I,{children:"Erro ao carregar os dados da calculadora. Recarregue a página."}):r.length>0?t.jsxs(I,{children:["Não é possível calcular os preços: ",r.join(" ")]}):u.length===0?t.jsx(I,{children:"Nenhum bolo encontrado."}):t.jsx(Ie,{as:A,children:t.jsxs("table",{children:[t.jsx("thead",{children:t.jsx(T,{children:S.map(i=>t.jsx(de,{column:{key:i.key,label:i.label},sortColumn:k,sortDirection:L,onSort:F},i.key))})}),t.jsx("tbody",{children:P.map(i=>t.jsx(T,{children:S.map(f=>t.jsx("td",{"data-label":f.label,children:Le(i,f.key)},f.key))},i.id))})]})})}return t.jsxs(te,{children:[t.jsxs(re,{children:[t.jsx(ie,{children:"Calculadora"}),t.jsxs(ne,{children:[t.jsxs(B,{variant:"secondary",onClick:()=>y(i=>!i),disabled:u.length===0,children:[t.jsx(q,{size:18}),"Simular preço"]}),t.jsxs(B,{variant:"secondary",onClick:D,disabled:u.length===0,children:[t.jsx(G,{size:18}),"Exportar CSV"]}),t.jsx(V,{to:"/cardapio",children:t.jsxs(B,{variant:"secondary",tabIndex:-1,children:[t.jsx(U,{size:18}),"Cardápio"]})}),t.jsx(Pe,{columns:ze,visibleColumns:s,onToggle:x})]})]}),u.length>0&&t.jsxs(Ee,{children:[t.jsx("label",{htmlFor:"calc-sort",children:"Ordenar por"}),t.jsxs("select",{id:"calc-sort",value:k??"",onChange:i=>i.target.value&&F(i.target.value),children:[t.jsx("option",{value:"",children:"Padrão"}),S.map(i=>t.jsx("option",{value:i.key,children:i.label},i.key))]}),k&&t.jsx("button",{type:"button",onClick:()=>F(k),"aria-label":"Inverter ordem",children:L==="ascending"?"↑ crescente":"↓ decrescente"})]}),g&&u.length>0&&t.jsx(we,{cakes:e,ingredients:n,bundles:p,sizesById:l,config:o}),H()]})}export{He as DashboardCalculator};
