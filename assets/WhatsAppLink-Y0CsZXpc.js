import{j as r}from"./react-Dlav_2yw.js";import{ak as o,T as p}from"./vendor-DtCMEsGU.js";import{w as c,f as l}from"./salesStats-Be0Upuql.js";const d=p.a`
  display: inline-flex;
  align-items: center;
  gap: ${e=>e.theme.spacing.xs};
  /* WhatsApp greens with readable contrast (>= 4.5:1) on every surface where the link appears,
     hover and cream backgrounds included: light #095c2e 4.5–7.9:1, dark #25d366 6.5–9.5:1 */
  color: ${e=>e.theme.isDark?"#25d366":"#095c2e"};
  text-decoration: none;
  white-space: nowrap;

  &:hover {
    text-decoration: underline;
  }
`;function k({phone:e,name:a,message:s,showNumber:t=!1}){const n=c(e,s);return n?r.jsxs(d,{href:n,target:"_blank",rel:"noopener noreferrer","aria-label":`Abrir conversa no WhatsApp${a?` com ${a}`:""}`,title:"Abrir conversa no WhatsApp",onClick:i=>i.stopPropagation(),children:[r.jsx(o,{size:18,"aria-hidden":!0}),t&&l(e)]}):t&&e?r.jsx("span",{children:e}):null}export{k as W};
