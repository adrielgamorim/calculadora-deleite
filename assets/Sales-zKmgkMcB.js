import{r as i,j as e}from"./react-Dlav_2yw.js";import{ac as Je,ad as Ye,T as p,ae as Xe,af as Ze,S as Ve,ag as et,ah as tt,a8 as st,aa as nt}from"./vendor-DtCMEsGU.js";import{W as at,X as ot,Y as be,F as f,L as y,I as b,H as Te,S as T,C as rt,Z as Ke,_ as it,B as w,$ as dt,a0 as $e,f as P,j as We,a1 as fe,a2 as lt,a3 as ct,a4 as ut,t as ne,d as mt,u as ht,a5 as pt,w as gt,q as Ie,k as xt,x as Ae,a6 as Ne,a7 as jt,P as vt,l as ft,m as yt,n as bt,o as $t,E as Re,M as Ct,p as St,y as kt,a8 as Qe,a9 as ae,aa as Pt,ab as Dt,ac as wt,J as Ee,K as Le}from"./index-BQEWrcbT.js";import{S as Tt,B as Fe}from"./Badge-DYUPO5Ew.js";import{u as Ft,E as zt,A as Mt}from"./Actions-BESLcamF.js";import{W as Me}from"./WhatsAppLink-Y0CsZXpc.js";import{u as It}from"./Pagination.styled-BIedQ75z.js";import{a as At,o as Nt,b as Rt}from"./salesStats-Be0Upuql.js";import"./firebase-DCMyRTAy.js";import"./csv-BsNz6yUN.js";const ye=p.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: ${t=>t.theme.spacing.md};
`,Et=p.div`
  display: grid;
  grid-template-columns: 120px minmax(160px, 2fr) 80px 110px 110px auto;
  gap: ${t=>t.theme.spacing.sm};
  align-items: end;
  padding: ${t=>t.theme.spacing.sm};
  border: 1px solid ${t=>t.theme.colors.border};
  border-radius: 8px;
  margin-bottom: ${t=>t.theme.spacing.sm};

  @media (max-width: 720px) {
    grid-template-columns: 1fr 1fr;
  }
`,se=p.label`
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: ${t=>t.theme.typography.fontSize.sm};
`,Lt=p.textarea`
  width: 100%;
  min-height: 70px;
  padding: ${t=>t.theme.spacing.sm};
  border: 1px solid ${t=>t.theme.colors.border};
  border-radius: 8px;
  background: ${t=>t.theme.colors.surface};
  color: ${t=>t.theme.colors.textPrimary};
  font: inherit;
`,Ot=p.dl`
  display: grid;
  grid-template-columns: auto auto;
  justify-content: end;
  gap: 2px ${t=>t.theme.spacing.lg};
  margin: ${t=>t.theme.spacing.md} 0 0;

  dt { text-align: right; }
  dd { margin: 0; text-align: right; font-weight: 600; }
`,Oe=p.label`
  display: inline-flex;
  align-items: center;
  gap: ${t=>t.theme.spacing.xs};
`,q=t=>t===void 0?"":String(Math.round(t*100)/100).replace(".",","),Q=(t,l)=>{const m=We.parseDecimal(t.trim()||"x");return Number.isFinite(m)?m:l};let Bt=1;function ze(t){return{key:Bt++,kind:t?.kind??"cake",refId:t?.refId??"",description:t?.description??"",quantity:String(t?.quantity??1),unitPrice:q(t?.unitPrice),unitCost:q(t?.unitCost)}}function Ut(t){return{kind:t.kind,refId:t.refId||void 0,description:t.description,quantity:Q(t.quantity,0),unitPrice:Q(t.unitPrice,NaN),unitCost:t.unitCost.trim()?Q(t.unitCost,NaN):void 0}}function _t({initialValues:t,isEditing:l,cakes:m,bundles:h,sizesById:x,config:j,customers:F,orders:S,onSubmit:G}){const[g,$]=i.useState(t.name),[u,k]=i.useState(t.customerPhone??""),[z,d]=i.useState({phone:"",address:""}),[H,N]=i.useState(!1),[R,E]=i.useState(t.channel),[oe,L]=i.useState(t.orderDate),[re,C]=i.useState(t.dueDate),[ie,Ce]=i.useState(t.dueTime??""),[O,de]=i.useState(t.fulfillment),[B,M]=i.useState(t.address??""),[Y,Se]=i.useState(q(t.deliveryFee||void 0)),[X,le]=i.useState(q(t.discount||void 0)),[ce,K]=i.useState(t.status),[I,ue]=i.useState(t.paid),[Z,ke]=i.useState(t.paymentMethod??""),[me,Pe]=i.useState(t.notes??""),[V,J]=i.useState(()=>t.items.length?t.items.map(ze):[ze()]),he=i.useMemo(()=>at(F,S),[F,S]),pe=ot(F,g),ge=g.trim().length>0&&!pe,ee=i.useMemo(()=>m.flatMap(s=>{const r=x.get(s.frame);return r?[{cake:s,size:r,label:`${s.name} - ${r.name}`}]:[]}).sort((s,r)=>s.label.localeCompare(r.label,"pt-BR")),[m,x]),xe=i.useMemo(()=>[...h].sort((s,r)=>s.name.localeCompare(r.name,"pt-BR")),[h]);function De(s){$(s);const r=he.find(v=>fe(v.name)===fe(s)),a=!u||u===z.phone,c=!B||B===z.address,n=a?r?.phone??"":u,o=c?r?.address??"":B;a&&k(n),c&&M(o),d({phone:a?n:z.phone,address:c?o:z.address})}function U(s,r){J(a=>a.map(c=>c.key===s?{...c,...r}:c))}function A(s,r,a){if(s==="cake"||s==="slice"){const c=ee.find(n=>n.cake.id===r);return c?(s==="cake"?lt:ct)(c.cake,c.size,j,a):null}if(s==="bundle"){const c=h.find(n=>n.id===r);return c?ut(c,j,a):null}return null}function we(s){J(r=>r.map(a=>{const c=A(a.kind,a.refId,R),n=A(a.kind,a.refId,s);return c&&n&&a.unitPrice===q(c.unitPrice)?{...a,unitPrice:q(n.unitPrice)}:a})),E(s)}function je(s,r){const a=A(s.kind,r,R);U(s.key,a?{refId:r,description:a.description,unitPrice:q(a.unitPrice),unitCost:q(a.unitCost)}:{refId:r})}const ve=V.map(Ut),W=R==="ifood"?t.channel==="ifood"&&t.marketplaceFee!==void 0?t.marketplaceFee:j.ifoodTax:void 0,D=be({items:ve.map(s=>({...s,unitPrice:Number.isFinite(s.unitPrice)?s.unitPrice:0})),deliveryFee:O==="delivery"?Q(Y,0):0,discount:Q(X,0),marketplaceFee:W});async function te(s){s.preventDefault(),await G({...t,name:g.trim(),customerPhone:u.trim()||void 0,customerId:pe?.id??(fe(g)===fe(t.name)?t.customerId:void 0),items:ve,channel:R,marketplaceFee:W,orderDate:oe,dueDate:re,dueTime:ie||void 0,fulfillment:O,address:O==="delivery"?B.trim():void 0,deliveryFee:O==="delivery"?Q(Y||"0",NaN):0,discount:Q(X||"0",NaN),status:ce,paid:I,paymentMethod:Z||void 0,notes:me.trim()||void 0},ge&&H)}return e.jsxs("form",{id:"order-form",onSubmit:te,children:[e.jsxs(ye,{children:[e.jsxs(f,{children:[e.jsx(y,{htmlFor:"order-customer",required:!0,children:"Cliente"}),e.jsx(b,{id:"order-customer",list:"order-customers",value:g,onChange:s=>De(s.target.value),autoComplete:"off",fullWidth:!0}),e.jsx("datalist",{id:"order-customers",children:he.map(s=>e.jsx("option",{value:s.name},s.name))}),ge&&e.jsxs(Oe,{children:[e.jsx("input",{type:"checkbox",checked:H,onChange:s=>N(s.target.checked)}),"Salvar como cliente"]})]}),e.jsxs(f,{children:[e.jsx(y,{htmlFor:"order-phone",children:"Telefone / WhatsApp"}),e.jsx(b,{id:"order-phone",type:"tel",value:u,onChange:s=>k(s.target.value),placeholder:"(11) 98765-4321",fullWidth:!0}),u&&e.jsx(Te,{children:e.jsx(Me,{phone:u,name:g,showNumber:!0})})]}),e.jsxs(f,{children:[e.jsx(y,{htmlFor:"order-channel",children:"Canal"}),e.jsx(T,{id:"order-channel",value:R,onChange:s=>we(s.target.value),children:Object.entries(rt).map(([s,r])=>e.jsx("option",{value:s,children:r},s))})]})]}),e.jsxs(ye,{children:[e.jsxs(f,{children:[e.jsx(y,{htmlFor:"order-date",children:"Data do pedido"}),e.jsx(b,{id:"order-date",type:"date",value:oe,onChange:s=>L(s.target.value)})]}),e.jsxs(f,{children:[e.jsx(y,{htmlFor:"order-due",required:!0,children:"Entrega / retirada"}),e.jsx(b,{id:"order-due",type:"date",value:re,onChange:s=>C(s.target.value)})]}),e.jsxs(f,{children:[e.jsx(y,{htmlFor:"order-time",children:"Horário"}),e.jsx(b,{id:"order-time",type:"time",value:ie,onChange:s=>Ce(s.target.value)})]}),e.jsxs(f,{children:[e.jsx(y,{htmlFor:"order-fulfillment",children:"Retirada ou entrega"}),e.jsx(T,{id:"order-fulfillment",value:O,onChange:s=>de(s.target.value),children:Object.entries(Ke).map(([s,r])=>e.jsx("option",{value:s,children:r},s))})]})]}),O==="delivery"&&e.jsxs(ye,{children:[e.jsxs(f,{children:[e.jsx(y,{htmlFor:"order-address",required:!0,children:"Endereço"}),e.jsx(b,{id:"order-address",value:B,onChange:s=>M(s.target.value),fullWidth:!0})]}),e.jsxs(f,{children:[e.jsx(y,{htmlFor:"order-fee",children:"Taxa de entrega (R$)"}),e.jsx(b,{id:"order-fee",value:Y,onChange:s=>Se(s.target.value),placeholder:"0,00"})]})]}),e.jsxs(f,{children:[e.jsx(y,{children:"Itens"}),V.map((s,r)=>e.jsxs(Et,{role:"group","aria-label":`Item ${r+1}`,children:[e.jsxs(se,{children:["Tipo",e.jsx(T,{"aria-label":`Tipo do item ${r+1}`,value:s.kind,onChange:a=>U(s.key,{kind:a.target.value,refId:"",description:"",unitPrice:"",unitCost:""}),children:Object.entries(it).map(([a,c])=>e.jsx("option",{value:a,children:c},a))})]}),e.jsxs(se,{children:[s.kind==="custom"?"Descrição":s.kind==="bundle"?"Conjunto":"Bolo",s.kind==="custom"?e.jsx(b,{"aria-label":`Descrição do item ${r+1}`,value:s.description,onChange:a=>U(s.key,{description:a.target.value}),placeholder:"Ex: Brigadeiro"}):e.jsxs(T,{"aria-label":`${s.kind==="bundle"?"Conjunto":"Bolo"} do item ${r+1}`,value:s.refId,onChange:a=>je(s,a.target.value),children:[e.jsx("option",{value:"",disabled:!0,children:"Selecione"}),s.refId&&!(s.kind!=="bundle"?ee.some(a=>a.cake.id===s.refId):xe.some(a=>a.id===s.refId))&&e.jsxs("option",{value:s.refId,children:[s.description||"Item"," (removido)"]}),s.kind!=="bundle"?ee.map(a=>e.jsx("option",{value:a.cake.id,children:a.label},a.cake.id)):xe.map(a=>e.jsx("option",{value:a.id,children:a.name},a.id))]})]}),e.jsxs(se,{children:["Qtd.",e.jsx(b,{"aria-label":`Quantidade do item ${r+1}`,type:"number",min:"0",step:"any",value:s.quantity,onChange:a=>U(s.key,{quantity:a.target.value})})]}),e.jsxs(se,{children:["Preço un. (R$)",e.jsx(b,{"aria-label":`Preço do item ${r+1}`,value:s.unitPrice,onChange:a=>U(s.key,{unitPrice:a.target.value}),placeholder:"0,00"})]}),e.jsxs(se,{children:["Custo un. (R$)",e.jsx(b,{"aria-label":`Custo do item ${r+1}`,value:s.unitCost,onChange:a=>U(s.key,{unitCost:a.target.value}),placeholder:"opcional"})]}),e.jsx(w,{type:"button",variant:"ghost","aria-label":`Remover item ${r+1}`,onClick:()=>J(a=>a.filter(c=>c.key!==s.key)),disabled:V.length===1,children:e.jsx(Je,{size:18})})]},s.key)),e.jsxs(w,{type:"button",variant:"secondary",onClick:()=>J(s=>[...s,ze()]),children:[e.jsx(Ye,{size:18}),"Adicionar item"]}),e.jsxs(Te,{children:["Bolos e conjuntos trazem o preço da calculadora",R==="ifood"?" (preço iFood)":"","; você pode alterar. Preço e custo ficam salvos no pedido."]})]}),e.jsxs(ye,{children:[e.jsxs(f,{children:[e.jsx(y,{htmlFor:"order-discount",children:"Desconto (R$)"}),e.jsx(b,{id:"order-discount",value:X,onChange:s=>le(s.target.value),placeholder:"0,00"})]}),e.jsxs(f,{children:[e.jsx(y,{htmlFor:"order-payment",children:"Forma de pagamento"}),e.jsxs(T,{id:"order-payment",value:Z,onChange:s=>ke(s.target.value),children:[e.jsx("option",{value:"",children:"Não informado"}),Object.entries(dt).map(([s,r])=>e.jsx("option",{value:s,children:r},s))]})]}),e.jsxs(f,{children:[e.jsx(y,{htmlFor:"order-status",children:"Situação"}),e.jsx(T,{id:"order-status",value:ce,onChange:s=>K(s.target.value),disabled:!l,children:Object.entries($e).map(([s,r])=>e.jsx("option",{value:s,children:r},s))}),e.jsxs(Oe,{children:[e.jsx("input",{type:"checkbox",checked:I,onChange:s=>ue(s.target.checked)}),"Pago"]})]})]}),e.jsxs(f,{children:[e.jsx(y,{htmlFor:"order-notes",children:"Observações"}),e.jsx(Lt,{id:"order-notes",value:me,onChange:s=>Pe(s.target.value),placeholder:"Texto no bolo, decoração, alergias..."})]}),e.jsxs(Ot,{"aria-label":"Totais do pedido",children:[e.jsx("dt",{children:"Itens"}),e.jsxs("dd",{children:["R$ ",P(D.subtotal)]}),D.total!==D.subtotal&&e.jsxs(e.Fragment,{children:[e.jsx("dt",{children:"Total"}),e.jsxs("dd",{children:["R$ ",P(D.total)]})]}),D.fees>0&&e.jsxs(e.Fragment,{children:[e.jsxs("dt",{children:["Comissão iFood (",W?.toLocaleString("pt-BR"),"%)"]}),e.jsxs("dd",{children:["- R$ ",P(D.fees)]})]}),e.jsxs("dt",{children:["Lucro estimado",D.hasUnknownCost?"*":""]}),e.jsxs("dd",{children:["R$ ",P(D.profit)]})]}),D.hasUnknownCost&&e.jsx(Te,{children:"* Há itens sem custo; o lucro está superestimado."})]})}const qt=["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"],Ht=["Dom","Seg","Ter","Qua","Qui","Sex","Sáb"],Kt=p.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${t=>t.theme.spacing.sm};
  margin-bottom: ${t=>t.theme.spacing.sm};

  h2 { margin: 0; font-size: ${t=>t.theme.typography.fontSize.lg}; }
`,Wt=p.div`
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 4px;
`,Be=p.div`
  display: contents;
`,Qt=p.div`
  text-align: center;
  font-weight: 600;
  font-size: ${t=>t.theme.typography.fontSize.sm};
`,Gt=p.div`
  min-height: 96px;
  padding: 4px;
  border: 1px solid ${t=>t.theme.colors.border};
  border-radius: 6px;
  background: ${t=>t.theme.colors.surface};
  opacity: ${t=>t.$outside?.45:1};
  display: flex;
  flex-direction: column;
  gap: 2px;
  overflow: hidden;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${t=>t.theme.colors.primary};
    outline-offset: 1px;
  }
  ${t=>t.$today&&Ve`
    border-color: ${t.theme.colors.primary};
    box-shadow: inset 0 0 0 1px ${t.theme.colors.primary};
  `}

  @media (max-width: 600px) {
    min-height: 64px;
  }
`,Jt=p.span`
  font-size: ${t=>t.theme.typography.fontSize.sm};
  font-weight: 600;
`,Yt=p.button`
  all: unset;
  display: block;
  padding: 1px 4px;
  border-radius: 4px;
  font-size: ${t=>t.theme.typography.fontSize.xs};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  cursor: pointer;
  background: ${t=>t.$status==="delivered"?t.theme.colors.successLight:t.$status==="cancelled"?t.theme.colors.border:t.theme.colors.primaryLight};
  color: ${t=>t.theme.colors.textPrimary};
  text-decoration: ${t=>t.$status==="cancelled"?"line-through":"none"};
  border-left: 3px solid ${t=>t.$paid?t.theme.colors.success:t.theme.colors.warning};

  &:focus-visible {
    outline: 2px solid ${t=>t.theme.colors.primary};
  }
`;function Ue(t,l){const[m,h]=t.split("-").map(Number),x=new Date(m,h-1+l,1);return`${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,"0")}`}function Xt({orders:t,month:l,today:m,onMonthChange:h,onSelectOrder:x,onSelectDay:j}){const[F,S]=l.split("-").map(Number),G=i.useMemo(()=>At(F,S),[F,S]),g=i.useMemo(()=>Nt(t),[t]);return e.jsxs("section",{"aria-label":"Calendário de pedidos",children:[e.jsxs(Kt,{children:[e.jsx(w,{variant:"ghost","aria-label":"Mês anterior",onClick:()=>h(Ue(l,-1)),children:e.jsx(Xe,{size:20})}),e.jsxs("h2",{children:[qt[S-1]," de ",F]}),e.jsxs("div",{children:[e.jsx(w,{variant:"ghost",onClick:()=>h(m.slice(0,7)),children:"Hoje"}),e.jsx(w,{variant:"ghost","aria-label":"Próximo mês",onClick:()=>h(Ue(l,1)),children:e.jsx(Ze,{size:20})})]})]}),e.jsxs(Wt,{role:"grid",children:[e.jsx(Be,{role:"row",children:Ht.map($=>e.jsx(Qt,{role:"columnheader",children:$},$))}),G.map($=>e.jsx(Be,{role:"row",children:$.map(u=>{const k=g.get(u)??[],z=Number(u.slice(8,10));return e.jsxs(Gt,{role:"gridcell",tabIndex:0,"aria-label":`${String(z).padStart(2,"0")}/${u.slice(5,7)}: ${k.length} ${k.length===1?"pedido":"pedidos"}`,$outside:!u.startsWith(l),$today:u===m,onClick:()=>j(u),onKeyDown:d=>{d.target===d.currentTarget&&(d.key==="Enter"||d.key===" ")&&(d.preventDefault(),j(u))},children:[e.jsx(Jt,{children:z}),k.map(d=>e.jsxs(Yt,{type:"button",$status:d.status,$paid:d.paid,title:`${d.dueTime?`${d.dueTime} · `:""}${d.name} · R$ ${P(be(d).total)} · ${$e[d.status]}${d.paid?" · pago":" · a receber"}`,onClick:H=>{H.stopPropagation(),x(d)},children:[d.dueTime?`${d.dueTime} `:"",d.name]},d.id))]},u)})},$[0]))]})]})}const Zt=p.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${t=>t.theme.spacing.sm};
  align-items: center;
  margin-bottom: ${t=>t.theme.spacing.md};
`,Vt=p.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${t=>t.theme.spacing.lg};
  margin-bottom: ${t=>t.theme.spacing.md};
  font-size: ${t=>t.theme.typography.fontSize.sm};

  strong { font-size: ${t=>t.theme.typography.fontSize.lg}; display: block; }
`,es=p.section`
  margin-bottom: ${t=>t.theme.spacing.lg};
  padding: ${t=>t.theme.spacing.md};
  border: 1px solid ${t=>t.theme.colors.border};
  border-radius: 8px;
  background: ${t=>t.theme.colors.surface};

  h2 { margin: 0 0 ${t=>t.theme.spacing.sm}; font-size: ${t=>t.theme.typography.fontSize.lg}; }
  h3 { margin: ${t=>t.theme.spacing.sm} 0 ${t=>t.theme.spacing.xs}; font-size: ${t=>t.theme.typography.fontSize.base}; }
  ul { list-style: none; margin: 0; padding: 0; }
  li {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: ${t=>t.theme.spacing.sm};
    padding: ${t=>t.theme.spacing.xs} 0;
    border-top: 1px dashed ${t=>t.theme.colors.border};
  }
`,_e=p.span`
  opacity: 0.75;
`;function qe(t){return t.items.map(l=>`${l.quantity}× ${l.description}`).join(", ")}function ts(t,l,m){const[h,x]=l.split("-").map(Number);switch(t){case"upcoming":return{from:l,to:Qe(l,30)};case"this_month":return{from:ne(new Date(h,x-1,1)),to:ne(new Date(h,x,0))};case"last_month":return{from:ne(new Date(h,x-2,1)),to:ne(new Date(h,x-1,0))};case"custom":return{from:m.from||void 0,to:m.to||void 0};default:return{}}}function ss(t,l,m){return m?"Atrasados":t===l?`Hoje (${ae(t)})`:t===Qe(l,1)?`Amanhã (${ae(t)})`:ae(t)}const ns=[],He="Há itens sem custo informado; o lucro está superestimado.";function ps(){const t=ne(new Date),l=mt(),m=ht(),h=pt(),x=l.config.ifoodTax,j=i.useMemo(()=>gt(m.data??[],x),[m.data,x]),F=h.data??ns,S=Ie(Le.orders,Ee.orders),G=Ie(Le.customers,Ee.customers),g=xt(),$=Ae(),u=Ae(),[k,z]=i.useState("this_month"),[d,H]=i.useState({from:"",to:""}),[N,R]=i.useState("all"),[E,oe]=i.useState("all"),[L,re]=i.useState(""),[C,ie]=i.useState({kind:"add"}),[Ce,O]=i.useState(0),[de,B]=i.useState(null),[M,Y]=i.useState("list"),[Se,X]=i.useState(()=>t.slice(0,7)),le=i.useMemo(()=>Ne(j,{...ts(k,t,d),status:N,paid:E,search:L}),[j,k,t,d,N,E,L]),ce=i.useMemo(()=>Ne(j,{status:N,paid:E,search:L}),[j,N,E,L]),K=i.useMemo(()=>le.map(n=>{const o=be(n);return{...n,total:o.total,profit:o.profit,hasUnknownCost:o.hasUnknownCost,itemsSummary:qe(n),due:`${n.dueDate} ${n.dueTime??""}`}}),[le]),I=i.useMemo(()=>{const n=K.filter(o=>o.status!=="cancelled");return{count:n.length,revenue:n.reduce((o,v)=>o+v.total,0),profit:n.reduce((o,v)=>o+v.profit,0),hasUnknownCost:n.some(o=>o.hasUnknownCost),receivable:n.filter(o=>!o.paid).reduce((o,v)=>o+v.total,0)}},[K]),ue=i.useMemo(()=>jt(j,t,7),[j,t]),{data:Z,sortColumn:ke,sortDirection:me,handleSort:Pe}=It(K),{paginatedData:V,currentPage:J,pageSize:he,totalPages:pe,totalItems:ge,goToPage:ee,setPageSize:xe,canGoNext:De,canGoPrevious:U}=Ft(Z,{initialPageSize:10,storageKey:"sales.pageSize",resetKey:JSON.stringify([k,d,N,E,L])});function A(n){ie(n),O(o=>o+1),$.open()}const we=C.kind==="edit"?C.order:C.kind==="duplicate"?{...C.source,id:void 0,orderDate:t,dueDate:t,dueTime:void 0,status:"pending",paid:!1,createdAt:void 0,marketplaceFee:void 0}:{...wt(t),dueDate:C.dueDate??t},je=C.kind==="edit"?C.order.id:void 0;async function ve(n,o){const v=Pt(n);if(v.length>0){v.forEach(_=>g.error(_));return}try{let _=n.customerId;o&&(_=await G.save.mutateAsync({data:{name:n.name,phone:n.customerPhone,address:n.address}}));const Ge=Dt({...n,customerId:_,createdAt:n.createdAt??new Date().toISOString()});await S.save.mutateAsync({id:je,data:Ge}),g.success(je?"Pedido atualizado com sucesso!":"Pedido registrado com sucesso!"),$.close()}catch(_){console.error(_),g.error("Erro ao salvar o pedido. Tente novamente.")}}async function W(n,o,v){try{await S.patch.mutateAsync({id:n.id,data:o}),g.success(v)}catch(_){console.error(_),g.error("Erro ao atualizar o pedido. Tente novamente.")}}async function D(){if(de)try{await S.remove.mutateAsync(de),g.success("Pedido removido com sucesso!")}catch(n){console.error(n),g.error("Erro ao remover o pedido. Tente novamente.")}finally{u.close(),B(null)}}const te=l.isLoading||m.isPending||h.isPending,s=l.error??m.error??h.error;function r(){return ue.length===0?e.jsx(_e,{children:"Nenhuma entrega pendente nos próximos 7 dias."}):ue.map(n=>e.jsxs("div",{children:[e.jsx("h3",{children:ss(n.date,t,n.overdue)}),e.jsx("ul",{children:n.orders.map(o=>e.jsxs("li",{children:[n.overdue&&e.jsx(Fe,{variant:"error",size:"small",children:ae(o.dueDate)}),o.dueTime&&e.jsx("strong",{children:o.dueTime}),e.jsx("span",{children:o.name}),e.jsx(Me,{phone:o.customerPhone,name:o.name,message:`Olá, ${o.name}! Sobre a sua encomenda para ${ae(o.dueDate)}:`}),e.jsx(_e,{children:qe(o)}),e.jsx(Fe,{variant:"neutral",size:"small",children:Ke[o.fulfillment]}),e.jsxs("span",{children:["R$ ",P(be(o).total)]}),!o.paid&&e.jsx(Fe,{variant:"warning",size:"small",children:"A receber"}),e.jsx(w,{variant:"secondary",onClick:()=>{W(o,{status:"delivered"},"Pedido marcado como entregue!")},disabled:S.isBusy,children:"Marcar entregue"})]},o.id))})]},n.overdue?"overdue":n.date))}function a(){return K.length===0?e.jsx(Re,{children:"Nenhum pedido encontrado neste filtro."}):e.jsx(zt,{data:V,columns:[{key:"due",label:"Entrega",render:n=>`${n.dueDate.split("-").reverse().join("/")}${n.dueTime?` ${n.dueTime}`:""}`},{key:"name",label:"Cliente",render:n=>e.jsxs(e.Fragment,{children:[n.name," ",e.jsx(Me,{phone:n.customerPhone,name:n.name})]})},{key:"itemsSummary",label:"Itens",sortable:!1},{key:"total",label:"Total",render:n=>`R$ ${P(n.total)}`},{key:"profit",label:"Lucro",render:n=>n.hasUnknownCost?e.jsxs("span",{title:He,children:["R$ ",P(n.profit),"*"]}):`R$ ${P(n.profit)}`},{key:"status",label:"Situação",render:n=>e.jsx(T,{"aria-label":`Situação do pedido de ${n.name}`,value:n.status,onChange:o=>{W(n,{status:o.target.value},"Situação atualizada!")},children:Object.entries($e).map(([o,v])=>e.jsx("option",{value:o,children:v},o))})},{key:"paid",label:"Pago",render:n=>e.jsx("input",{type:"checkbox","aria-label":`Pedido de ${n.name} pago`,checked:n.paid,onChange:o=>{W(n,{paid:o.target.checked},o.target.checked?"Pedido marcado como pago!":"Pedido marcado como não pago.")}})}],sortColumn:ke,sortDirection:me,onSort:Pe,renderActions:n=>e.jsx(Mt,{handleEdit:()=>A({kind:"edit",order:n}),handleDuplicate:()=>A({kind:"duplicate",source:n}),handleDelete:()=>{B(n.id),u.open()}}),pagination:{currentPage:J,totalPages:pe,totalItems:ge,pageSize:he,onPageChange:ee,onPageSizeChange:xe,canGoPrevious:U,canGoNext:De}})}const c=C.kind==="edit"?"Editar Pedido":C.kind==="duplicate"?"Duplicar Pedido":"Novo Pedido";return e.jsxs(vt,{children:[e.jsxs(ft,{children:[e.jsx(yt,{children:"Vendas"}),e.jsxs(bt,{children:[e.jsx(Tt,{value:L,onChange:re,placeholder:"Buscar cliente, telefone ou item."}),e.jsxs(w,{variant:"secondary",onClick:()=>Y(n=>n==="list"?"calendar":"list"),disabled:te||!!s,children:[M==="list"?e.jsx(et,{size:18}):e.jsx(tt,{size:18}),M==="list"?"Calendário":"Lista"]}),e.jsxs(w,{variant:"secondary",onClick:()=>We.downloadTextFile(`vendas-${t}.csv`,Rt(Z),"text/csv;charset=utf-8"),disabled:M!=="list"||K.length===0,title:"Exporta os pedidos do filtro atual",children:[e.jsx(st,{size:18}),"Exportar CSV"]}),e.jsxs(w,{variant:"primary",onClick:()=>A({kind:"add"}),disabled:te||!!s,children:[e.jsx(nt,{size:20}),"Novo Pedido"]})]})]}),te?e.jsx($t,{}):s?e.jsx(Re,{children:"Erro ao carregar as vendas. Recarregue a página."}):e.jsxs(e.Fragment,{children:[e.jsxs(es,{"aria-label":"Próximas entregas",children:[e.jsx("h2",{children:"Próximas entregas"}),r()]}),e.jsxs(Zt,{children:[M==="list"&&e.jsxs(T,{"aria-label":"Período",value:k,onChange:n=>z(n.target.value),children:[e.jsx("option",{value:"this_month",children:"Este mês"}),e.jsx("option",{value:"last_month",children:"Mês passado"}),e.jsx("option",{value:"upcoming",children:"Próximos 30 dias"}),e.jsx("option",{value:"all",children:"Todos"}),e.jsx("option",{value:"custom",children:"Personalizado"})]}),M==="list"&&k==="custom"&&e.jsxs(e.Fragment,{children:[e.jsx(b,{type:"date","aria-label":"De",value:d.from,onChange:n=>H({...d,from:n.target.value})}),e.jsx(b,{type:"date","aria-label":"Até",value:d.to,onChange:n=>H({...d,to:n.target.value})})]}),e.jsxs(T,{"aria-label":"Filtrar situação",value:N,onChange:n=>R(n.target.value),children:[e.jsx("option",{value:"all",children:"Todas as situações"}),Object.entries($e).map(([n,o])=>e.jsx("option",{value:n,children:o},n))]}),e.jsxs(T,{"aria-label":"Filtrar pagamento",value:E,onChange:n=>oe(n.target.value),children:[e.jsx("option",{value:"all",children:"Pagos e a receber"}),e.jsx("option",{value:"paid",children:"Pagos"}),e.jsx("option",{value:"unpaid",children:"A receber"})]})]}),M==="calendar"?e.jsx(Xt,{orders:ce,month:Se,today:t,onMonthChange:X,onSelectOrder:n=>A({kind:"edit",order:n}),onSelectDay:n=>A({kind:"add",dueDate:n})}):e.jsxs(e.Fragment,{children:[e.jsxs(Vt,{"aria-label":"Resumo do período",children:[e.jsxs("div",{children:["Pedidos",e.jsx("strong",{children:I.count})]}),e.jsxs("div",{children:["Faturamento",e.jsxs("strong",{children:["R$ ",P(I.revenue)]})]}),e.jsxs("div",{title:I.hasUnknownCost?He:void 0,children:["Lucro estimado",I.hasUnknownCost?"*":"",e.jsxs("strong",{children:["R$ ",P(I.profit)]})]}),e.jsxs("div",{children:["A receber",e.jsxs("strong",{children:["R$ ",P(I.receivable)]})]})]}),a()]})]}),e.jsx(Ct,{isOpen:$.isOpen,onClose:$.close,title:c,size:"large",footer:e.jsxs(St,{noDivider:!0,children:[e.jsx(w,{type:"button",variant:"secondary",onClick:$.close,children:"Cancelar"}),e.jsx(w,{type:"submit",form:"order-form",variant:"primary",disabled:S.isBusy||G.isBusy,children:C.kind==="edit"?"Salvar Alterações":"Salvar Pedido"})]}),children:e.jsx(_t,{initialValues:we,isEditing:C.kind==="edit",cakes:l.cakes,bundles:l.bundles,sizesById:l.sizesById,config:l.config,customers:F,orders:j,onSubmit:ve},Ce)}),e.jsx(kt,{isOpen:u.isOpen,title:"Remover Pedido",message:"Tem certeza que deseja remover este pedido? Para manter o histórico, prefira marcá-lo como Cancelado.",confirmText:"Remover",cancelText:"Cancelar",variant:"danger",onConfirm:D,onCancel:u.close})]})}export{ps as Sales};
