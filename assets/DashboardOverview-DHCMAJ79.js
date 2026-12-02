import{r as P,j as s,L as B}from"./react-Dlav_2yw.js";import{c as O,u as Q,D as A,a as H,t as W,w as G,f as c,C as _,b as q,d as J,s as N}from"./index-BQEWrcbT.js";import{T as n,Q as K}from"./vendor-DtCMEsGU.js";import{r as X,c as T,m as V,p as Y}from"./salesStats-Be0Upuql.js";import"./firebase-DCMyRTAy.js";import"./csv-BsNz6yUN.js";function L(e,x,p){const g=new Map(x.map(l=>[l.id,l]));return[...e.entries()].flatMap(([l,a])=>{const m=g.get(l);return m?[{item:m,count:a}]:[]}).sort((l,a)=>a.count-l.count).slice(0,p)}function Z(e,x,p,g,l){const a=e.map(i=>({cake:i,breakdown:O(i,l)})),m=a.map(({cake:i,breakdown:r})=>({cake:i,cost:r.total})),o=m.map(i=>i.cost),u=o.length?Math.min(...o):0,h=o.length?Math.max(...o):0,d=new Map,v=new Map;for(const i of e){const r=new Set;i.hydratedIngredients?.forEach(t=>r.add(t.ingredientId)),i.hydratedBundles?.forEach(t=>{t.hydratedQuantities.filter(k=>k.quantity>0).forEach(k=>r.add(k.ingredientId)),v.set(t.id,(v.get(t.id)??0)+1)}),r.forEach(t=>d.set(t,(d.get(t)??0)+1))}const C=e.length||1;return{averageCost:o.length?o.reduce((i,r)=>i+r,0)/o.length:0,topCakes:[...m].sort((i,r)=>r.cost-i.cost).slice(0,3),mostUsedIngredients:L(d,x,3).map(({item:i,count:r})=>({ingredient:i,count:r})),mostUsedBundles:L(v,p,3).map(({item:i,count:r})=>({bundle:i,count:r})),costRange:{min:u,max:h,diff:h-u},costComposition:[...a].sort((i,r)=>r.breakdown.total-i.breakdown.total).slice(0,8).map(({cake:i,breakdown:r})=>({cake:i,sizeId:i.frame,ingredients:r.ingredients,indirect:r.total-r.ingredients,total:r.total})),sizeDistribution:g.map(i=>{const r=e.filter(t=>t.frame===i.id).length;return{size:i,count:r,percentage:r/C*100}})}}const ee=K`
  0% {
    background-position: -200px 0;
  }
  100% {
    background-position: calc(200px + 100%) 0;
  }
`,M=n.div`
  background: ${e=>e.theme.colors.surfaceVariant};
  background-image: linear-gradient(
    90deg,
    ${e=>e.theme.colors.surfaceVariant} 0px,
    ${e=>e.theme.colors.surface} 40px,
    ${e=>e.theme.colors.surfaceVariant} 80px
  );
  background-size: 200px 100%;
  animation: ${ee} 1.5s infinite linear;
  border-radius: ${e=>e.circle?"50%":e.theme.spacing.xs};
  width: ${e=>e.width||"100%"};
  height: ${e=>e.height||"16px"};
  opacity: 0.7;
`,D=n.div`
  padding: 2rem;
  max-width: 1400px;
  margin: 0 auto;
  color: ${e=>e.theme.colors.textPrimary};

  h1 {
    margin-bottom: 2rem;
    color: ${e=>e.theme.colors.textPrimary};
  }

  h2 {
    font-size: ${e=>e.theme.typography.fontSize.lg};
    margin-bottom: 1rem;
    color: ${e=>e.theme.colors.textPrimary};
  }
`,F=n.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr));
  gap: ${e=>e.theme.spacing.xl};
  margin-bottom: ${e=>e.theme.spacing["3xl"]};
`,$=n.div`
  background: ${e=>e.theme.colors.surface};
  border: 1px solid ${e=>e.theme.colors.divider};
  border-radius: ${e=>e.theme.spacing.sm};
  padding: ${e=>e.theme.spacing.lg};
  text-align: center;
  box-shadow: ${e=>e.theme.shadows.sm};
  transition: box-shadow ${e=>e.theme.animations.transitions.default};

  &:hover {
    box-shadow: ${e=>e.theme.shadows.md};
  }
`,b=n.div`
  font-size: 2.5rem;
  margin-bottom: ${e=>e.theme.spacing.sm};
`,f=n.div`
  font-size: ${e=>e.theme.typography.fontSize.sm};
  color: ${e=>e.theme.colors.textSecondary};
  margin-bottom: ${e=>e.theme.spacing.sm};
`,y=n.div`
  font-size: ${e=>e.theme.typography.fontSize["2xl"]};
  font-weight: ${e=>e.theme.typography.fontWeight.bold};
  color: ${e=>e.theme.colors.textPrimary};
`,U=n.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${e=>e.theme.spacing["2xl"]};

  @media ${e=>e.theme.mediaQueries.maxMobile} {
    grid-template-columns: 1fr;
  }
`,j=n.div`
  background: ${e=>e.theme.colors.surface};
  border: 1px solid ${e=>e.theme.colors.divider};
  border-radius: ${e=>e.theme.spacing.sm};
  padding: ${e=>e.theme.spacing.xl};
  box-shadow: ${e=>e.theme.shadows.sm};
`,se=n.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.spacing["2xl"]};
`,te=n.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.spacing.lg};
`,ne=n.div`
  display: flex;
  align-items: center;
  gap: ${e=>e.theme.spacing.lg};
  padding: ${e=>e.theme.spacing.md};
  background: ${e=>e.theme.colors.surfaceVariant};
  border-radius: ${e=>e.theme.spacing.xs};
  border: 1px solid ${e=>e.theme.colors.divider};
  transition: background-color ${e=>e.theme.animations.transitions.default};

  &:hover {
    background: ${e=>e.theme.colors.hover};
  }
`,oe=n.span`
  font-size: 2rem;
`,ie=n.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.spacing.xs};
  flex: 1;
`,re=n.span`
  font-weight: ${e=>e.theme.typography.fontWeight.semibold};
  color: ${e=>e.theme.colors.textPrimary};
`,ae=n.span`
  font-size: ${e=>e.theme.typography.fontSize.sm};
  color: ${e=>e.theme.colors.textSecondary};
`,S=n.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`,z=n.li`
  padding: ${e=>e.theme.spacing.sm} 0;
  border-bottom: 1px solid ${e=>e.theme.colors.divider};
  color: ${e=>e.theme.colors.textPrimary};

  &:last-child {
    border-bottom: none;
  }
`,de=n.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.spacing.md};
`,I=n.div`
  display: flex;
  justify-content: space-between;
  padding: ${e=>e.theme.spacing.sm} 0;
  border-bottom: 1px solid ${e=>e.theme.colors.divider};

  &:last-child {
    border-bottom: none;
  }
`,R=n.span`
  color: ${e=>e.theme.colors.textSecondary};
`,w=n.span`
  font-weight: ${e=>e.theme.typography.fontWeight.semibold};
  color: ${e=>e.theme.colors.textPrimary};
`,ce=n.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.spacing.md};
`,le=n.div`
  display: flex;
  justify-content: space-between;
  padding: ${e=>e.theme.spacing.sm} 0;
  border-bottom: 1px solid ${e=>e.theme.colors.divider};

  &:last-child {
    border-bottom: none;
  }
`,he=n.span`
  color: ${e=>e.theme.colors.textSecondary};
  font-weight: ${e=>e.theme.typography.fontWeight.semibold};
`,me=n.span`
  color: ${e=>e.theme.colors.textPrimary};
`,pe=n.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: ${e=>e.theme.spacing.md};
  margin-top: ${e=>e.theme.spacing.lg};

  h2 { margin: 0; }
`,xe=n.small`
  display: block;
  color: ${e=>e.$positive?e.theme.colors.success:e.theme.colors.error};
`,ge=["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];function ue(){const{data:e,isPending:x,error:p}=Q(),g=(H().data??A).ifoodTax,l=W(new Date),{current:a,previous:m,toReceive:o}=P.useMemo(()=>{const d=G(e??[],g);return{current:T(d,V(l)),previous:T(d,V(l,-1)),toReceive:X(d)}},[e,l,g]),u=ge[Number(l.slice(5,7))-1],h=Y(a.revenue,m.revenue);return x?s.jsx(M,{height:"120px"}):p?s.jsx("p",{children:"Não foi possível carregar as vendas."}):s.jsxs("section",{"aria-label":"Vendas do mês",children:[s.jsxs(pe,{children:[s.jsxs("h2",{children:["Vendas de ",u]}),s.jsx(B,{to:"/vendas",children:"Ver vendas →"})]}),s.jsxs(F,{children:[s.jsxs($,{children:[s.jsx(b,{children:"💵"}),s.jsx(f,{children:"Faturamento"}),s.jsxs(y,{children:["R$ ",c(a.revenue)]}),h!==null&&s.jsxs(xe,{$positive:h>=0,title:`Mês passado: R$ ${c(m.revenue)}`,children:[h>=0?"▲":"▼"," ",Math.abs(h).toFixed(0),"% vs. mês passado"]})]}),s.jsxs($,{title:a.hasUnknownCost?"Há itens sem custo informado; o lucro está superestimado.":void 0,children:[s.jsx(b,{children:"📈"}),s.jsxs(f,{children:["Lucro estimado",a.hasUnknownCost?"*":""]}),s.jsxs(y,{children:["R$ ",c(a.profit)]})]}),s.jsxs($,{children:[s.jsx(b,{children:"🧾"}),s.jsx(f,{children:"Pedidos · ticket médio"}),s.jsxs(y,{children:[a.count," · R$ ",c(a.averageTicket)]})]}),s.jsxs($,{children:[s.jsx(b,{children:"⏳"}),s.jsxs(f,{title:"Pedidos não pagos de todos os meses",children:["A receber, todos os meses (",o.count,")"]}),s.jsxs(y,{children:["R$ ",c(o.total)]})]})]}),s.jsxs(U,{children:[s.jsxs(j,{children:[s.jsx("h2",{children:"Mais vendidos no mês"}),a.topItems.length===0?s.jsx("p",{children:"Nenhuma venda neste mês"}):s.jsx(S,{children:a.topItems.map(d=>s.jsxs(z,{children:[d.description,": ",d.quantity," un. · R$ ",c(d.revenue)]},d.key))})]}),s.jsxs(j,{children:[s.jsx("h2",{children:"Por canal"}),a.byChannel.length===0?s.jsx("p",{children:"Nenhuma venda neste mês"}):s.jsx(S,{children:a.byChannel.map(d=>s.jsxs(z,{children:[_[d.channel],": ",d.count," ",d.count===1?"pedido":"pedidos"," · R$ ",c(d.revenue)]},d.channel))})]})]})]})}const je={light:{ingredients:"#2a78d6",indirect:"#eb6834"},dark:{ingredients:"#3987e5",indirect:"#d95926"}},$e=n.div`
  display: flex;
  gap: ${e=>e.theme.spacing.md};
  margin-bottom: ${e=>e.theme.spacing.sm};
  font-size: ${e=>e.theme.typography.fontSize.sm};
  color: ${e=>e.theme.colors.textSecondary};
`,E=n.span`
  display: inline-block;
  width: 10px;
  height: 10px;
  margin-right: 6px;
  border-radius: 2px;
  background: ${e=>e.$color};
`,be=n.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: ${e=>e.theme.spacing.sm};
`,fe=n.li`
  display: grid;
  grid-template-columns: minmax(90px, 30%) 1fr auto;
  align-items: center;
  gap: ${e=>e.theme.spacing.sm};
  font-size: ${e=>e.theme.typography.fontSize.sm};
  color: ${e=>e.theme.colors.textPrimary};
`,ye=n.span`
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,ve=n.div`
  display: flex;
  gap: 2px; /* surface gap between stacked segments */
  height: 14px;
`,ke=n.span`
  width: ${e=>e.$width}%;
  min-width: ${e=>e.$width>0?"2px":"0"};
  background: ${e=>e.$color};
  border-radius: ${e=>e.$last?"0 4px 4px 0":"0"};

  &:hover {
    filter: brightness(1.1);
  }
`,Ce=n.span`
  text-align: right;
  font-variant-numeric: tabular-nums;
  color: ${e=>e.theme.colors.textSecondary};
`,Se=n.small`
  display: block;
  font-size: ${e=>e.theme.typography.fontSize.xs};
  opacity: 0.8;
`,ze=n.button`
  all: unset;
  cursor: pointer;
  margin-top: ${e=>e.theme.spacing.sm};
  font-size: ${e=>e.theme.typography.fontSize.sm};
  text-decoration: underline;
  color: ${e=>e.theme.colors.textSecondary};

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.colors.primary};
  }
`,Ie=n.table`
  width: 100%;
  margin-top: ${e=>e.theme.spacing.sm};
  font-size: ${e=>e.theme.typography.fontSize.sm};
  border-collapse: collapse;

  th, td { padding: 2px 4px; text-align: right; }
  th:first-child, td:first-child { text-align: left; }
`;function Re({rows:e}){const{themeMode:x}=q(),[p,g]=P.useState(!1),l=je[x],a=Math.max(...e.map(o=>o.total),0),m=e.some(o=>o.indirect>.005);return e.length===0||a===0?s.jsx("p",{children:"Nenhum bolo com custo calculado."}):s.jsxs("figure",{style:{margin:0},children:[m&&s.jsxs($e,{"aria-hidden":!0,children:[s.jsxs("span",{children:[s.jsx(E,{$color:l.ingredients}),"Ingredientes"]}),s.jsxs("span",{children:[s.jsx(E,{$color:l.indirect}),"Custos indiretos"]})]}),!p&&s.jsx(be,{"aria-label":"Custo de produção por bolo",children:e.map(o=>{const u=[{key:"ingredients",label:"Ingredientes",value:o.ingredients,color:l.ingredients},...m?[{key:"indirect",label:"Custos indiretos",value:o.indirect,color:l.indirect}]:[]].filter(h=>h.value>.005);return s.jsxs(fe,{"aria-label":`${o.label}: R$ ${c(o.total)}${m?` (ingredientes R$ ${c(o.ingredients)}, indiretos R$ ${c(o.indirect)})`:""}`,children:[s.jsx(ye,{title:o.label,children:o.label}),s.jsx(ve,{children:u.map((h,d)=>s.jsx(ke,{$color:h.color,$width:h.value/a*100,$last:d===u.length-1,title:`${o.label} · ${h.label}: R$ ${c(h.value)}`},h.key))}),s.jsxs(Ce,{children:["R$ ",c(o.total),m&&s.jsxs(Se,{"aria-hidden":!0,children:[c(o.ingredients)," + ",c(o.indirect)]})]})]},o.key)})}),p&&s.jsxs(Ie,{"aria-label":"Custo de produção por bolo (tabela)",children:[s.jsx("thead",{children:s.jsxs("tr",{children:[s.jsx("th",{scope:"col",children:"Bolo"}),s.jsx("th",{scope:"col",children:"Ingredientes"}),m&&s.jsx("th",{scope:"col",children:"Indiretos"}),s.jsx("th",{scope:"col",children:"Total"})]})}),s.jsx("tbody",{children:e.map(o=>s.jsxs("tr",{children:[s.jsx("td",{children:o.label}),s.jsxs("td",{children:["R$ ",c(o.ingredients)]}),m&&s.jsxs("td",{children:["R$ ",c(o.indirect)]}),s.jsxs("td",{children:["R$ ",c(o.total)]})]},o.key))})]}),s.jsx(ze,{type:"button",onClick:()=>g(o=>!o),children:p?"Ver gráfico":"Ver tabela"})]})}function Le(){const{ingredients:e,bundles:x,cakes:p,sizes:g,sizesById:l,config:a,isLoading:m}=J(),o=P.useMemo(()=>Z(p,e,x,g,a),[p,e,x,g,a]),{averageCost:u,topCakes:h,mostUsedIngredients:d,mostUsedBundles:v,costRange:C,sizeDistribution:i,costComposition:r}=o;return m?s.jsxs(D,{children:[s.jsx("h1",{children:"Visão Geral"}),s.jsx(M,{height:"120px"}),s.jsx(M,{height:"320px"})]}):s.jsxs(D,{children:[s.jsx("h1",{children:"Visão Geral"}),s.jsx(ue,{}),s.jsx("h2",{children:"Catálogo e custos"}),s.jsxs(F,{children:[s.jsxs($,{children:[s.jsx(b,{children:"🥚"}),s.jsx(f,{children:"Ingredientes"}),s.jsx(y,{children:e.length})]}),s.jsxs($,{children:[s.jsx(b,{children:"🎁"}),s.jsx(f,{children:"Conjuntos"}),s.jsx(y,{children:x.length})]}),s.jsxs($,{children:[s.jsx(b,{children:"🎂"}),s.jsx(f,{children:"Bolos"}),s.jsx(y,{children:p.length})]}),s.jsxs($,{children:[s.jsx(b,{children:"💰"}),s.jsx(f,{children:"Custo Médio"}),s.jsxs(y,{children:["R$ ",c(u)]})]})]}),s.jsxs(j,{children:[s.jsx("h2",{children:"Custo de produção por bolo"}),s.jsx(Re,{rows:r.map(t=>({key:t.cake.id??t.cake.name,label:`${t.cake.name} - ${N(t.sizeId,l)}`,ingredients:t.ingredients,indirect:t.indirect,total:t.total}))})]}),s.jsxs(U,{children:[s.jsxs(j,{children:[s.jsx("h2",{children:"Top 3 Bolos de Maior Custo"}),h.length===0?s.jsx("p",{children:"Nenhum bolo cadastrado"}):s.jsx(te,{children:h.map((t,k)=>s.jsxs(ne,{children:[s.jsx(oe,{children:k===0?"🥇":k===1?"🥈":"🥉"}),s.jsxs(ie,{children:[s.jsx(re,{children:t.cake.name}),s.jsxs(ae,{children:[N(t.cake.frame,l)," - R$ ",c(t.cost)]})]})]},t.cake.id))})]}),s.jsxs(se,{children:[s.jsxs(j,{children:[s.jsx("h2",{children:"Ingredientes Mais Usados"}),d.length===0?s.jsx("p",{children:"Nenhum ingrediente usado ainda"}):s.jsx(S,{children:d.map(t=>s.jsxs(z,{children:[t.ingredient.name," (",t.count," ",t.count===1?"bolo":"bolos",")"]},t.ingredient.id))})]}),s.jsxs(j,{children:[s.jsx("h2",{children:"Conjuntos Mais Usados"}),v.length===0?s.jsx("p",{children:"Nenhum conjunto usado ainda"}):s.jsx(S,{children:v.map(t=>s.jsxs(z,{children:[t.bundle.name," (",t.count," ",t.count===1?"bolo":"bolos",")"]},t.bundle.id))})]}),s.jsxs(j,{children:[s.jsx("h2",{children:"Faixa de Custos"}),p.length===0?s.jsx("p",{children:"Nenhum bolo cadastrado"}):s.jsxs(de,{children:[s.jsxs(I,{children:[s.jsx(R,{children:"Mais barato:"}),s.jsxs(w,{children:["R$ ",c(C.min)]})]}),s.jsxs(I,{children:[s.jsx(R,{children:"Mais caro:"}),s.jsxs(w,{children:["R$ ",c(C.max)]})]}),s.jsxs(I,{children:[s.jsx(R,{children:"Diferença:"}),s.jsxs(w,{children:["R$ ",c(C.diff)]})]})]})]}),s.jsxs(j,{children:[s.jsx("h2",{children:"Distribuição por Tamanho"}),p.length===0?s.jsx("p",{children:"Nenhum bolo cadastrado"}):s.jsx(ce,{children:i.map(t=>s.jsxs(le,{children:[s.jsxs(he,{children:[t.size.name,":"]}),s.jsxs(me,{children:[t.count," ",t.count===1?"bolo":"bolos"," (",t.percentage.toFixed(0),"%)"]})]},t.size.id))})]})]})]})]})}export{Le as DashboardOverview};
