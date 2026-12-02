import{n as e}from"./react-bGbLlGqK.js";import{L as t,l as n,s as r,z as i}from"./vendor-nF8jv2TO.js";var a={small:i`
    padding: ${e=>e.theme.spacing.xs} ${e=>e.theme.spacing.sm};
    font-size: ${e=>e.theme.typography.fontSize.xs};
  `,medium:i`
    padding: ${e=>e.theme.spacing.xs} ${e=>e.theme.spacing.md};
    font-size: ${e=>e.theme.typography.fontSize.sm};
  `},o={primary:i`
    background: ${e=>e.theme.colors.primaryLight};
    color: ${e=>e.theme.colors.primary};
  `,secondary:i`
    background: ${e=>e.theme.colors.secondaryLight};
    color: ${e=>e.theme.colors.secondary};
  `,success:i`
    background: ${e=>e.theme.colors.successLight};
    color: ${e=>e.theme.colors.successDark};
  `,warning:i`
    background: ${e=>e.theme.colors.warningLight};
    color: ${e=>e.theme.colors.warningDark};
  `,error:i`
    background: ${e=>e.theme.colors.errorLight};
    color: ${e=>e.theme.colors.errorDark};
  `,info:i`
    background: ${e=>e.theme.colors.infoLight};
    color: ${e=>e.theme.colors.infoDark};
  `,neutral:i`
    background: ${e=>e.theme.colors.surfaceVariant};
    color: ${e=>e.theme.colors.textPrimary};
  `},s=t.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: ${e=>e.theme.typography.fontFamily.sans};
  font-weight: ${e=>e.theme.typography.fontWeight.medium};
  border-radius: ${e=>e.theme.spacing.xs};
  white-space: nowrap;
  transition: ${e=>e.theme.animations.transitions.default};
  
  /* Size */
  ${e=>a[e.size||`medium`]}
  
  /* Variant */
  ${e=>o[e.variant||`neutral`]}
`;s.defaultProps={size:`medium`,variant:`neutral`};var c=t.div`
  position: relative;
  display: flex;
  align-items: center;
  max-width: 500px;

  ${e=>e.theme.mediaQueries.maxTablet} {
    max-width: 100%;
  }
`,l=t.div`
  position: absolute;
  left: ${e=>e.theme.spacing.md};
  font-size: ${e=>e.theme.typography.fontSize.xl};
  color: ${e=>e.theme.colors.textTertiary};
  pointer-events: none;
  display: flex;
  align-items: center;
`,u=t.input`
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
`,d=t.button`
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
`,f=e();function p({value:e,onChange:t,placeholder:i=`Buscar...`}){return(0,f.jsxs)(c,{children:[(0,f.jsx)(l,{children:(0,f.jsx)(n,{})}),(0,f.jsx)(u,{type:`text`,value:e,onChange:e=>t(e.target.value),placeholder:`Buscar`,title:i}),e&&(0,f.jsx)(d,{type:`button`,onClick:()=>t(``),"aria-label":`Limpar busca`,children:(0,f.jsx)(r,{})})]})}export{s as n,p as t};