import{j as o}from"./react-Dlav_2yw.js";import{T as r,al as n,am as c,S as t}from"./vendor-DtCMEsGU.js";const l=r.div`
  position: relative;
  display: flex;
  align-items: center;
  max-width: 500px;

  ${e=>e.theme.mediaQueries.maxTablet} {
    max-width: 100%;
  }
`,m=r.div`
  position: absolute;
  left: ${e=>e.theme.spacing.md};
  font-size: ${e=>e.theme.typography.fontSize.xl};
  color: ${e=>e.theme.colors.textTertiary};
  pointer-events: none;
  display: flex;
  align-items: center;
`,h=r.input`
  width: 100%;
  padding: ${e=>e.theme.spacing.sm} ${e=>e.theme.spacing.md};
  padding-left: 48px;
  padding-right: 32px;
  font-size: ${e=>e.theme.typography.fontSize.base};
  font-family: ${e=>e.theme.typography.fontFamily.sans};
  border: ${e=>e.theme.spacing.xxs} solid ${e=>e.theme.colors.border};
  border-radius: ${e=>e.theme.spacing.sm};
  background: ${e=>e.theme.colors.surface};
  color: ${e=>e.theme.colors.textPrimary};
  outline: none;
  transition: ${e=>e.theme.animations.transitions.default};

  &:focus {
    border-color: ${e=>e.theme.colors.primary};
    box-shadow: 0 0 0 3px ${e=>e.theme.colors.focus};
  }

  &::placeholder {
    color: ${e=>e.theme.colors.textTertiary};
  }
`,p=r.button`
  position: absolute;
  right: ${e=>e.theme.spacing.xs};
  background: none;
  border: none;
  padding: ${e=>e.theme.spacing.xs};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${e=>e.theme.colors.textTertiary};
  font-size: ${e=>e.theme.typography.fontSize.xl};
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
`;function f({value:e,onChange:s,placeholder:i="Buscar..."}){return o.jsxs(l,{children:[o.jsx(m,{children:o.jsx(n,{})}),o.jsx(h,{type:"text",value:e,onChange:a=>s(a.target.value),placeholder:"Buscar",title:i}),e&&o.jsx(p,{type:"button",onClick:()=>s(""),"aria-label":"Limpar busca",children:o.jsx(c,{})})]})}const d={small:t`
    padding: ${e=>e.theme.spacing.xs} ${e=>e.theme.spacing.sm};
    font-size: ${e=>e.theme.typography.fontSize.xs};
  `,medium:t`
    padding: ${e=>e.theme.spacing.xs} ${e=>e.theme.spacing.md};
    font-size: ${e=>e.theme.typography.fontSize.sm};
  `},g={primary:t`
    background: ${e=>e.theme.colors.primaryLight};
    color: ${e=>e.theme.colors.primary};
  `,secondary:t`
    background: ${e=>e.theme.colors.secondaryLight};
    color: ${e=>e.theme.colors.secondary};
  `,success:t`
    background: ${e=>e.theme.colors.successLight};
    color: ${e=>e.theme.colors.successDark};
  `,warning:t`
    background: ${e=>e.theme.colors.warningLight};
    color: ${e=>e.theme.colors.warningDark};
  `,error:t`
    background: ${e=>e.theme.colors.errorLight};
    color: ${e=>e.theme.colors.errorDark};
  `,info:t`
    background: ${e=>e.theme.colors.infoLight};
    color: ${e=>e.theme.colors.infoDark};
  `,neutral:t`
    background: ${e=>e.theme.colors.surfaceVariant};
    color: ${e=>e.theme.colors.textPrimary};
  `},u=r.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: ${e=>e.theme.typography.fontFamily.sans};
  font-weight: ${e=>e.theme.typography.fontWeight.medium};
  border-radius: ${e=>e.theme.spacing.xs};
  white-space: nowrap;
  transition: ${e=>e.theme.animations.transitions.default};
  
  /* Size */
  ${e=>d[e.size||"medium"]}
  
  /* Variant */
  ${e=>g[e.variant||"neutral"]}
`;u.defaultProps={size:"medium",variant:"neutral"};export{u as B,f as S};
