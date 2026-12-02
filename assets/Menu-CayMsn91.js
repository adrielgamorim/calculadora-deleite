import{r as h,j as e}from"./react-Dlav_2yw.js";import{ab as C,T as f}from"./vendor-DtCMEsGU.js";import{d as $,v as k,g as w,o as R,E as m,P as v,l as y,m as B,n as F,B as E,f as d}from"./index-BQEWrcbT.js";import"./firebase-DCMyRTAy.js";const I=f.div`
  max-width: 720px;
  margin: 0 auto;
  font-size: 1.05rem;

  h2 {
    margin: ${i=>i.theme.spacing.lg} 0 ${i=>i.theme.spacing.sm};
    border-bottom: 2px solid ${i=>i.theme.colors.primary};
  }

  table {
    width: 100%;
    border-collapse: collapse;
  }

  th, td {
    padding: ${i=>i.theme.spacing.xs} ${i=>i.theme.spacing.sm};
    text-align: left;
  }

  th:not(:first-child), td:not(:first-child) {
    text-align: right;
    white-space: nowrap;
  }

  tr + tr td {
    border-top: 1px dashed ${i=>i.theme.colors.border};
  }

  @media print {
    font-size: 12pt;
    h2 { break-after: avoid; }
    table { break-inside: avoid; }
  }
`,j=f.label`
  display: flex;
  align-items: center;
  gap: ${i=>i.theme.spacing.xs};
`;function T(){const{cakes:i,sizes:x,sizesById:p,config:c,isLoading:u,error:b}=$(),[r,P]=h.useState(!1),[a,S]=h.useState(!0),l=k(c).length===0,g=h.useMemo(()=>l?x.map(s=>({size:s,items:i.filter(t=>t.frame===s.id).map(t=>({cake:t,prices:w(t,c,p.get(t.frame))})).sort((t,n)=>t.cake.name.localeCompare(n.cake.name,"pt-BR"))})).filter(s=>s.items.length>0):[],[i,x,p,c,l]);return u?e.jsx(R,{}):b?e.jsx(m,{children:"Erro ao carregar o cardápio. Recarregue a página."}):l?e.jsxs(v,{children:[e.jsxs(y,{className:"no-print",children:[e.jsx(B,{children:"Cardápio"}),e.jsxs(F,{children:[e.jsxs(j,{children:[e.jsx("input",{type:"checkbox",checked:a,onChange:s=>S(s.target.checked)}),"Preço da fatia"]}),e.jsxs(j,{children:[e.jsx("input",{type:"checkbox",checked:r,onChange:s=>P(s.target.checked)}),"Preços iFood"]}),e.jsxs(E,{variant:"primary",onClick:()=>window.print(),children:[e.jsx(C,{size:18}),"Imprimir / PDF"]})]})]}),g.length===0?e.jsx(m,{children:"Nenhum bolo cadastrado."}):e.jsx(I,{children:g.map(({size:s,items:t})=>e.jsxs("section",{children:[e.jsx("h2",{children:s.name}),e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Sabor"}),e.jsx("th",{children:"Inteiro"}),a&&e.jsx("th",{children:"Fatia"}),r&&e.jsx("th",{children:"iFood"}),r&&a&&e.jsx("th",{children:"Fatia iFood"})]})}),e.jsx("tbody",{children:t.map(({cake:n,prices:o})=>e.jsxs("tr",{children:[e.jsx("td",{children:n.name}),e.jsxs("td",{children:["R$ ",d(o.sellingBasePrice)]}),a&&e.jsxs("td",{children:["R$ ",d(o.sellingSlicePrice)]}),r&&e.jsxs("td",{children:["R$ ",d(o.ifoodSellingBasePrice)]}),r&&a&&e.jsxs("td",{children:["R$ ",d(o.ifoodSellingSlicePrice)]})]},n.id))})]})]},s.id))})]}):e.jsx(m,{children:"Configurações inválidas. Revise-as no menu Configurações."})}export{T as Menu};
