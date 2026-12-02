import{r as h,j as m}from"./react-Dlav_2yw.js";import{S as p,T as o,as as u,at as x}from"./vendor-DtCMEsGU.js";const f=/^-?(\d{1,3}(\.\d{3})+|\d+)(,\d+)?$/;function d(e){if(typeof e=="number")return e;if(typeof e=="string"){const t=e.replace(/^R\$\s*/,"").trim();return f.test(t)?parseFloat(t.replace(/\./g,"").replace(",",".")):e}return e==null?"":JSON.stringify(e)}function b(e,t){const r=d(e),i=d(t);return typeof r=="number"&&typeof i=="number"?r-i:String(r).localeCompare(String(i),"pt-BR",{sensitivity:"base",numeric:!0})}function P(e){const[t,r]=h.useState(null),[i,a]=h.useState("ascending"),c=h.useMemo(()=>{if(!t)return e;const n=i==="ascending"?1:-1;return[...e].sort((l,$)=>n*b(l[t],$[t]))},[e,t,i]),s=h.useCallback(n=>{a(l=>t===n&&l==="ascending"?"descending":"ascending"),r(n)},[t]);return{data:c,sortColumn:t,sortDirection:i,handleSort:s}}const g="calculadora-deleite:";function C(e,t,r){try{const i=localStorage.getItem(g+e);if(i===null)return t;const a=JSON.parse(i);return r(a)?a:t}catch{return t}}function j(e,t){try{localStorage.setItem(g+e,JSON.stringify(t))}catch{}}const M=o.div`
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
  ${e=>e.$loading&&p`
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
`,I=o.tr`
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
`;o.td`
  padding: ${e=>e.theme.spacing.sm} ${e=>e.theme.spacing.md};
  color: ${e=>e.theme.colors.textPrimary};
  font-size: ${e=>e.theme.typography.fontSize.sm};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  ${e=>e.theme.mediaQueries.maxMobile} {
    padding: ${e=>e.theme.spacing.xs} ${e=>e.theme.spacing.sm};
  }
`;const y=o.details`
  display: inline-block;
  margin-right: ${e=>e.theme.spacing.xs};
  margin-bottom: ${e=>e.theme.spacing.xxs};
  vertical-align: top;
  position: relative;

  &:last-child {
    margin-right: 0;
  }
`;o.summary`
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

  ${y}[open] & {
    background-color: ${e=>e.theme.colors.pressed};
  }
`;o.ul`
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
`;o.li`
  margin: ${e=>e.theme.spacing.xs} 0;
  padding-left: ${e=>e.theme.spacing.xs};
  color: ${e=>e.theme.colors.textPrimary};
`;const w=o.th`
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
  ${e=>e.$isSortable&&p`
    cursor: pointer;

    &:hover {
      background-color: ${t=>t.theme.colors.hover};
    }

    &:active {
      background-color: ${t=>t.theme.colors.pressed};
    }
  `}

`,S=o.span`
  display: inline-flex;
  align-items: center;
  margin-left: ${e=>e.theme.spacing.xs};
  opacity: ${e=>e.$active?1:.3};
  color: ${e=>e.$active?e.theme.colors.primary:"inherit"};
  transition: opacity ${e=>e.theme.animations.transitions.fast},
              color ${e=>e.theme.animations.transitions.fast};

  svg {
    width: 16px;
    height: 16px;
  }
`,v=o.button`
  all: unset;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.colors.primary};
    outline-offset: 2px;
    border-radius: 2px;
  }
`;function Q({column:e,sortColumn:t,sortDirection:r,onSort:i,width:a}){const c=t===e.key,s=e.sortable!==!1;function n(){s&&i(e.key)}return m.jsxs(w,{onClick:n,$isSortable:s,$width:a,scope:"col","aria-sort":s?c?r:"none":void 0,children:[s?m.jsx(v,{type:"button",onClick:l=>{l.stopPropagation(),n()},children:e.label}):m.jsx("span",{children:e.label}),s&&c&&m.jsx(S,{$active:c,children:c&&r==="ascending"?m.jsx(u,{size:16}):m.jsx(x,{size:16})})]})}const R=o.div`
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
`,E=o.div`
  font-size: ${e=>e.theme.typography.fontSize.sm};
  color: ${e=>e.theme.colors.textSecondary};

  ${e=>e.theme.mediaQueries.maxMobile} {
    font-size: ${e=>e.theme.typography.fontSize.xs};
  }
`,T=o.div`
  display: flex;
  align-items: center;
  gap: ${e=>e.theme.spacing.xs};
`,N=o.button`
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
`,W=o.span`
  padding: 0 ${e=>e.theme.spacing.xs};
  color: ${e=>e.theme.colors.textSecondary};
  user-select: none;
`,B=o.div`
  display: flex;
  align-items: center;
  gap: ${e=>e.theme.spacing.sm};
  font-size: ${e=>e.theme.typography.fontSize.sm};
  color: ${e=>e.theme.colors.textSecondary};

  ${e=>e.theme.mediaQueries.maxMobile} {
    font-size: ${e=>e.theme.typography.fontSize.xs};
  }
`,H=o.select`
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
`;export{R as P,M as T,I as a,Q as b,E as c,T as d,N as e,W as f,B as g,H as h,C as r,P as u,j as w};
