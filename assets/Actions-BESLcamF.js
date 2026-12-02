import{r as p,j as t,b as C}from"./react-Dlav_2yw.js";import{r as E,w as M,P as R,c as I,d as D,e as v,f as A,g as T,h as B,T as F,a as S,b as k}from"./Pagination.styled-BIedQ75z.js";import{o as O,ad as z,p as G,B as P}from"./index-BQEWrcbT.js";import{an as L,ao as H,T as b,ap as K,aq as N,ac as q,ar as Q}from"./vendor-DtCMEsGU.js";const w=[10,25,50,100];function xe(e,o={}){const{initialPage:x=1,initialPageSize:l=10,storageKey:r,pageSizeOptions:u=w,resetKey:c}=o,[d,s]=p.useState(x),[n,a]=p.useState(()=>r?E(r,l,f=>typeof f=="number"&&u.includes(f)):l),[h,i]=p.useState(c);c!==h&&(i(c),s(1));const $=e.length,m=Math.ceil($/n),g=Math.max(1,Math.min(d,m));m>0&&d>m&&s(m);const j=p.useMemo(()=>{const f=(g-1)*n,y=f+n;return e.slice(f,y)},[e,g,n]);return{currentPage:g,pageSize:n,totalPages:m,totalItems:$,paginatedData:j,goToPage:f=>{const y=Math.max(1,Math.min(f,m));s(y)},nextPage:()=>{g<m&&s(g+1)},previousPage:()=>{g>1&&s(g-1)},setPageSize:f=>{a(f),r&&M(r,f),s(1)},canGoNext:g<m,canGoPrevious:g>1}}function _({currentPage:e,totalPages:o,totalItems:x,pageSize:l,onPageChange:r,onPageSizeChange:u,canGoPrevious:c,canGoNext:d,pageSizeOptions:s=w}){const n=()=>{const i=[];if(o<=5)for(let m=1;m<=o;m++)i.push(m);else{i.push(1);let m=Math.max(2,e-1),g=Math.min(o-1,e+1);e<=3&&(g=4),e>=o-2&&(m=o-3),m>2&&i.push("ellipsis");for(let j=m;j<=g;j++)i.push(j);g<o-1&&i.push("ellipsis"),i.push(o)}return i},a=(e-1)*l+1,h=Math.min(e*l,x);return t.jsxs(R,{children:[t.jsxs(I,{children:["Mostrando ",a," a ",h," de ",x," ",x===1?"item":"itens"]}),t.jsxs(D,{children:[t.jsx(v,{onClick:()=>r(e-1),disabled:!c,"aria-label":"Página anterior",children:t.jsx(L,{size:18})}),n().map((i,$)=>i==="ellipsis"?t.jsx(A,{children:"..."},`ellipsis-${$}`):t.jsx(v,{$active:i===e,onClick:()=>r(i),"aria-label":`Página ${i}`,"aria-current":i===e?"page":void 0,children:i},i)),t.jsx(v,{onClick:()=>r(e+1),disabled:!d,"aria-label":"Próxima página",children:t.jsx(H,{size:18})})]}),t.jsxs(T,{children:[t.jsx("label",{htmlFor:"page-size-select",children:"Itens por página:"}),t.jsx(B,{id:"page-size-select",value:l,onChange:i=>u(Number(i.target.value)),children:s.map(i=>t.jsx("option",{value:i,children:i},i))})]})]})}function ue({data:e,columns:o,loading:x=!1,emptyMessage:l="Nenhum item encontrado.",sortColumn:r,sortDirection:u,onSort:c,renderActions:d,getRowKey:s=a=>a.id||String(Math.random()),pagination:n}){return x?t.jsx(O,{}):e.length===0?t.jsx("div",{style:{padding:"2rem",textAlign:"center",color:"var(--text-secondary)",background:"var(--surface)",borderRadius:"8px",boxShadow:"0 1px 3px rgba(0,0,0,0.1)"},children:l}):t.jsxs(t.Fragment,{children:[t.jsx(F,{children:t.jsxs("table",{children:[t.jsx("thead",{children:t.jsxs(S,{children:[o.map((a,h)=>t.jsx(k,{column:{key:a.key,label:a.label,sortable:a.sortable??!0},sortColumn:r,sortDirection:u||"ascending",onSort:i=>c&&c(i)},String(a.key||`action-${h}`))),d&&t.jsx(k,{column:{label:"Ações",sortable:!1},sortColumn:r,sortDirection:u||"ascending",onSort:()=>{}})]})}),t.jsx("tbody",{children:e.map(a=>t.jsxs(S,{children:[o.map((h,i)=>t.jsx("td",{children:h.render?h.render(a):String(a[h.key]??"")},String(h.key||`cell-${i}`))),d&&d(a)]},s(a)))})]})}),n&&t.jsx(_,{currentPage:n.currentPage,totalPages:n.totalPages,totalItems:n.totalItems,pageSize:n.pageSize,onPageChange:n.onPageChange,onPageSizeChange:n.onPageSizeChange,canGoPrevious:n.canGoPrevious,canGoNext:n.canGoNext,pageSizeOptions:n.pageSizeOptions})]})}const V=b.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1000;
  animation: ${z} 0.15s ease-out;
`,W=b.div`
  position: fixed;
  top: ${e=>e.$top}px;
  left: ${e=>e.$left}px;
  background: ${e=>e.theme.colors.surface};
  border-radius: ${e=>e.theme.spacing.sm};
  box-shadow: ${e=>e.theme.shadows.xl};
  z-index: 1001;
  min-width: 200px;
  animation: ${z} ${e=>e.theme.animations.duration.fast} ${e=>e.theme.animations.easing.easeOut};
  transform-origin: top left;
  transition: transform ${e=>e.theme.animations.duration.fast} ${e=>e.theme.animations.easing.easeOut},
              opacity ${e=>e.theme.animations.duration.fast} ${e=>e.theme.animations.easing.easeOut};

  &:hover {
    transform: translateY(-2px);
  }

  /* Mobile: center on screen */
  ${e=>e.theme.mediaQueries.maxMobile} {
    top: 50% !important;
    left: 50% !important;
    transform: translate(-50%, -50%);
    width: 90%;
    max-width: 280px;
  }
`,U=b.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: ${e=>e.theme.spacing.md};
  border-bottom: 1px solid ${e=>e.theme.colors.divider};

  ${e=>e.theme.mediaQueries.maxMobile} {
    padding: ${e=>e.theme.spacing.sm};
  }
`,Y=b.h3`
  margin: 0;
  font-size: ${e=>e.theme.typography.fontSize.base};
  font-weight: ${e=>e.theme.typography.fontWeight.semibold};
  color: ${e=>e.theme.colors.textPrimary};
`,Z=b.button`
  background: none;
  border: none;
  font-size: 1.5rem;
  line-height: 1;
  color: ${e=>e.theme.colors.textSecondary};
  cursor: pointer;
  padding: 0;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: ${e=>e.theme.spacing.xs};
  transition: ${e=>e.theme.animations.transitions.default};

  &:hover {
    background-color: ${e=>e.theme.colors.hover};
    color: ${e=>e.theme.colors.textPrimary};
  }

  &:focus-visible {
    outline: ${e=>e.theme.spacing.xxs} solid ${e=>e.theme.colors.primary};
    outline-offset: ${e=>e.theme.spacing.xxs};
  }
`,J=b.div`
  padding: ${e=>e.theme.spacing.md};

  ${e=>e.theme.mediaQueries.maxMobile} {
    padding: ${e=>e.theme.spacing.sm};
  }
`;function X({isOpen:e,onClose:o,title:x,children:l,anchorEl:r}){const[u,c]=p.useState({top:0,left:0}),d=p.useRef(null);return p.useEffect(()=>{if(e&&r&&d.current){const s=r.getBoundingClientRect(),n=d.current.getBoundingClientRect();let a=s.top+s.height/2-n.height/2,h=s.right+24;h+n.width>window.innerWidth-8&&(h=s.left-n.width-8),h<8&&(h=s.right+8),a+n.height>window.innerHeight-8&&(a=window.innerHeight-n.height-8),a<8&&(a=8),c({top:a,left:h})}},[e,r]),p.useEffect(()=>{const s=n=>{n.key==="Escape"&&e&&o()};return document.addEventListener("keydown",s),()=>document.removeEventListener("keydown",s)},[e,o]),e?C.createPortal(t.jsx(V,{onClick:o,children:t.jsxs(W,{ref:d,$top:u.top,$left:u.left,onClick:s=>s.stopPropagation(),children:[x&&t.jsxs(U,{children:[t.jsx(Y,{children:x}),t.jsx(Z,{onClick:o,"aria-label":"Fechar",children:"×"})]}),t.jsx(J,{children:l})]})}),document.body):null}const ee=b.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.spacing.xs};
`,te=b.p`
  margin: 0;
  font-size: ${e=>e.theme.typography.fontSize.base};
  color: ${e=>e.theme.colors.textSecondary};
  text-align: center;
`;function ne({isOpen:e,onClose:o,onEdit:x,onDelete:l,onDuplicate:r,itemName:u,anchorEl:c}){function d(){x(),o()}function s(){r?.(),o()}function n(){l(),o()}return t.jsx(X,{isOpen:e,onClose:o,title:"Ações",anchorEl:c,children:t.jsxs(ee,{children:[t.jsxs(te,{children:["O que você deseja fazer",u?` com "${u}"`:"","?"]}),t.jsxs(G,{align:"center",children:[t.jsxs(P,{onClick:d,variant:"primary",children:[t.jsx(K,{size:20}),"Editar"]}),r&&t.jsxs(P,{onClick:s,variant:"secondary",children:[t.jsx(N,{size:20}),"Duplicar"]}),t.jsxs(P,{onClick:n,variant:"danger",children:[t.jsx(q,{size:20}),"Deletar"]})]})]})})}const ie=b.td`
  text-align: center;
  vertical-align: middle;
`,se=b.button`
  background: none;
  border: none;
  padding: ${e=>e.theme.spacing.xs};
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: ${e=>e.theme.colors.textSecondary};
  border-radius: 50%;
  transition: ${e=>e.theme.animations.transitions.default};

  &:hover {
    background-color: ${e=>e.theme.colors.hover};
    color: ${e=>e.theme.colors.textPrimary};
  }

  &:active {
    background-color: ${e=>e.theme.colors.pressed};
  }

  &:focus-visible {
    outline: ${e=>e.theme.spacing.xxs} solid ${e=>e.theme.colors.primary};
    outline-offset: ${e=>e.theme.spacing.xxs};
  }
`;function ge({handleEdit:e,handleDelete:o,handleDuplicate:x,itemName:l}){const[r,u]=p.useState(!1),c=p.useRef(null);function d(){u(!0)}function s(){u(!1)}return t.jsxs(t.Fragment,{children:[t.jsx(ie,{children:t.jsx(se,{ref:c,onClick:d,"aria-label":l?`Ações de ${l}`:"Ações",children:t.jsx(Q,{size:24})})}),t.jsx(ne,{isOpen:r,onClose:s,onEdit:()=>{c.current?.focus(),e?.()},onDelete:()=>{c.current?.focus(),o?.()},onDuplicate:x&&(()=>{c.current?.focus(),x()}),itemName:l,anchorEl:c.current})]})}export{ge as A,ue as E,xe as u};
