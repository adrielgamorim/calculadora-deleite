import{L as e,t}from"./vendor-nF8jv2TO.js";import{l as n,u as r}from"./salesStats-DSDuqWxU.js";import{n as i}from"./react-bGbLlGqK.js";var a=i(),o=e.a`
  display: inline-flex;
  align-items: center;
  gap: ${e=>e.theme.spacing.xs};
  /* WhatsApp greens with readable contrast (>= 4.5:1) on every surface where the link appears,
     hover and cream backgrounds included: light #095c2e 4.5–7.9:1, dark #25d366 6.5–9.5:1 */
  color: ${e=>e.theme.isDark?`#25d366`:`#095c2e`};
  text-decoration: none;
  white-space: nowrap;

  &:hover {
    text-decoration: underline;
  }
`;function s({phone:e,name:i,message:s,showNumber:c=!1}){let l=r(e,s);return l?(0,a.jsxs)(o,{href:l,target:`_blank`,rel:`noopener noreferrer`,"aria-label":`Abrir conversa no WhatsApp${i?` com ${i}`:``}`,title:`Abrir conversa no WhatsApp`,onClick:e=>e.stopPropagation(),children:[(0,a.jsx)(t,{size:18,"aria-hidden":!0}),c&&n(e)]}):c&&e?(0,a.jsx)(`span`,{children:e}):null}export{s as t};