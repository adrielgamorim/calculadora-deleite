import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{n as t,r as n}from"./react-select-D3GeTV7r.js";import{E as r,L as i,_ as a,g as o,v as s}from"./vendor-nF8jv2TO.js";import{mt as c,pt as l,s as u}from"./index-DL59bv05.js";import{n as d}from"./react-bGbLlGqK.js";var f=e(n(),1),p=e(t(),1),m=i.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1000;
  animation: ${c} 0.15s ease-out;
`,h=i.div`
  position: fixed;
  top: ${e=>e.$top}px;
  left: ${e=>e.$left}px;
  background: ${e=>e.theme.colors.surface};
  border-radius: ${e=>e.theme.spacing.sm};
  box-shadow: ${e=>e.theme.shadows.xl};
  z-index: 1001;
  min-width: 200px;
  animation: ${c} ${e=>e.theme.animations.duration.fast} ${e=>e.theme.animations.easing.easeOut};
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
`,g=i.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: ${e=>e.theme.spacing.md};
  border-bottom: 1px solid ${e=>e.theme.colors.divider};

  ${e=>e.theme.mediaQueries.maxMobile} {
    padding: ${e=>e.theme.spacing.sm};
  }
`,_=i.h3`
  margin: 0;
  font-size: ${e=>e.theme.typography.fontSize.base};
  font-weight: ${e=>e.theme.typography.fontWeight.semibold};
  color: ${e=>e.theme.colors.textPrimary};
`,v=i.button`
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
`,y=i.div`
  padding: ${e=>e.theme.spacing.md};

  ${e=>e.theme.mediaQueries.maxMobile} {
    padding: ${e=>e.theme.spacing.sm};
  }
`,b=d();function x({isOpen:e,onClose:t,title:n,children:r,anchorEl:i}){let[a,o]=(0,f.useState)({top:0,left:0}),s=(0,f.useRef)(null);return(0,f.useEffect)(()=>{if(e&&i&&s.current){let e=i.getBoundingClientRect(),t=s.current.getBoundingClientRect(),n=e.top+e.height/2-t.height/2,r=e.right+24;r+t.width>window.innerWidth-8&&(r=e.left-t.width-8),r<8&&(r=e.right+8),n+t.height>window.innerHeight-8&&(n=window.innerHeight-t.height-8),n<8&&(n=8),o({top:n,left:r})}},[e,i]),(0,f.useEffect)(()=>{let n=n=>{n.key===`Escape`&&e&&t()};return document.addEventListener(`keydown`,n),()=>document.removeEventListener(`keydown`,n)},[e,t]),e?(0,p.createPortal)((0,b.jsx)(m,{onClick:t,children:(0,b.jsxs)(h,{ref:s,$top:a.top,$left:a.left,onClick:e=>e.stopPropagation(),children:[n&&(0,b.jsxs)(g,{children:[(0,b.jsx)(_,{children:n}),(0,b.jsx)(v,{onClick:t,"aria-label":`Fechar`,children:`×`})]}),(0,b.jsx)(y,{children:r})]})}),document.body):null}var S=i.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.spacing.xs};
`,C=i.p`
  margin: 0;
  font-size: ${e=>e.theme.typography.fontSize.base};
  color: ${e=>e.theme.colors.textSecondary};
  text-align: center;
`;function w({isOpen:e,onClose:t,onEdit:n,onDelete:r,onDuplicate:i,itemName:c,anchorEl:d}){function f(){n(),t()}function p(){i?.(),t()}function m(){r(),t()}return(0,b.jsx)(x,{isOpen:e,onClose:t,title:`Ações`,anchorEl:d,children:(0,b.jsxs)(S,{children:[(0,b.jsxs)(C,{children:[`O que você deseja fazer`,c?` com "${c}"`:``,`?`]}),(0,b.jsxs)(u,{align:`center`,children:[(0,b.jsxs)(l,{onClick:f,variant:`primary`,children:[(0,b.jsx)(a,{size:20}),`Editar`]}),i&&(0,b.jsxs)(l,{onClick:p,variant:`secondary`,children:[(0,b.jsx)(s,{size:20}),`Duplicar`]}),(0,b.jsxs)(l,{onClick:m,variant:`danger`,children:[(0,b.jsx)(o,{size:20}),`Deletar`]})]})]})})}var T=i.td`
  text-align: center;
  vertical-align: middle;
`,E=i.button`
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
`;function D({handleEdit:e,handleDelete:t,handleDuplicate:n,itemName:i}){let[a,o]=(0,f.useState)(!1),s=(0,f.useRef)(null),[c,l]=(0,f.useState)(null);function u(){l(s.current),o(!0)}function d(){o(!1)}return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(T,{children:(0,b.jsx)(E,{ref:s,onClick:u,"aria-label":i?`Ações de ${i}`:`Ações`,children:(0,b.jsx)(r,{size:24})})}),(0,b.jsx)(w,{isOpen:a,onClose:d,onEdit:()=>{s.current?.focus(),e?.()},onDelete:()=>{s.current?.focus(),t?.()},onDuplicate:n&&(()=>{s.current?.focus(),n()}),itemName:i,anchorEl:c})]})}export{D as t};