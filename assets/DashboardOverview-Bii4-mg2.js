import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{r as t}from"./react-select-D3GeTV7r.js";import{$ as n,F as r,R as i,V as a,et as o,h as s,i as c,m as l,nt as u,v as d,y as f}from"./index-DL59bv05.js";import{I as p,L as m}from"./vendor-nF8jv2TO.js";import{i as h,n as g}from"./react-bGbLlGqK.js";import{c as _,i as v,s as y,t as b}from"./salesStats-DSDuqWxU.js";var x=e(t(),1);function S(e,t,n){let r=new Map(t.map(e=>[e.id,e]));return[...e.entries()].flatMap(([e,t])=>{let n=r.get(e);return n?[{item:n,count:t}]:[]}).sort((e,t)=>t.count-e.count).slice(0,n)}function C(e,t,n,r,i){let a=e.map(e=>({cake:e,breakdown:o(e,i)})),s=a.map(({cake:e,breakdown:t})=>({cake:e,cost:t.total})),c=s.map(e=>e.cost),l=c.length?Math.min(...c):0,u=c.length?Math.max(...c):0,d=new Map,f=new Map;for(let t of e){let e=new Set;t.hydratedIngredients?.forEach(t=>e.add(t.ingredientId)),t.hydratedBundles?.forEach(t=>{t.hydratedQuantities.filter(e=>e.quantity>0).forEach(t=>e.add(t.ingredientId)),f.set(t.id,(f.get(t.id)??0)+1)}),e.forEach(e=>d.set(e,(d.get(e)??0)+1))}let p=e.length||1;return{averageCost:c.length?c.reduce((e,t)=>e+t,0)/c.length:0,topCakes:[...s].sort((e,t)=>t.cost-e.cost).slice(0,3),mostUsedIngredients:S(d,t,3).map(({item:e,count:t})=>({ingredient:e,count:t})),mostUsedBundles:S(f,n,3).map(({item:e,count:t})=>({bundle:e,count:t})),costRange:{min:l,max:u,diff:u-l},costComposition:[...a].sort((e,t)=>t.breakdown.total-e.breakdown.total).slice(0,8).map(({cake:e,breakdown:t})=>({cake:e,sizeId:e.frame,ingredients:t.ingredients,indirect:t.total-t.ingredients,total:t.total})),sizeDistribution:r.map(t=>{let n=e.filter(e=>e.frame===t.id).length;return{size:t,count:n,percentage:n/p*100}})}}var w=p`
  0% {
    background-position: -200px 0;
  }
  100% {
    background-position: calc(200px + 100%) 0;
  }
`,T=m.div`
  background: ${e=>e.theme.colors.surfaceVariant};
  background-image: linear-gradient(
    90deg,
    ${e=>e.theme.colors.surfaceVariant} 0px,
    ${e=>e.theme.colors.surface} 40px,
    ${e=>e.theme.colors.surfaceVariant} 80px
  );
  background-size: 200px 100%;
  animation: ${w} 1.5s infinite linear;
  border-radius: ${e=>e.circle?`50%`:e.theme.spacing.xs};
  width: ${e=>e.width||`100%`};
  height: ${e=>e.height||`16px`};
  opacity: 0.7;
`,E=m.div`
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
`,D=m.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr));
  gap: ${e=>e.theme.spacing.xl};
  margin-bottom: ${e=>e.theme.spacing[`3xl`]};
`,O=m.div`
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
`,k=m.div`
  font-size: 2.5rem;
  margin-bottom: ${e=>e.theme.spacing.sm};
`,A=m.div`
  font-size: ${e=>e.theme.typography.fontSize.sm};
  color: ${e=>e.theme.colors.textSecondary};
  margin-bottom: ${e=>e.theme.spacing.sm};
`,j=m.div`
  font-size: ${e=>e.theme.typography.fontSize[`2xl`]};
  font-weight: ${e=>e.theme.typography.fontWeight.bold};
  color: ${e=>e.theme.colors.textPrimary};
`,M=m.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${e=>e.theme.spacing[`2xl`]};

  @media ${e=>e.theme.mediaQueries.maxMobile} {
    grid-template-columns: 1fr;
  }
`,N=m.div`
  background: ${e=>e.theme.colors.surface};
  border: 1px solid ${e=>e.theme.colors.divider};
  border-radius: ${e=>e.theme.spacing.sm};
  padding: ${e=>e.theme.spacing.xl};
  box-shadow: ${e=>e.theme.shadows.sm};
`,P=m.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.spacing[`2xl`]};
`,F=m.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.spacing.lg};
`,ee=m.div`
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
`,te=m.span`
  font-size: 2rem;
`,I=m.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.spacing.xs};
  flex: 1;
`,L=m.span`
  font-weight: ${e=>e.theme.typography.fontWeight.semibold};
  color: ${e=>e.theme.colors.textPrimary};
`,R=m.span`
  font-size: ${e=>e.theme.typography.fontSize.sm};
  color: ${e=>e.theme.colors.textSecondary};
`,z=m.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`,B=m.li`
  padding: ${e=>e.theme.spacing.sm} 0;
  border-bottom: 1px solid ${e=>e.theme.colors.divider};
  color: ${e=>e.theme.colors.textPrimary};

  &:last-child {
    border-bottom: none;
  }
`,V=m.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.spacing.md};
`,H=m.div`
  display: flex;
  justify-content: space-between;
  padding: ${e=>e.theme.spacing.sm} 0;
  border-bottom: 1px solid ${e=>e.theme.colors.divider};

  &:last-child {
    border-bottom: none;
  }
`,U=m.span`
  color: ${e=>e.theme.colors.textSecondary};
`,W=m.span`
  font-weight: ${e=>e.theme.typography.fontWeight.semibold};
  color: ${e=>e.theme.colors.textPrimary};
`,G=m.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.spacing.md};
`,K=m.div`
  display: flex;
  justify-content: space-between;
  padding: ${e=>e.theme.spacing.sm} 0;
  border-bottom: 1px solid ${e=>e.theme.colors.divider};

  &:last-child {
    border-bottom: none;
  }
`,q=m.span`
  color: ${e=>e.theme.colors.textSecondary};
  font-weight: ${e=>e.theme.typography.fontWeight.semibold};
`,J=m.span`
  color: ${e=>e.theme.colors.textPrimary};
`,Y=g(),X=m.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: ${e=>e.theme.spacing.md};
  margin-top: ${e=>e.theme.spacing.lg};

  h2 { margin: 0; }
`,Z=m.small`
  display: block;
  color: ${e=>e.$positive?e.theme.colors.success:e.theme.colors.error};
`,ne=[`janeiro`,`fevereiro`,`março`,`abril`,`maio`,`junho`,`julho`,`agosto`,`setembro`,`outubro`,`novembro`,`dezembro`];function re(){let{data:e,isPending:t,error:a}=d(),o=(s().data??n).ifoodTax,c=r(new Date),{current:l,previous:p,toReceive:m}=(0,x.useMemo)(()=>{let t=i(e??[],o);return{current:b(t,v(c)),previous:b(t,v(c,-1)),toReceive:_(t)}},[e,c,o]),g=ne[Number(c.slice(5,7))-1],S=y(l.revenue,p.revenue);return t?(0,Y.jsx)(T,{height:`120px`}):a?(0,Y.jsx)(`p`,{children:`Não foi possível carregar as vendas.`}):(0,Y.jsxs)(`section`,{"aria-label":`Vendas do mês`,children:[(0,Y.jsxs)(X,{children:[(0,Y.jsxs)(`h2`,{children:[`Vendas de `,g]}),(0,Y.jsx)(h,{to:`/vendas`,children:`Ver vendas →`})]}),(0,Y.jsxs)(D,{children:[(0,Y.jsxs)(O,{children:[(0,Y.jsx)(k,{children:`💵`}),(0,Y.jsx)(A,{children:`Faturamento`}),(0,Y.jsxs)(j,{children:[`R$ `,u(l.revenue)]}),S!==null&&(0,Y.jsxs)(Z,{$positive:S>=0,title:`Mês passado: R$ ${u(p.revenue)}`,children:[S>=0?`▲`:`▼`,` `,Math.abs(S).toFixed(0),`% vs. mês passado`]})]}),(0,Y.jsxs)(O,{title:l.hasUnknownCost?`Há itens sem custo informado; o lucro está superestimado.`:void 0,children:[(0,Y.jsx)(k,{children:`📈`}),(0,Y.jsxs)(A,{children:[`Lucro estimado`,l.hasUnknownCost?`*`:``]}),(0,Y.jsxs)(j,{children:[`R$ `,u(l.profit)]})]}),(0,Y.jsxs)(O,{children:[(0,Y.jsx)(k,{children:`🧾`}),(0,Y.jsx)(A,{children:`Pedidos · ticket médio`}),(0,Y.jsxs)(j,{children:[l.count,` · R$ `,u(l.averageTicket)]})]}),(0,Y.jsxs)(O,{children:[(0,Y.jsx)(k,{children:`⏳`}),(0,Y.jsxs)(A,{title:`Pedidos não pagos de todos os meses`,children:[`A receber, todos os meses (`,m.count,`)`]}),(0,Y.jsxs)(j,{children:[`R$ `,u(m.total)]})]})]}),(0,Y.jsxs)(M,{children:[(0,Y.jsxs)(N,{children:[(0,Y.jsx)(`h2`,{children:`Mais vendidos no mês`}),l.topItems.length===0?(0,Y.jsx)(`p`,{children:`Nenhuma venda neste mês`}):(0,Y.jsx)(z,{children:l.topItems.map(e=>(0,Y.jsxs)(B,{children:[e.description,`: `,e.quantity,` un. · R$ `,u(e.revenue)]},e.key))})]}),(0,Y.jsxs)(N,{children:[(0,Y.jsx)(`h2`,{children:`Por canal`}),l.byChannel.length===0?(0,Y.jsx)(`p`,{children:`Nenhuma venda neste mês`}):(0,Y.jsx)(z,{children:l.byChannel.map(e=>(0,Y.jsxs)(B,{children:[f[e.channel],`: `,e.count,` `,e.count===1?`pedido`:`pedidos`,` · R$ `,u(e.revenue)]},e.channel))})]})]})]})}var ie={light:{ingredients:`#2a78d6`,indirect:`#eb6834`},dark:{ingredients:`#3987e5`,indirect:`#d95926`}},ae=m.div`
  display: flex;
  gap: ${e=>e.theme.spacing.md};
  margin-bottom: ${e=>e.theme.spacing.sm};
  font-size: ${e=>e.theme.typography.fontSize.sm};
  color: ${e=>e.theme.colors.textSecondary};
`,Q=m.span`
  display: inline-block;
  width: 10px;
  height: 10px;
  margin-right: 6px;
  border-radius: 2px;
  background: ${e=>e.$color};
`,oe=m.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: ${e=>e.theme.spacing.sm};
`,$=m.li`
  display: grid;
  grid-template-columns: minmax(90px, 30%) 1fr auto;
  align-items: center;
  gap: ${e=>e.theme.spacing.sm};
  font-size: ${e=>e.theme.typography.fontSize.sm};
  color: ${e=>e.theme.colors.textPrimary};
`,se=m.span`
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,ce=m.div`
  display: flex;
  gap: 2px; /* surface gap between stacked segments */
  height: 14px;
`,le=m.span`
  width: ${e=>e.$width}%;
  min-width: ${e=>e.$width>0?`2px`:`0`};
  background: ${e=>e.$color};
  border-radius: ${e=>e.$last?`0 4px 4px 0`:`0`};

  &:hover {
    filter: brightness(1.1);
  }
`,ue=m.span`
  text-align: right;
  font-variant-numeric: tabular-nums;
  color: ${e=>e.theme.colors.textSecondary};
`,de=m.small`
  display: block;
  font-size: ${e=>e.theme.typography.fontSize.xs};
  opacity: 0.8;
`,fe=m.button`
  all: unset;
  cursor: pointer;
  margin-top: ${e=>e.theme.spacing.sm};
  font-size: ${e=>e.theme.typography.fontSize.sm};
  text-decoration: underline;
  color: ${e=>e.theme.colors.textSecondary};

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.colors.primary};
  }
`,pe=m.table`
  width: 100%;
  margin-top: ${e=>e.theme.spacing.sm};
  font-size: ${e=>e.theme.typography.fontSize.sm};
  border-collapse: collapse;

  th, td { padding: 2px 4px; text-align: right; }
  th:first-child, td:first-child { text-align: left; }
`;function me({rows:e}){let{themeMode:t}=c(),[n,r]=(0,x.useState)(!1),i=ie[t],a=Math.max(...e.map(e=>e.total),0),o=e.some(e=>e.indirect>.005);return e.length===0||a===0?(0,Y.jsx)(`p`,{children:`Nenhum bolo com custo calculado.`}):(0,Y.jsxs)(`figure`,{style:{margin:0},children:[o&&(0,Y.jsxs)(ae,{"aria-hidden":!0,children:[(0,Y.jsxs)(`span`,{children:[(0,Y.jsx)(Q,{$color:i.ingredients}),`Ingredientes`]}),(0,Y.jsxs)(`span`,{children:[(0,Y.jsx)(Q,{$color:i.indirect}),`Custos indiretos`]})]}),!n&&(0,Y.jsx)(oe,{"aria-label":`Custo de produção por bolo`,children:e.map(e=>{let t=[{key:`ingredients`,label:`Ingredientes`,value:e.ingredients,color:i.ingredients},...o?[{key:`indirect`,label:`Custos indiretos`,value:e.indirect,color:i.indirect}]:[]].filter(e=>e.value>.005);return(0,Y.jsxs)($,{"aria-label":`${e.label}: R$ ${u(e.total)}${o?` (ingredientes R$ ${u(e.ingredients)}, indiretos R$ ${u(e.indirect)})`:``}`,children:[(0,Y.jsx)(se,{title:e.label,children:e.label}),(0,Y.jsx)(ce,{children:t.map((n,r)=>(0,Y.jsx)(le,{$color:n.color,$width:n.value/a*100,$last:r===t.length-1,title:`${e.label} · ${n.label}: R$ ${u(n.value)}`},n.key))}),(0,Y.jsxs)(ue,{children:[`R$ `,u(e.total),o&&(0,Y.jsxs)(de,{"aria-hidden":!0,children:[u(e.ingredients),` + `,u(e.indirect)]})]})]},e.key)})}),n&&(0,Y.jsxs)(pe,{"aria-label":`Custo de produção por bolo (tabela)`,children:[(0,Y.jsx)(`thead`,{children:(0,Y.jsxs)(`tr`,{children:[(0,Y.jsx)(`th`,{scope:`col`,children:`Bolo`}),(0,Y.jsx)(`th`,{scope:`col`,children:`Ingredientes`}),o&&(0,Y.jsx)(`th`,{scope:`col`,children:`Indiretos`}),(0,Y.jsx)(`th`,{scope:`col`,children:`Total`})]})}),(0,Y.jsx)(`tbody`,{children:e.map(e=>(0,Y.jsxs)(`tr`,{children:[(0,Y.jsx)(`td`,{children:e.label}),(0,Y.jsxs)(`td`,{children:[`R$ `,u(e.ingredients)]}),o&&(0,Y.jsxs)(`td`,{children:[`R$ `,u(e.indirect)]}),(0,Y.jsxs)(`td`,{children:[`R$ `,u(e.total)]})]},e.key))})]}),(0,Y.jsx)(fe,{type:`button`,onClick:()=>r(e=>!e),children:n?`Ver gráfico`:`Ver tabela`})]})}function he(){let{ingredients:e,bundles:t,cakes:n,sizes:r,sizesById:i,config:o,isLoading:s}=l(),{averageCost:c,topCakes:d,mostUsedIngredients:f,mostUsedBundles:p,costRange:m,sizeDistribution:h,costComposition:g}=(0,x.useMemo)(()=>C(n,e,t,r,o),[n,e,t,r,o]);return s?(0,Y.jsxs)(E,{children:[(0,Y.jsx)(`h1`,{children:`Visão Geral`}),(0,Y.jsx)(T,{height:`120px`}),(0,Y.jsx)(T,{height:`320px`})]}):(0,Y.jsxs)(E,{children:[(0,Y.jsx)(`h1`,{children:`Visão Geral`}),(0,Y.jsx)(re,{}),(0,Y.jsx)(`h2`,{children:`Catálogo e custos`}),(0,Y.jsxs)(D,{children:[(0,Y.jsxs)(O,{children:[(0,Y.jsx)(k,{children:`🥚`}),(0,Y.jsx)(A,{children:`Ingredientes`}),(0,Y.jsx)(j,{children:e.length})]}),(0,Y.jsxs)(O,{children:[(0,Y.jsx)(k,{children:`🎁`}),(0,Y.jsx)(A,{children:`Conjuntos`}),(0,Y.jsx)(j,{children:t.length})]}),(0,Y.jsxs)(O,{children:[(0,Y.jsx)(k,{children:`🎂`}),(0,Y.jsx)(A,{children:`Bolos`}),(0,Y.jsx)(j,{children:n.length})]}),(0,Y.jsxs)(O,{children:[(0,Y.jsx)(k,{children:`💰`}),(0,Y.jsx)(A,{children:`Custo Médio`}),(0,Y.jsxs)(j,{children:[`R$ `,u(c)]})]})]}),(0,Y.jsxs)(N,{children:[(0,Y.jsx)(`h2`,{children:`Custo de produção por bolo`}),(0,Y.jsx)(me,{rows:g.map(e=>({key:e.cake.id??e.cake.name,label:`${e.cake.name} - ${a(e.sizeId,i)}`,ingredients:e.ingredients,indirect:e.indirect,total:e.total}))})]}),(0,Y.jsxs)(M,{children:[(0,Y.jsxs)(N,{children:[(0,Y.jsx)(`h2`,{children:`Top 3 Bolos de Maior Custo`}),d.length===0?(0,Y.jsx)(`p`,{children:`Nenhum bolo cadastrado`}):(0,Y.jsx)(F,{children:d.map((e,t)=>(0,Y.jsxs)(ee,{children:[(0,Y.jsx)(te,{children:t===0?`🥇`:t===1?`🥈`:`🥉`}),(0,Y.jsxs)(I,{children:[(0,Y.jsx)(L,{children:e.cake.name}),(0,Y.jsxs)(R,{children:[a(e.cake.frame,i),` - R$ `,u(e.cost)]})]})]},e.cake.id))})]}),(0,Y.jsxs)(P,{children:[(0,Y.jsxs)(N,{children:[(0,Y.jsx)(`h2`,{children:`Ingredientes Mais Usados`}),f.length===0?(0,Y.jsx)(`p`,{children:`Nenhum ingrediente usado ainda`}):(0,Y.jsx)(z,{children:f.map(e=>(0,Y.jsxs)(B,{children:[e.ingredient.name,` (`,e.count,` `,e.count===1?`bolo`:`bolos`,`)`]},e.ingredient.id))})]}),(0,Y.jsxs)(N,{children:[(0,Y.jsx)(`h2`,{children:`Conjuntos Mais Usados`}),p.length===0?(0,Y.jsx)(`p`,{children:`Nenhum conjunto usado ainda`}):(0,Y.jsx)(z,{children:p.map(e=>(0,Y.jsxs)(B,{children:[e.bundle.name,` (`,e.count,` `,e.count===1?`bolo`:`bolos`,`)`]},e.bundle.id))})]}),(0,Y.jsxs)(N,{children:[(0,Y.jsx)(`h2`,{children:`Faixa de Custos`}),n.length===0?(0,Y.jsx)(`p`,{children:`Nenhum bolo cadastrado`}):(0,Y.jsxs)(V,{children:[(0,Y.jsxs)(H,{children:[(0,Y.jsx)(U,{children:`Mais barato:`}),(0,Y.jsxs)(W,{children:[`R$ `,u(m.min)]})]}),(0,Y.jsxs)(H,{children:[(0,Y.jsx)(U,{children:`Mais caro:`}),(0,Y.jsxs)(W,{children:[`R$ `,u(m.max)]})]}),(0,Y.jsxs)(H,{children:[(0,Y.jsx)(U,{children:`Diferença:`}),(0,Y.jsxs)(W,{children:[`R$ `,u(m.diff)]})]})]})]}),(0,Y.jsxs)(N,{children:[(0,Y.jsx)(`h2`,{children:`Distribuição por Tamanho`}),n.length===0?(0,Y.jsx)(`p`,{children:`Nenhum bolo cadastrado`}):(0,Y.jsx)(G,{children:h.map(e=>(0,Y.jsxs)(K,{children:[(0,Y.jsxs)(q,{children:[e.size.name,`:`]}),(0,Y.jsxs)(J,{children:[e.count,` `,e.count===1?`bolo`:`bolos`,` (`,e.percentage.toFixed(0),`%)`]})]},e.size.id))})]})]})]})]})}export{he as DashboardOverview};