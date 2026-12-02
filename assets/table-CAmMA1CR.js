import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{n as t}from"./index-DL59bv05.js";import{r as n}from"./react-select-D3GeTV7r.js";import{n as r}from"./react-bGbLlGqK.js";import{L as i,a,n as o,o as s,r as c,z as l}from"./vendor-nF8jv2TO.js";var u=e(n(),1),d=/^-?(\d{1,3}(\.\d{3})+|\d+)(,\d+)?$/;function f(e){if(typeof e==`number`)return e;if(typeof e==`string`){let t=e.replace(/^R\$\s*/,``).trim();return d.test(t)?parseFloat(t.replace(/\./g,``).replace(`,`,`.`)):e}return e==null?``:JSON.stringify(e)}function p(e,t){let n=f(e),r=f(t);return typeof n==`number`&&typeof r==`number`?n-r:String(n).localeCompare(String(r),`pt-BR`,{sensitivity:`base`,numeric:!0})}function m(e){let[t,n]=(0,u.useState)(null),[r,i]=(0,u.useState)(`ascending`);return{data:(0,u.useMemo)(()=>{if(!t)return e;let n=r===`ascending`?1:-1;return[...e].sort((e,r)=>n*p(e[t],r[t]))},[e,t,r]),sortColumn:t,sortDirection:r,handleSort:(0,u.useCallback)(e=>{i(n=>t===e&&n===`ascending`?`descending`:`ascending`),n(e)},[t])}}var h=`calculadora-deleite:`;function g(e,t,n){try{let r=localStorage.getItem(h+e);if(r===null)return t;let i=JSON.parse(r);return n(i)?i:t}catch{return t}}function _(e,t){try{localStorage.setItem(h+e,JSON.stringify(t))}catch{}}var v=[10,25,50,100];function y(e,t={}){let{initialPage:n=1,initialPageSize:r=10,storageKey:i,pageSizeOptions:a=v,resetKey:o}=t,[s,c]=(0,u.useState)(n),[l,d]=(0,u.useState)(()=>i?g(i,r,e=>typeof e==`number`&&a.includes(e)):r),[f,p]=(0,u.useState)(o);o!==f&&(p(o),c(1));let m=e.length,h=Math.ceil(m/l),y=Math.max(1,Math.min(s,h));return h>0&&s>h&&c(h),{currentPage:y,pageSize:l,totalPages:h,totalItems:m,paginatedData:(0,u.useMemo)(()=>{let t=(y-1)*l,n=t+l;return e.slice(t,n)},[e,y,l]),goToPage:e=>{c(Math.max(1,Math.min(e,h)))},nextPage:()=>{y<h&&c(y+1)},previousPage:()=>{y>1&&c(y-1)},setPageSize:e=>{d(e),i&&_(i,e),c(1)},canGoNext:y<h,canGoPrevious:y>1}}var b=i.div`
  min-height: ${e=>e.$minHeight};
  width: fit-content;
  max-width: 100%;
  margin: 0 auto;
  padding: ${e=>e.theme.spacing.sm};
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  border-radius: ${e=>e.theme.spacing.sm};
  background: ${e=>e.theme.colors.surface};
  box-shadow: ${e=>e.theme.shadows.sm};
  transition: opacity ${e=>e.theme.animations.transitions.default};
  ${e=>e.$loading&&l`
    opacity: 0.7;
    pointer-events: none;
  `}

  & > table {
    width: auto;
    border-collapse: collapse;
    table-layout: auto;

    th {
      border-right: 1px solid ${e=>e.theme.colors.divider};

      &:last-child {
        border-right: none;
      }
    }

    td {
      padding: ${e=>e.theme.spacing.xs} ${e=>e.theme.spacing.sm};
      color: ${e=>e.theme.colors.textPrimary};
      font-size: ${e=>e.theme.typography.fontSize.sm};
      white-space: normal;
      overflow-wrap: break-word;
      word-break: break-word;
      text-overflow: ellipsis;
      border-right: 1px solid ${e=>e.theme.colors.divider};

      &:last-child {
        border-right: none;
      }
    }
  }

  ${e=>e.theme.mediaQueries.maxMobile} {
    padding: ${e=>e.theme.spacing.sm};
  }
`,x=i.tr`
  user-select: none;
  border-bottom: 1px solid ${e=>e.theme.colors.border};
  background: ${e=>e.theme.colors.surface};
  transition: background-color ${e=>e.theme.animations.transitions.default};

  &:hover {
    background: ${e=>e.theme.colors.hover};
  }

  &:last-child {
    border-bottom: none;
  }

  /* Zebra striping */
  &:nth-child(even) {
    background: ${e=>e.theme.colors.surfaceVariant};

    &:hover {
      background: ${e=>e.theme.colors.hover};
    }
  }
`;i.td`
  padding: ${e=>e.theme.spacing.sm} ${e=>e.theme.spacing.md};
  color: ${e=>e.theme.colors.textPrimary};
  font-size: ${e=>e.theme.typography.fontSize.sm};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  ${e=>e.theme.mediaQueries.maxMobile} {
    padding: ${e=>e.theme.spacing.xs} ${e=>e.theme.spacing.sm};
  }
`;var S=i.details`
  display: inline-block;
  margin-right: ${e=>e.theme.spacing.xs};
  margin-bottom: ${e=>e.theme.spacing.xxs};
  vertical-align: top;
  position: relative;

  &:last-child {
    margin-right: 0;
  }
`;i.summary`
  cursor: pointer;
  font-weight: ${e=>e.theme.typography.fontWeight.medium};
  user-select: none;
  padding: ${e=>e.theme.spacing.xxs} ${e=>e.theme.spacing.xs};
  list-style-position: outside;
  display: inline-block;
  border-radius: ${e=>e.theme.spacing.xxs};
  transition: background-color ${e=>e.theme.animations.transitions.default};

  &:hover {
    background-color: ${e=>e.theme.colors.hover};
  }

  ${S}[open] & {
    background-color: ${e=>e.theme.colors.pressed};
  }
`,i.ul`
  position: absolute;
  top: 100%;
  left: 0;
  z-index: 1000;
  min-width: 200px;
  margin: ${e=>e.theme.spacing.xs} 0 0 0;
  padding: ${e=>e.theme.spacing.sm} ${e=>e.theme.spacing.md} 
          ${e=>e.theme.spacing.sm} ${e=>e.theme.spacing.xl};
  font-size: ${e=>e.theme.typography.fontSize.sm};
  color: ${e=>e.theme.colors.textPrimary};
  list-style: disc;
  background-color: ${e=>e.theme.colors.surface};
  border: 1px solid ${e=>e.theme.colors.border};
  border-radius: ${e=>e.theme.spacing.xs};
  box-shadow: ${e=>e.theme.shadows.lg};
`,i.li`
  margin: ${e=>e.theme.spacing.xs} 0;
  padding-left: ${e=>e.theme.spacing.xs};
  color: ${e=>e.theme.colors.textPrimary};
`;var C=i.th`
  position: sticky;
  top: 0;
  z-index: 2;
  height: auto;
  padding: ${e=>e.theme.spacing.sm} ${e=>e.theme.spacing.md};
  color: ${e=>e.theme.colors.textPrimary};
  font-size: ${e=>e.theme.typography.fontSize.sm};
  font-weight: ${e=>e.theme.typography.fontWeight.medium};
  text-align: center;
  white-space: nowrap;
  word-wrap: break-word;
  background-color: ${e=>e.theme.colors.surfaceVariant};
  border-bottom: 1px solid ${e=>e.theme.colors.border};
  transition: background-color ${e=>e.theme.animations.transitions.default};
  user-select: none;
  ${e=>e.$width&&`width: ${e.$width};`}

  /* Sortable styles */
  ${e=>e.$isSortable&&l`
    cursor: pointer;

    &:hover {
      background-color: ${e=>e.theme.colors.hover};
    }

    &:active {
      background-color: ${e=>e.theme.colors.pressed};
    }
  `}

`,w=i.span`
  display: inline-flex;
  align-items: center;
  margin-left: ${e=>e.theme.spacing.xs};
  opacity: ${e=>e.$active?1:.3};
  color: ${e=>e.$active?e.theme.colors.primary:`inherit`};
  transition: opacity ${e=>e.theme.animations.transitions.fast},
              color ${e=>e.theme.animations.transitions.fast};

  svg {
    width: 16px;
    height: 16px;
  }
`,T=i.button`
  all: unset;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.colors.primary};
    outline-offset: 2px;
    border-radius: 2px;
  }
`,E=r();function D({column:e,sortColumn:t,sortDirection:n,onSort:r,width:i}){let a=t===e.key,s=e.sortable!==!1;function l(){s&&r(e.key)}return(0,E.jsxs)(C,{onClick:l,$isSortable:s,$width:i,scope:`col`,"aria-sort":s?a?n:`none`:void 0,children:[s?(0,E.jsx)(T,{type:`button`,onClick:e=>{e.stopPropagation(),l()},children:e.label}):(0,E.jsx)(`span`,{children:e.label}),s&&a&&(0,E.jsx)(w,{$active:a,children:a&&n===`ascending`?(0,E.jsx)(c,{size:16}):(0,E.jsx)(o,{size:16})})]})}var O=i.div`
  position: sticky;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${e=>e.theme.spacing.md};
  padding: ${e=>e.theme.spacing.md};
  background: ${e=>e.theme.colors.surface};
  border-top: 1px solid ${e=>e.theme.colors.divider};
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.1);
  z-index: 10;

  ${e=>e.theme.mediaQueries.maxMobile} {
    flex-direction: column;
    gap: ${e=>e.theme.spacing.sm};
  }
`,k=i.div`
  font-size: ${e=>e.theme.typography.fontSize.sm};
  color: ${e=>e.theme.colors.textSecondary};

  ${e=>e.theme.mediaQueries.maxMobile} {
    font-size: ${e=>e.theme.typography.fontSize.xs};
  }
`,A=i.div`
  display: flex;
  align-items: center;
  gap: ${e=>e.theme.spacing.xs};
`,j=i.button`
  min-width: 36px;
  height: 36px;
  padding: ${e=>e.theme.spacing.xs} ${e=>e.theme.spacing.sm};
  border: 1px solid ${e=>e.$active?e.theme.colors.primary:e.theme.colors.border};
  background: ${e=>e.$active?e.theme.colors.primary:e.theme.colors.surface};
  color: ${e=>e.$active?e.theme.colors.background:e.theme.colors.textPrimary};
  font-size: ${e=>e.theme.typography.fontSize.sm};
  font-weight: ${e=>e.$active?e.theme.typography.fontWeight.semibold:e.theme.typography.fontWeight.normal};
  border-radius: ${e=>e.theme.spacing.xs};
  cursor: pointer;
  transition: ${e=>e.theme.animations.transitions.default};
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover:not(:disabled) {
    background: ${e=>e.$active?e.theme.colors.primary:e.theme.colors.hover};
    border-color: ${e=>e.theme.colors.primary};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  &:focus-visible {
    outline: ${e=>e.theme.spacing.xxs} solid ${e=>e.theme.colors.primary};
    outline-offset: ${e=>e.theme.spacing.xxs};
  }

  ${e=>e.theme.mediaQueries.maxMobile} {
    min-width: 32px;
    height: 32px;
    padding: ${e=>e.theme.spacing.xxs} ${e=>e.theme.spacing.xs};
    font-size: ${e=>e.theme.typography.fontSize.xs};
  }
`,M=i.span`
  padding: 0 ${e=>e.theme.spacing.xs};
  color: ${e=>e.theme.colors.textSecondary};
  user-select: none;
`,N=i.div`
  display: flex;
  align-items: center;
  gap: ${e=>e.theme.spacing.sm};
  font-size: ${e=>e.theme.typography.fontSize.sm};
  color: ${e=>e.theme.colors.textSecondary};

  ${e=>e.theme.mediaQueries.maxMobile} {
    font-size: ${e=>e.theme.typography.fontSize.xs};
  }
`,P=i.select`
  padding: ${e=>e.theme.spacing.xs} ${e=>e.theme.spacing.sm};
  border: 1px solid ${e=>e.theme.colors.border};
  background: ${e=>e.theme.colors.surface};
  color: ${e=>e.theme.colors.textPrimary};
  font-size: ${e=>e.theme.typography.fontSize.sm};
  border-radius: ${e=>e.theme.spacing.xs};
  cursor: pointer;
  transition: ${e=>e.theme.animations.transitions.default};

  &:hover {
    border-color: ${e=>e.theme.colors.primary};
  }

  &:focus-visible {
    outline: ${e=>e.theme.spacing.xxs} solid ${e=>e.theme.colors.primary};
    outline-offset: ${e=>e.theme.spacing.xxs};
  }

  ${e=>e.theme.mediaQueries.maxMobile} {
    font-size: ${e=>e.theme.typography.fontSize.xs};
    padding: ${e=>e.theme.spacing.xxs} ${e=>e.theme.spacing.xs};
  }
`;function F({currentPage:e,totalPages:t,totalItems:n,pageSize:r,onPageChange:i,onPageSizeChange:o,canGoPrevious:c,canGoNext:l,pageSizeOptions:u=v}){let d=()=>{let n=[];if(t<=5)for(let e=1;e<=t;e++)n.push(e);else{n.push(1);let r=Math.max(2,e-1),i=Math.min(t-1,e+1);e<=3&&(i=4),e>=t-2&&(r=t-3),r>2&&n.push(`ellipsis`);for(let e=r;e<=i;e++)n.push(e);i<t-1&&n.push(`ellipsis`),n.push(t)}return n},f=(e-1)*r+1,p=Math.min(e*r,n);return(0,E.jsxs)(O,{children:[(0,E.jsxs)(k,{children:[`Mostrando `,f,` a `,p,` de `,n,` `,n===1?`item`:`itens`]}),(0,E.jsxs)(A,{children:[(0,E.jsx)(j,{onClick:()=>i(e-1),disabled:!c,"aria-label":`Página anterior`,children:(0,E.jsx)(a,{size:18})}),d().map((t,n)=>t===`ellipsis`?(0,E.jsx)(M,{children:`...`},`ellipsis-${n}`):(0,E.jsx)(j,{$active:t===e,onClick:()=>i(t),"aria-label":`Página ${t}`,"aria-current":t===e?`page`:void 0,children:t},t)),(0,E.jsx)(j,{onClick:()=>i(e+1),disabled:!l,"aria-label":`Próxima página`,children:(0,E.jsx)(s,{size:18})})]}),(0,E.jsxs)(N,{children:[(0,E.jsx)(`label`,{htmlFor:`page-size-select`,children:`Itens por página:`}),(0,E.jsx)(P,{id:`page-size-select`,value:r,onChange:e=>o(Number(e.target.value)),children:u.map(e=>(0,E.jsx)(`option`,{value:e,children:e},e))})]})]})}function I({data:e,columns:n,loading:r=!1,emptyMessage:i=`Nenhum item encontrado.`,sortColumn:a,sortDirection:o,onSort:s,renderActions:c,getRowKey:l=e=>e.id||String(Math.random()),pagination:u}){return r?(0,E.jsx)(t,{}):e.length===0?(0,E.jsx)(`div`,{style:{padding:`2rem`,textAlign:`center`,color:`var(--text-secondary)`,background:`var(--surface)`,borderRadius:`8px`,boxShadow:`0 1px 3px rgba(0,0,0,0.1)`},children:i}):(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(b,{children:(0,E.jsxs)(`table`,{children:[(0,E.jsx)(`thead`,{children:(0,E.jsxs)(x,{children:[n.map((e,t)=>(0,E.jsx)(D,{column:{key:e.key,label:e.label,sortable:e.sortable??!0},sortColumn:a,sortDirection:o||`ascending`,onSort:e=>s&&s(e)},String(e.key||`action-${t}`))),c&&(0,E.jsx)(D,{column:{label:`Ações`,sortable:!1},sortColumn:a,sortDirection:o||`ascending`,onSort:()=>{}})]})}),(0,E.jsx)(`tbody`,{children:e.map(e=>(0,E.jsxs)(x,{children:[n.map((t,n)=>(0,E.jsx)(`td`,{children:t.render?t.render(e):String(e[t.key]??``)},String(t.key||`cell-${n}`))),c&&c(e)]},l(e)))})]})}),u&&(0,E.jsx)(F,{currentPage:u.currentPage,totalPages:u.totalPages,totalItems:u.totalItems,pageSize:u.pageSize,onPageChange:u.onPageChange,onPageSizeChange:u.onPageSizeChange,canGoPrevious:u.canGoPrevious,canGoNext:u.canGoNext,pageSizeOptions:u.pageSizeOptions})]})}export{y as a,m as c,x as i,D as n,g as o,b as r,_ as s,I as t};