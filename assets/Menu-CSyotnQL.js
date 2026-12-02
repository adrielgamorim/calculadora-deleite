import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{r as t}from"./react-select-D3GeTV7r.js";import{D as n,L as r}from"./vendor-nF8jv2TO.js";import{ct as i,dt as a,ft as o,it as s,lt as c,m as l,n as u,nt as d,pt as f,tt as p,ut as m}from"./index-DL59bv05.js";import{n as h}from"./react-bGbLlGqK.js";var g=e(t(),1),_=h(),v=r.div`
  max-width: 720px;
  margin: 0 auto;
  font-size: 1.05rem;

  h2 {
    margin: ${e=>e.theme.spacing.lg} 0 ${e=>e.theme.spacing.sm};
    border-bottom: 2px solid ${e=>e.theme.colors.primary};
  }

  table {
    width: 100%;
    border-collapse: collapse;
  }

  th, td {
    padding: ${e=>e.theme.spacing.xs} ${e=>e.theme.spacing.sm};
    text-align: left;
  }

  th:not(:first-child), td:not(:first-child) {
    text-align: right;
    white-space: nowrap;
  }

  tr + tr td {
    border-top: 1px dashed ${e=>e.theme.colors.border};
  }

  @media print {
    font-size: 12pt;
    h2 { break-after: avoid; }
    table { break-inside: avoid; }
  }
`,y=r.label`
  display: flex;
  align-items: center;
  gap: ${e=>e.theme.spacing.xs};
`;function b(){let{cakes:e,sizes:t,sizesById:r,config:h,isLoading:b,error:x}=l(),[S,C]=(0,g.useState)(!1),[w,T]=(0,g.useState)(!0),E=s(h).length===0,D=(0,g.useMemo)(()=>E?t.map(t=>({size:t,items:e.filter(e=>e.frame===t.id).map(e=>({cake:e,prices:p(e,h,r.get(e.frame))})).sort((e,t)=>e.cake.name.localeCompare(t.cake.name,`pt-BR`))})).filter(e=>e.items.length>0):[],[e,t,r,h,E]);return b?(0,_.jsx)(u,{}):x?(0,_.jsx)(i,{children:`Erro ao carregar o cardápio. Recarregue a página.`}):E?(0,_.jsxs)(m,{children:[(0,_.jsxs)(a,{className:`no-print`,children:[(0,_.jsx)(o,{children:`Cardápio`}),(0,_.jsxs)(c,{children:[(0,_.jsxs)(y,{children:[(0,_.jsx)(`input`,{type:`checkbox`,checked:w,onChange:e=>T(e.target.checked)}),`Preço da fatia`]}),(0,_.jsxs)(y,{children:[(0,_.jsx)(`input`,{type:`checkbox`,checked:S,onChange:e=>C(e.target.checked)}),`Preços iFood`]}),(0,_.jsxs)(f,{variant:`primary`,onClick:()=>window.print(),children:[(0,_.jsx)(n,{size:18}),`Imprimir / PDF`]})]})]}),D.length===0?(0,_.jsx)(i,{children:`Nenhum bolo cadastrado.`}):(0,_.jsx)(v,{children:D.map(({size:e,items:t})=>(0,_.jsxs)(`section`,{children:[(0,_.jsx)(`h2`,{children:e.name}),(0,_.jsxs)(`table`,{children:[(0,_.jsx)(`thead`,{children:(0,_.jsxs)(`tr`,{children:[(0,_.jsx)(`th`,{children:`Sabor`}),(0,_.jsx)(`th`,{children:`Inteiro`}),w&&(0,_.jsx)(`th`,{children:`Fatia`}),S&&(0,_.jsx)(`th`,{children:`iFood`}),S&&w&&(0,_.jsx)(`th`,{children:`Fatia iFood`})]})}),(0,_.jsx)(`tbody`,{children:t.map(({cake:e,prices:t})=>(0,_.jsxs)(`tr`,{children:[(0,_.jsx)(`td`,{children:e.name}),(0,_.jsxs)(`td`,{children:[`R$ `,d(t.sellingBasePrice)]}),w&&(0,_.jsxs)(`td`,{children:[`R$ `,d(t.sellingSlicePrice)]}),S&&(0,_.jsxs)(`td`,{children:[`R$ `,d(t.ifoodSellingBasePrice)]}),S&&w&&(0,_.jsxs)(`td`,{children:[`R$ `,d(t.ifoodSellingSlicePrice)]})]},e.id))})]})]},e.id))})]}):(0,_.jsx)(i,{children:`Configurações inválidas. Revise-as no menu Configurações.`})}export{b as Menu};