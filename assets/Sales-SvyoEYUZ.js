import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{r as t}from"./react-select-D3GeTV7r.js";import{L as n,S as r,d as i,f as a,g as o,h as s,p as c,w as l,y as ee,z as u}from"./vendor-nF8jv2TO.js";import{A as te,C as d,D as ne,E as f,F as p,I as m,L as re,M as ie,N as h,O as g,P as _,Q as v,R as ae,S as y,T as oe,Z as b,_ as x,a as S,b as se,c as C,ct as ce,d as le,dt as ue,f as de,ft as fe,g as pe,j as me,k as w,l as T,lt as he,m as E,n as ge,nt as D,o as O,ot as k,p as _e,pt as A,r as j,s as ve,t as ye,u as M,ut as be,v as xe,w as N,x as Se,y as P}from"./index-DL59bv05.js";import{n as F,t as Ce}from"./SearchBar-C2NrCkIs.js";import{t as we}from"./Actions-C7bExP6_.js";import{t as Te}from"./WhatsAppLink-DT-yZU-t.js";import{n as Ee}from"./react-bGbLlGqK.js";import{a as De,c as I,t as Oe}from"./table-CAmMA1CR.js";import{a as L,o as ke,r as R}from"./salesStats-DSDuqWxU.js";var z=e(t(),1),B=Ee(),V=n.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: ${e=>e.theme.spacing.md};
`,Ae=n.div`
  display: grid;
  grid-template-columns: 120px minmax(160px, 2fr) 80px 110px 110px auto;
  gap: ${e=>e.theme.spacing.sm};
  align-items: end;
  padding: ${e=>e.theme.spacing.sm};
  border: 1px solid ${e=>e.theme.colors.border};
  border-radius: 8px;
  margin-bottom: ${e=>e.theme.spacing.sm};

  @media (max-width: 720px) {
    grid-template-columns: 1fr 1fr;
  }
`,H=n.label`
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: ${e=>e.theme.typography.fontSize.sm};
`,je=n.textarea`
  width: 100%;
  min-height: 70px;
  padding: ${e=>e.theme.spacing.sm};
  border: 1px solid ${e=>e.theme.colors.border};
  border-radius: 8px;
  background: ${e=>e.theme.colors.surface};
  color: ${e=>e.theme.colors.textPrimary};
  font: inherit;
`,U=n.dl`
  display: grid;
  grid-template-columns: auto auto;
  justify-content: end;
  gap: 2px ${e=>e.theme.spacing.lg};
  margin: ${e=>e.theme.spacing.md} 0 0;

  dt { text-align: right; }
  dd { margin: 0; text-align: right; font-weight: 600; }
`,Me=n.label`
  display: inline-flex;
  align-items: center;
  gap: ${e=>e.theme.spacing.xs};
`,W=e=>e===void 0?``:String(Math.round(e*100)/100).replace(`.`,`,`),G=(e,t)=>{let n=v.parseDecimal(e.trim()||`x`);return Number.isFinite(n)?n:t},K=1;function Ne(e){return{key:K++,kind:e?.kind??`cake`,refId:e?.refId??``,description:e?.description??``,quantity:String(e?.quantity??1),unitPrice:W(e?.unitPrice),unitCost:W(e?.unitCost)}}function q(e){return{kind:e.kind,refId:e.refId||void 0,description:e.description,quantity:G(e.quantity,0),unitPrice:G(e.unitPrice,NaN),unitCost:e.unitCost.trim()?G(e.unitCost,NaN):void 0}}function Pe({initialValues:e,isEditing:t,cakes:n,bundles:r,sizesById:a,config:s,customers:c,orders:l,onSubmit:ee}){let[u,ne]=(0,z.useState)(e.name),[f,p]=(0,z.useState)(e.customerPhone??``),[m,re]=(0,z.useState)({phone:``,address:``}),[v,ae]=(0,z.useState)(!1),[x,ce]=(0,z.useState)(e.channel),[le,ue]=(0,z.useState)(e.orderDate),[de,fe]=(0,z.useState)(e.dueDate),[pe,me]=(0,z.useState)(e.dueTime??``),[w,he]=(0,z.useState)(e.fulfillment),[E,ge]=(0,z.useState)(e.address??``),[k,_e]=(0,z.useState)(W(e.deliveryFee||void 0)),[j,ve]=(0,z.useState)(W(e.discount||void 0)),[ye,be]=(0,z.useState)(e.status),[xe,N]=(0,z.useState)(e.paid),[F,Ce]=(0,z.useState)(e.paymentMethod??``),[we,Ee]=(0,z.useState)(e.notes??``),[De,I]=(0,z.useState)(()=>e.items.length?e.items.map(Ne):[Ne()]),Oe=(0,z.useMemo)(()=>oe(c,l),[c,l]),L=g(c,u),ke=u.trim().length>0&&!L,R=(0,z.useMemo)(()=>n.flatMap(e=>{let t=a.get(e.frame);return t?[{cake:e,size:t,label:`${e.name} - ${t.name}`}]:[]}).sort((e,t)=>e.label.localeCompare(t.label,`pt-BR`)),[n,a]),K=(0,z.useMemo)(()=>[...r].sort((e,t)=>e.name.localeCompare(t.name,`pt-BR`)),[r]);function Pe(e){ne(e);let t=Oe.find(t=>b(t.name)===b(e)),n=!f||f===m.phone,r=!E||E===m.address,i=n?t?.phone??``:f,a=r?t?.address??``:E;n&&p(i),r&&ge(a),re({phone:n?i:m.phone,address:r?a:m.address})}function J(e,t){I(n=>n.map(n=>n.key===e?{...n,...t}:n))}function Y(e,t,n){if(e===`cake`||e===`slice`){let r=R.find(e=>e.cake.id===t);return r?(e===`cake`?h:_)(r.cake,r.size,s,n):null}if(e===`bundle`){let e=r.find(e=>e.id===t);return e?ie(e,s,n):null}return null}function Fe(e){I(t=>t.map(t=>{let n=Y(t.kind,t.refId,x),r=Y(t.kind,t.refId,e);return n&&r&&t.unitPrice===W(n.unitPrice)?{...t,unitPrice:W(r.unitPrice)}:t})),ce(e)}function Ie(e,t){let n=Y(e.kind,t,x);J(e.key,n?{refId:t,description:n.description,unitPrice:W(n.unitPrice),unitCost:W(n.unitCost)}:{refId:t})}let X=De.map(q),Z=x===`ifood`?e.channel===`ifood`&&e.marketplaceFee!==void 0?e.marketplaceFee:s.ifoodTax:void 0,Q=te({items:X.map(e=>({...e,unitPrice:Number.isFinite(e.unitPrice)?e.unitPrice:0})),deliveryFee:w===`delivery`?G(k,0):0,discount:G(j,0),marketplaceFee:Z});async function Le(t){t.preventDefault(),await ee({...e,name:u.trim(),customerPhone:f.trim()||void 0,customerId:L?.id??(b(u)===b(e.name)?e.customerId:void 0),items:X,channel:x,marketplaceFee:Z,orderDate:le,dueDate:de,dueTime:pe||void 0,fulfillment:w,address:w===`delivery`?E.trim():void 0,deliveryFee:w===`delivery`?G(k||`0`,NaN):0,discount:G(j||`0`,NaN),status:ye,paid:xe,paymentMethod:F||void 0,notes:we.trim()||void 0},ke&&v)}return(0,B.jsxs)(`form`,{id:`order-form`,onSubmit:Le,children:[(0,B.jsxs)(V,{children:[(0,B.jsxs)(M,{children:[(0,B.jsx)(T,{htmlFor:`order-customer`,required:!0,children:`Cliente`}),(0,B.jsx)(O,{id:`order-customer`,list:`order-customers`,value:u,onChange:e=>Pe(e.target.value),autoComplete:`off`,fullWidth:!0}),(0,B.jsx)(`datalist`,{id:`order-customers`,children:Oe.map(e=>(0,B.jsx)(`option`,{value:e.name},e.name))}),ke&&(0,B.jsxs)(Me,{children:[(0,B.jsx)(`input`,{type:`checkbox`,checked:v,onChange:e=>ae(e.target.checked)}),`Salvar como cliente`]})]}),(0,B.jsxs)(M,{children:[(0,B.jsx)(T,{htmlFor:`order-phone`,children:`Telefone / WhatsApp`}),(0,B.jsx)(O,{id:`order-phone`,type:`tel`,value:f,onChange:e=>p(e.target.value),placeholder:`(11) 98765-4321`,fullWidth:!0}),f&&(0,B.jsx)(C,{children:(0,B.jsx)(Te,{phone:f,name:u,showNumber:!0})})]}),(0,B.jsxs)(M,{children:[(0,B.jsx)(T,{htmlFor:`order-channel`,children:`Canal`}),(0,B.jsx)(S,{id:`order-channel`,value:x,onChange:e=>Fe(e.target.value),children:Object.entries(P).map(([e,t])=>(0,B.jsx)(`option`,{value:e,children:t},e))})]})]}),(0,B.jsxs)(V,{children:[(0,B.jsxs)(M,{children:[(0,B.jsx)(T,{htmlFor:`order-date`,children:`Data do pedido`}),(0,B.jsx)(O,{id:`order-date`,type:`date`,value:le,onChange:e=>ue(e.target.value)})]}),(0,B.jsxs)(M,{children:[(0,B.jsx)(T,{htmlFor:`order-due`,required:!0,children:`Entrega / retirada`}),(0,B.jsx)(O,{id:`order-due`,type:`date`,value:de,onChange:e=>fe(e.target.value)})]}),(0,B.jsxs)(M,{children:[(0,B.jsx)(T,{htmlFor:`order-time`,children:`Horário`}),(0,B.jsx)(O,{id:`order-time`,type:`time`,value:pe,onChange:e=>me(e.target.value)})]}),(0,B.jsxs)(M,{children:[(0,B.jsx)(T,{htmlFor:`order-fulfillment`,children:`Retirada ou entrega`}),(0,B.jsx)(S,{id:`order-fulfillment`,value:w,onChange:e=>he(e.target.value),children:Object.entries(se).map(([e,t])=>(0,B.jsx)(`option`,{value:e,children:t},e))})]})]}),w===`delivery`&&(0,B.jsxs)(V,{children:[(0,B.jsxs)(M,{children:[(0,B.jsx)(T,{htmlFor:`order-address`,required:!0,children:`Endereço`}),(0,B.jsx)(O,{id:`order-address`,value:E,onChange:e=>ge(e.target.value),fullWidth:!0})]}),(0,B.jsxs)(M,{children:[(0,B.jsx)(T,{htmlFor:`order-fee`,children:`Taxa de entrega (R$)`}),(0,B.jsx)(O,{id:`order-fee`,value:k,onChange:e=>_e(e.target.value),placeholder:`0,00`})]})]}),(0,B.jsxs)(M,{children:[(0,B.jsx)(T,{children:`Itens`}),De.map((e,t)=>(0,B.jsxs)(Ae,{role:`group`,"aria-label":`Item ${t+1}`,children:[(0,B.jsxs)(H,{children:[`Tipo`,(0,B.jsx)(S,{"aria-label":`Tipo do item ${t+1}`,value:e.kind,onChange:t=>J(e.key,{kind:t.target.value,refId:``,description:``,unitPrice:``,unitCost:``}),children:Object.entries(Se).map(([e,t])=>(0,B.jsx)(`option`,{value:e,children:t},e))})]}),(0,B.jsxs)(H,{children:[e.kind===`custom`?`Descrição`:e.kind===`bundle`?`Conjunto`:`Bolo`,e.kind===`custom`?(0,B.jsx)(O,{"aria-label":`Descrição do item ${t+1}`,value:e.description,onChange:t=>J(e.key,{description:t.target.value}),placeholder:`Ex: Brigadeiro`}):(0,B.jsxs)(S,{"aria-label":`${e.kind===`bundle`?`Conjunto`:`Bolo`} do item ${t+1}`,value:e.refId,onChange:t=>Ie(e,t.target.value),children:[(0,B.jsx)(`option`,{value:``,disabled:!0,children:`Selecione`}),e.refId&&!(e.kind===`bundle`?K.some(t=>t.id===e.refId):R.some(t=>t.cake.id===e.refId))&&(0,B.jsxs)(`option`,{value:e.refId,children:[e.description||`Item`,` (removido)`]}),e.kind===`bundle`?K.map(e=>(0,B.jsx)(`option`,{value:e.id,children:e.name},e.id)):R.map(e=>(0,B.jsx)(`option`,{value:e.cake.id,children:e.label},e.cake.id))]})]}),(0,B.jsxs)(H,{children:[`Qtd.`,(0,B.jsx)(O,{"aria-label":`Quantidade do item ${t+1}`,type:`number`,min:`0`,step:`any`,value:e.quantity,onChange:t=>J(e.key,{quantity:t.target.value})})]}),(0,B.jsxs)(H,{children:[`Preço un. (R$)`,(0,B.jsx)(O,{"aria-label":`Preço do item ${t+1}`,value:e.unitPrice,onChange:t=>J(e.key,{unitPrice:t.target.value}),placeholder:`0,00`})]}),(0,B.jsxs)(H,{children:[`Custo un. (R$)`,(0,B.jsx)(O,{"aria-label":`Custo do item ${t+1}`,value:e.unitCost,onChange:t=>J(e.key,{unitCost:t.target.value}),placeholder:`opcional`})]}),(0,B.jsx)(A,{type:`button`,variant:`ghost`,"aria-label":`Remover item ${t+1}`,onClick:()=>I(t=>t.filter(t=>t.key!==e.key)),disabled:De.length===1,children:(0,B.jsx)(o,{size:18})})]},e.key)),(0,B.jsxs)(A,{type:`button`,variant:`secondary`,onClick:()=>I(e=>[...e,Ne()]),children:[(0,B.jsx)(i,{size:18}),`Adicionar item`]}),(0,B.jsxs)(C,{children:[`Bolos e conjuntos trazem o preço da calculadora`,x===`ifood`?` (preço iFood)`:``,`; você pode alterar. Preço e custo ficam salvos no pedido.`]})]}),(0,B.jsxs)(V,{children:[(0,B.jsxs)(M,{children:[(0,B.jsx)(T,{htmlFor:`order-discount`,children:`Desconto (R$)`}),(0,B.jsx)(O,{id:`order-discount`,value:j,onChange:e=>ve(e.target.value),placeholder:`0,00`})]}),(0,B.jsxs)(M,{children:[(0,B.jsx)(T,{htmlFor:`order-payment`,children:`Forma de pagamento`}),(0,B.jsxs)(S,{id:`order-payment`,value:F,onChange:e=>Ce(e.target.value),children:[(0,B.jsx)(`option`,{value:``,children:`Não informado`}),Object.entries(y).map(([e,t])=>(0,B.jsx)(`option`,{value:e,children:t},e))]})]}),(0,B.jsxs)(M,{children:[(0,B.jsx)(T,{htmlFor:`order-status`,children:`Situação`}),(0,B.jsx)(S,{id:`order-status`,value:ye,onChange:e=>be(e.target.value),disabled:!t,children:Object.entries(d).map(([e,t])=>(0,B.jsx)(`option`,{value:e,children:t},e))}),(0,B.jsxs)(Me,{children:[(0,B.jsx)(`input`,{type:`checkbox`,checked:xe,onChange:e=>N(e.target.checked)}),`Pago`]})]})]}),(0,B.jsxs)(M,{children:[(0,B.jsx)(T,{htmlFor:`order-notes`,children:`Observações`}),(0,B.jsx)(je,{id:`order-notes`,value:we,onChange:e=>Ee(e.target.value),placeholder:`Texto no bolo, decoração, alergias...`})]}),(0,B.jsxs)(U,{"aria-label":`Totais do pedido`,children:[(0,B.jsx)(`dt`,{children:`Itens`}),(0,B.jsxs)(`dd`,{children:[`R$ `,D(Q.subtotal)]}),Q.total!==Q.subtotal&&(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(`dt`,{children:`Total`}),(0,B.jsxs)(`dd`,{children:[`R$ `,D(Q.total)]})]}),Q.fees>0&&(0,B.jsxs)(B.Fragment,{children:[(0,B.jsxs)(`dt`,{children:[`Comissão iFood (`,Z?.toLocaleString(`pt-BR`),`%)`]}),(0,B.jsxs)(`dd`,{children:[`- R$ `,D(Q.fees)]})]}),(0,B.jsxs)(`dt`,{children:[`Lucro estimado`,Q.hasUnknownCost?`*`:``]}),(0,B.jsxs)(`dd`,{children:[`R$ `,D(Q.profit)]})]}),Q.hasUnknownCost&&(0,B.jsx)(C,{children:`* Há itens sem custo; o lucro está superestimado.`})]})}var J=[`Janeiro`,`Fevereiro`,`Março`,`Abril`,`Maio`,`Junho`,`Julho`,`Agosto`,`Setembro`,`Outubro`,`Novembro`,`Dezembro`],Y=[`Dom`,`Seg`,`Ter`,`Qua`,`Qui`,`Sex`,`Sáb`],Fe=n.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${e=>e.theme.spacing.sm};
  margin-bottom: ${e=>e.theme.spacing.sm};

  h2 { margin: 0; font-size: ${e=>e.theme.typography.fontSize.lg}; }
`,Ie=n.div`
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 4px;
`,X=n.div`
  display: contents;
`,Z=n.div`
  text-align: center;
  font-weight: 600;
  font-size: ${e=>e.theme.typography.fontSize.sm};
`,Q=n.div`
  min-height: 96px;
  padding: 4px;
  border: 1px solid ${e=>e.theme.colors.border};
  border-radius: 6px;
  background: ${e=>e.theme.colors.surface};
  opacity: ${e=>e.$outside?.45:1};
  display: flex;
  flex-direction: column;
  gap: 2px;
  overflow: hidden;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.colors.primary};
    outline-offset: 1px;
  }
  ${e=>e.$today&&u`
    border-color: ${e.theme.colors.primary};
    box-shadow: inset 0 0 0 1px ${e.theme.colors.primary};
  `}

  @media (max-width: 600px) {
    min-height: 64px;
  }
`,Le=n.span`
  font-size: ${e=>e.theme.typography.fontSize.sm};
  font-weight: 600;
`,Re=n.button`
  all: unset;
  display: block;
  padding: 1px 4px;
  border-radius: 4px;
  font-size: ${e=>e.theme.typography.fontSize.xs};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  cursor: pointer;
  background: ${e=>e.$status===`delivered`?e.theme.colors.successLight:e.$status===`cancelled`?e.theme.colors.border:e.theme.colors.primaryLight};
  color: ${e=>e.theme.colors.textPrimary};
  text-decoration: ${e=>e.$status===`cancelled`?`line-through`:`none`};
  border-left: 3px solid ${e=>e.$paid?e.theme.colors.success:e.theme.colors.warning};

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.colors.primary};
  }
`;function ze(e,t){let[n,r]=e.split(`-`).map(Number),i=new Date(n,r-1+t,1);return`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,`0`)}`}function Be({orders:e,month:t,today:n,onMonthChange:r,onSelectOrder:i,onSelectDay:o}){let[s,l]=t.split(`-`).map(Number),ee=(0,z.useMemo)(()=>R(s,l),[s,l]),u=(0,z.useMemo)(()=>L(e),[e]);return(0,B.jsxs)(`section`,{"aria-label":`Calendário de pedidos`,children:[(0,B.jsxs)(Fe,{children:[(0,B.jsx)(A,{variant:`ghost`,"aria-label":`Mês anterior`,onClick:()=>r(ze(t,-1)),children:(0,B.jsx)(a,{size:20})}),(0,B.jsxs)(`h2`,{children:[J[l-1],` de `,s]}),(0,B.jsxs)(`div`,{children:[(0,B.jsx)(A,{variant:`ghost`,onClick:()=>r(n.slice(0,7)),children:`Hoje`}),(0,B.jsx)(A,{variant:`ghost`,"aria-label":`Próximo mês`,onClick:()=>r(ze(t,1)),children:(0,B.jsx)(c,{size:20})})]})]}),(0,B.jsxs)(Ie,{role:`grid`,children:[(0,B.jsx)(X,{role:`row`,children:Y.map(e=>(0,B.jsx)(Z,{role:`columnheader`,children:e},e))}),ee.map(e=>(0,B.jsx)(X,{role:`row`,children:e.map(e=>{let r=u.get(e)??[],a=Number(e.slice(8,10));return(0,B.jsxs)(Q,{role:`gridcell`,tabIndex:0,"aria-label":`${String(a).padStart(2,`0`)}/${e.slice(5,7)}: ${r.length} ${r.length===1?`pedido`:`pedidos`}`,$outside:!e.startsWith(t),$today:e===n,onClick:()=>o(e),onKeyDown:t=>{t.target===t.currentTarget&&(t.key===`Enter`||t.key===` `)&&(t.preventDefault(),o(e))},children:[(0,B.jsx)(Le,{children:a}),r.map(e=>(0,B.jsxs)(Re,{type:`button`,$status:e.status,$paid:e.paid,title:`${e.dueTime?`${e.dueTime} · `:``}${e.name} · R$ ${D(te(e).total)} · ${d[e.status]}${e.paid?` · pago`:` · a receber`}`,onClick:t=>{t.stopPropagation(),i(e)},children:[e.dueTime?`${e.dueTime} `:``,e.name]},e.id))]},e)})},e[0]))]})]})}var Ve=n.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.spacing.sm};
  align-items: center;
  margin-bottom: ${e=>e.theme.spacing.md};
`,He=n.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.spacing.lg};
  margin-bottom: ${e=>e.theme.spacing.md};
  font-size: ${e=>e.theme.typography.fontSize.sm};

  strong { font-size: ${e=>e.theme.typography.fontSize.lg}; display: block; }
`,Ue=n.section`
  margin-bottom: ${e=>e.theme.spacing.lg};
  padding: ${e=>e.theme.spacing.md};
  border: 1px solid ${e=>e.theme.colors.border};
  border-radius: 8px;
  background: ${e=>e.theme.colors.surface};

  h2 { margin: 0 0 ${e=>e.theme.spacing.sm}; font-size: ${e=>e.theme.typography.fontSize.lg}; }
  h3 { margin: ${e=>e.theme.spacing.sm} 0 ${e=>e.theme.spacing.xs}; font-size: ${e=>e.theme.typography.fontSize.base}; }
  ul { list-style: none; margin: 0; padding: 0; }
  li {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: ${e=>e.theme.spacing.sm};
    padding: ${e=>e.theme.spacing.xs} 0;
    border-top: 1px dashed ${e=>e.theme.colors.border};
  }
`,We=n.span`
  opacity: 0.75;
`;function Ge(e){return e.items.map(e=>`${e.quantity}× ${e.description}`).join(`, `)}function Ke(e,t,n){let[r,i]=t.split(`-`).map(Number);switch(e){case`upcoming`:return{from:t,to:N(t,30)};case`this_month`:return{from:p(new Date(r,i-1,1)),to:p(new Date(r,i,0))};case`last_month`:return{from:p(new Date(r,i-2,1)),to:p(new Date(r,i-1,0))};case`custom`:return{from:n.from||void 0,to:n.to||void 0};default:return{}}}function qe(e,t,n){return n?`Atrasados`:e===t?`Hoje (${w(e)})`:e===N(t,1)?`Amanhã (${w(e)})`:w(e)}var Je=[],Ye=`Há itens sem custo informado; o lucro está superestimado.`;function Xe(){let e=p(new Date),t=E(),n=xe(),i=pe(),a=t.config.ifoodTax,o=(0,z.useMemo)(()=>ae(n.data??[],a),[n.data,a]),c=i.data??Je,u=x(k.orders,_e.orders),ie=x(k.customers,_e.customers),h=de(),g=j(),_=j(),[y,oe]=(0,z.useState)(`this_month`),[b,C]=(0,z.useState)({from:``,to:``}),[T,M]=(0,z.useState)(`all`),[N,Se]=(0,z.useState)(`all`),[P,Ee]=(0,z.useState)(``),[L,R]=(0,z.useState)({kind:`add`}),[V,Ae]=(0,z.useState)(0),[H,je]=(0,z.useState)(null),[U,Me]=(0,z.useState)(`list`),[W,G]=(0,z.useState)(()=>e.slice(0,7)),K=(0,z.useMemo)(()=>ne(o,{...Ke(y,e,b),status:T,paid:N,search:P}),[o,y,e,b,T,N,P]),Ne=(0,z.useMemo)(()=>ne(o,{status:T,paid:N,search:P}),[o,T,N,P]),q=(0,z.useMemo)(()=>K.map(e=>{let t=te(e);return{...e,total:t.total,profit:t.profit,hasUnknownCost:t.hasUnknownCost,itemsSummary:Ge(e),due:`${e.dueDate} ${e.dueTime??``}`}}),[K]),J=(0,z.useMemo)(()=>{let e=q.filter(e=>e.status!==`cancelled`);return{count:e.length,revenue:e.reduce((e,t)=>e+t.total,0),profit:e.reduce((e,t)=>e+t.profit,0),hasUnknownCost:e.some(e=>e.hasUnknownCost),receivable:e.filter(e=>!e.paid).reduce((e,t)=>e+t.total,0)}},[q]),Y=(0,z.useMemo)(()=>m(o,e,7),[o,e]),{data:Fe,sortColumn:Ie,sortDirection:X,handleSort:Z}=I(q),{paginatedData:Q,currentPage:Le,pageSize:Re,totalPages:ze,totalItems:Xe,goToPage:Ze,setPageSize:Qe,canGoNext:$e,canGoPrevious:et}=De(Fe,{initialPageSize:10,storageKey:`sales.pageSize`,resetKey:JSON.stringify([y,b,T,N,P])});function $(e){R(e),Ae(e=>e+1),g.open()}let tt=L.kind===`edit`?L.order:L.kind===`duplicate`?{...L.source,id:void 0,orderDate:e,dueDate:e,dueTime:void 0,status:`pending`,paid:!1,createdAt:void 0,marketplaceFee:void 0}:{...f(e),dueDate:L.dueDate??e},nt=L.kind===`edit`?L.order.id:void 0;async function rt(e,t){let n=re(e);if(n.length>0)n.forEach(e=>h.error(e));else try{let n=e.customerId;t&&(n=await ie.save.mutateAsync({data:{name:e.name,phone:e.customerPhone,address:e.address}}));let r=me({...e,customerId:n,createdAt:e.createdAt??new Date().toISOString()});await u.save.mutateAsync({id:nt,data:r}),h.success(nt?`Pedido atualizado com sucesso!`:`Pedido registrado com sucesso!`),g.close()}catch(e){console.error(e),h.error(`Erro ao salvar o pedido. Tente novamente.`)}}async function it(e,t,n){try{await u.patch.mutateAsync({id:e.id,data:t}),h.success(n)}catch(e){console.error(e),h.error(`Erro ao atualizar o pedido. Tente novamente.`)}}async function at(){if(H)try{await u.remove.mutateAsync(H),h.success(`Pedido removido com sucesso!`)}catch(e){console.error(e),h.error(`Erro ao remover o pedido. Tente novamente.`)}finally{_.close(),je(null)}}let ot=t.isLoading||n.isPending||i.isPending,st=t.error??n.error??i.error;function ct(){return Y.length===0?(0,B.jsx)(We,{children:`Nenhuma entrega pendente nos próximos 7 dias.`}):Y.map(t=>(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`h3`,{children:qe(t.date,e,t.overdue)}),(0,B.jsx)(`ul`,{children:t.orders.map(e=>(0,B.jsxs)(`li`,{children:[t.overdue&&(0,B.jsx)(F,{variant:`error`,size:`small`,children:w(e.dueDate)}),e.dueTime&&(0,B.jsx)(`strong`,{children:e.dueTime}),(0,B.jsx)(`span`,{children:e.name}),(0,B.jsx)(Te,{phone:e.customerPhone,name:e.name,message:`Olá, ${e.name}! Sobre a sua encomenda para ${w(e.dueDate)}:`}),(0,B.jsx)(We,{children:Ge(e)}),(0,B.jsx)(F,{variant:`neutral`,size:`small`,children:se[e.fulfillment]}),(0,B.jsxs)(`span`,{children:[`R$ `,D(te(e).total)]}),!e.paid&&(0,B.jsx)(F,{variant:`warning`,size:`small`,children:`A receber`}),(0,B.jsx)(A,{variant:`secondary`,onClick:()=>void it(e,{status:`delivered`},`Pedido marcado como entregue!`),disabled:u.isBusy,children:`Marcar entregue`})]},e.id))})]},t.overdue?`overdue`:t.date))}function lt(){return q.length===0?(0,B.jsx)(ce,{children:`Nenhum pedido encontrado neste filtro.`}):(0,B.jsx)(Oe,{data:Q,columns:[{key:`due`,label:`Entrega`,render:e=>`${e.dueDate.split(`-`).reverse().join(`/`)}${e.dueTime?` ${e.dueTime}`:``}`},{key:`name`,label:`Cliente`,render:e=>(0,B.jsxs)(B.Fragment,{children:[e.name,` `,(0,B.jsx)(Te,{phone:e.customerPhone,name:e.name})]})},{key:`itemsSummary`,label:`Itens`,sortable:!1},{key:`total`,label:`Total`,render:e=>`R$ ${D(e.total)}`},{key:`profit`,label:`Lucro`,render:e=>e.hasUnknownCost?(0,B.jsxs)(`span`,{title:Ye,children:[`R$ `,D(e.profit),`*`]}):`R$ ${D(e.profit)}`},{key:`status`,label:`Situação`,render:e=>(0,B.jsx)(S,{"aria-label":`Situação do pedido de ${e.name}`,value:e.status,onChange:t=>void it(e,{status:t.target.value},`Situação atualizada!`),children:Object.entries(d).map(([e,t])=>(0,B.jsx)(`option`,{value:e,children:t},e))})},{key:`paid`,label:`Pago`,render:e=>(0,B.jsx)(`input`,{type:`checkbox`,"aria-label":`Pedido de ${e.name} pago`,checked:e.paid,onChange:t=>void it(e,{paid:t.target.checked},t.target.checked?`Pedido marcado como pago!`:`Pedido marcado como não pago.`)})}],sortColumn:Ie,sortDirection:X,onSort:Z,renderActions:e=>(0,B.jsx)(we,{handleEdit:()=>$({kind:`edit`,order:e}),handleDuplicate:()=>$({kind:`duplicate`,source:e}),handleDelete:()=>{je(e.id),_.open()}}),pagination:{currentPage:Le,totalPages:ze,totalItems:Xe,pageSize:Re,onPageChange:Ze,onPageSizeChange:Qe,canGoPrevious:et,canGoNext:$e}})}let ut=L.kind===`edit`?`Editar Pedido`:L.kind===`duplicate`?`Duplicar Pedido`:`Novo Pedido`;return(0,B.jsxs)(be,{children:[(0,B.jsxs)(ue,{children:[(0,B.jsx)(fe,{children:`Vendas`}),(0,B.jsxs)(he,{children:[(0,B.jsx)(Ce,{value:P,onChange:Ee,placeholder:`Buscar cliente, telefone ou item.`}),(0,B.jsxs)(A,{variant:`secondary`,onClick:()=>Me(e=>e===`list`?`calendar`:`list`),disabled:ot||!!st,children:[U===`list`?(0,B.jsx)(s,{size:18}):(0,B.jsx)(r,{size:18}),U===`list`?`Calendário`:`Lista`]}),(0,B.jsxs)(A,{variant:`secondary`,onClick:()=>v.downloadTextFile(`vendas-${e}.csv`,ke(Fe),`text/csv;charset=utf-8`),disabled:U!==`list`||q.length===0,title:`Exporta os pedidos do filtro atual`,children:[(0,B.jsx)(ee,{size:18}),`Exportar CSV`]}),(0,B.jsxs)(A,{variant:`primary`,onClick:()=>$({kind:`add`}),disabled:ot||!!st,children:[(0,B.jsx)(l,{size:20}),`Novo Pedido`]})]})]}),ot?(0,B.jsx)(ge,{}):st?(0,B.jsx)(ce,{children:`Erro ao carregar as vendas. Recarregue a página.`}):(0,B.jsxs)(B.Fragment,{children:[(0,B.jsxs)(Ue,{"aria-label":`Próximas entregas`,children:[(0,B.jsx)(`h2`,{children:`Próximas entregas`}),ct()]}),(0,B.jsxs)(Ve,{children:[U===`list`&&(0,B.jsxs)(S,{"aria-label":`Período`,value:y,onChange:e=>oe(e.target.value),children:[(0,B.jsx)(`option`,{value:`this_month`,children:`Este mês`}),(0,B.jsx)(`option`,{value:`last_month`,children:`Mês passado`}),(0,B.jsx)(`option`,{value:`upcoming`,children:`Próximos 30 dias`}),(0,B.jsx)(`option`,{value:`all`,children:`Todos`}),(0,B.jsx)(`option`,{value:`custom`,children:`Personalizado`})]}),U===`list`&&y===`custom`&&(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(O,{type:`date`,"aria-label":`De`,value:b.from,onChange:e=>C({...b,from:e.target.value})}),(0,B.jsx)(O,{type:`date`,"aria-label":`Até`,value:b.to,onChange:e=>C({...b,to:e.target.value})})]}),(0,B.jsxs)(S,{"aria-label":`Filtrar situação`,value:T,onChange:e=>M(e.target.value),children:[(0,B.jsx)(`option`,{value:`all`,children:`Todas as situações`}),Object.entries(d).map(([e,t])=>(0,B.jsx)(`option`,{value:e,children:t},e))]}),(0,B.jsxs)(S,{"aria-label":`Filtrar pagamento`,value:N,onChange:e=>Se(e.target.value),children:[(0,B.jsx)(`option`,{value:`all`,children:`Pagos e a receber`}),(0,B.jsx)(`option`,{value:`paid`,children:`Pagos`}),(0,B.jsx)(`option`,{value:`unpaid`,children:`A receber`})]})]}),U===`calendar`?(0,B.jsx)(Be,{orders:Ne,month:W,today:e,onMonthChange:G,onSelectOrder:e=>$({kind:`edit`,order:e}),onSelectDay:e=>$({kind:`add`,dueDate:e})}):(0,B.jsxs)(B.Fragment,{children:[(0,B.jsxs)(He,{"aria-label":`Resumo do período`,children:[(0,B.jsxs)(`div`,{children:[`Pedidos`,(0,B.jsx)(`strong`,{children:J.count})]}),(0,B.jsxs)(`div`,{children:[`Faturamento`,(0,B.jsxs)(`strong`,{children:[`R$ `,D(J.revenue)]})]}),(0,B.jsxs)(`div`,{title:J.hasUnknownCost?Ye:void 0,children:[`Lucro estimado`,J.hasUnknownCost?`*`:``,(0,B.jsxs)(`strong`,{children:[`R$ `,D(J.profit)]})]}),(0,B.jsxs)(`div`,{children:[`A receber`,(0,B.jsxs)(`strong`,{children:[`R$ `,D(J.receivable)]})]})]}),lt()]})]}),(0,B.jsx)(le,{isOpen:g.isOpen,onClose:g.close,title:ut,size:`large`,footer:(0,B.jsxs)(ve,{noDivider:!0,children:[(0,B.jsx)(A,{type:`button`,variant:`secondary`,onClick:g.close,children:`Cancelar`}),(0,B.jsx)(A,{type:`submit`,form:`order-form`,variant:`primary`,disabled:u.isBusy||ie.isBusy,children:L.kind===`edit`?`Salvar Alterações`:`Salvar Pedido`})]}),children:(0,B.jsx)(Pe,{initialValues:tt,isEditing:L.kind===`edit`,cakes:t.cakes,bundles:t.bundles,sizesById:t.sizesById,config:t.config,customers:c,orders:o,onSubmit:rt},V)}),(0,B.jsx)(ye,{isOpen:_.isOpen,title:`Remover Pedido`,message:`Tem certeza que deseja remover este pedido? Para manter o histórico, prefira marcá-lo como Cancelado.`,confirmText:`Remover`,cancelText:`Cancelar`,variant:`danger`,onConfirm:at,onCancel:_.close})]})}export{Xe as Sales};