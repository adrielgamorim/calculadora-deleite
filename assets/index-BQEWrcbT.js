const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/DashboardOverview-DHCMAJ79.js","assets/react-Dlav_2yw.js","assets/vendor-DtCMEsGU.js","assets/salesStats-Be0Upuql.js","assets/csv-BsNz6yUN.js","assets/firebase-DCMyRTAy.js","assets/DashboardCalculator-7lvWZz4y.js","assets/Pagination.styled-BIedQ75z.js","assets/Ingredients-DgVzo21n.js","assets/Actions-BESLcamF.js","assets/Badge-DYUPO5Ew.js","assets/useSearch-BDlO3OIH.js","assets/Bundles-B8gL_odR.js","assets/CakeForm.styled-BuwGPat6.js","assets/react-select-BcghoVvK.js","assets/Cakes-BmcsBXB4.js","assets/Sizes-KO0G2_1V.js","assets/Menu-CayMsn91.js","assets/Sales-zKmgkMcB.js","assets/WhatsAppLink-Y0CsZXpc.js","assets/Customers-iTNCIUql.js"])))=>i.map(i=>d[i]);
import{r as p,j as i,u as Qe,L as U,O as Ue,H as jt,c as St,d as D,e as Pt}from"./react-Dlav_2yw.js";import{Q as z,S as j,T as m,U as ee,V as ue,X as Y,Y as It,Z as zt,$ as Mt,a0 as Dt,a1 as Et,a2 as Ft,a3 as At,a4 as qt}from"./vendor-DtCMEsGU.js";import{i as Ot,a as Tt,p as Lt,g as Bt,G as Rt,s as Nt,b as _t,c as Qt,d as Ut,e as Ht,f as le,h as Wt,j as Vt,k as Me,l as Yt,m as Gt,w as Kt,n as Xt,o as Jt,q as Zt,r as en}from"./firebase-DCMyRTAy.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&r(a)}).observe(document,{childList:!0,subtree:!0});function n(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function r(o){if(o.ep)return;o.ep=!0;const s=n(o);fetch(o.href,s)}})();const tn="modulepreload",nn=function(e){return"/calculadora-deleite/"+e},De={},_=function(t,n,r){let o=Promise.resolve();if(n&&n.length>0){let d=function(g){return Promise.all(g.map(h=>Promise.resolve(h).then(y=>({status:"fulfilled",value:y}),y=>({status:"rejected",reason:y}))))};document.getElementsByTagName("link");const a=document.querySelector("meta[property=csp-nonce]"),c=a?.nonce||a?.getAttribute("nonce");o=d(n.map(g=>{if(g=nn(g),g in De)return;De[g]=!0;const h=g.endsWith(".css"),y=h?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${g}"]${y}`))return;const v=document.createElement("link");if(v.rel=h?"stylesheet":tn,h||(v.as="script"),v.crossOrigin="",v.href=g,c&&v.setAttribute("nonce",c),document.head.appendChild(v),h)return new Promise((k,l)=>{v.addEventListener("load",k),v.addEventListener("error",()=>l(new Error(`Unable to preload CSS for ${g}`)))})}))}function s(a){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=a,window.dispatchEvent(c),!c.defaultPrevented)throw a}return o.then(a=>{for(const c of a||[])c.status==="rejected"&&s(c.reason);return t().catch(s)})},He=p.createContext(void 0),We=()=>{const e=p.useContext(He);if(!e)throw new Error("useAuth must be used inside an AuthProvider");return e},on=z`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`,rn=z`
  from {
    transform: translateY(20px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
`,sn=z`
  from {
    transform: translateY(100%);
  }
  to {
    transform: translateY(0);
  }
`,an=z`
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
`,cn=z`
  from {
    transform: translateY(100%);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
`;z`
  from {
    transform: translateX(-100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
`;z`
  from {
    transform: translateY(-20px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
`;z`
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
`;z`
  from {
    transform: scale(0.9);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
`;z`
  from {
    transform: scale(1);
    opacity: 1;
  }
  to {
    transform: scale(0.9);
    opacity: 0;
  }
`;const dn=z`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`;z`
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
`;z`
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
`;const ln={small:j`
    padding: ${e=>e.theme.spacing.xs} ${e=>e.theme.spacing.sm};
    font-size: ${e=>e.theme.typography.fontSize.sm};
    min-height: 32px;
  `,medium:j`
    padding: ${e=>e.theme.spacing.sm} ${e=>e.theme.spacing.md};
    font-size: ${e=>e.theme.typography.fontSize.base};
    min-height: 40px;
  `,large:j`
    padding: ${e=>e.theme.spacing.md} ${e=>e.theme.spacing.lg};
    font-size: ${e=>e.theme.typography.fontSize.lg};
    min-height: 48px;
  `},un={primary:j`
    background: ${e=>e.theme.colors.primary};
    color: ${e=>e.theme.colors.onPrimary};
    border: ${e=>e.theme.spacing.xxs} solid ${e=>e.theme.colors.primary};

    &:hover:not(:disabled) {
      background: ${e=>e.theme.colors.primaryHover};
      border-color: ${e=>e.theme.colors.primaryHover};
    }

    &:active:not(:disabled) {
      background: ${e=>e.theme.colors.primaryPressed};
      border-color: ${e=>e.theme.colors.primaryPressed};
    }
  `,secondary:j`
    background: transparent;
    color: ${e=>e.theme.colors.textPrimary};
    border: ${e=>e.theme.spacing.xxs} solid ${e=>e.theme.colors.border};

    &:hover:not(:disabled) {
      background: ${e=>e.theme.colors.hover};
      border-color: ${e=>e.theme.colors.borderHover};
    }

    &:active:not(:disabled) {
      background: ${e=>e.theme.colors.pressed};
    }
  `,danger:j`
    background: ${e=>e.theme.colors.error};
    color: ${e=>e.theme.colors.onPrimary};
    border: ${e=>e.theme.spacing.xxs} solid ${e=>e.theme.colors.error};

    &:hover:not(:disabled) {
      background: ${e=>e.theme.colors.errorLight};
      border-color: ${e=>e.theme.colors.errorLight};
    }

    &:active:not(:disabled) {
      background: ${e=>e.theme.colors.errorDark};
      border-color: ${e=>e.theme.colors.errorDark};
    }
  `,ghost:j`
    background: transparent;
    color: ${e=>e.theme.colors.textPrimary};
    border: ${e=>e.theme.spacing.xxs} solid transparent;

    &:hover:not(:disabled) {
      background: ${e=>e.theme.colors.hover};
    }

    &:active:not(:disabled) {
      background: ${e=>e.theme.colors.pressed};
    }
  `},C=m.button`
  /* Reset */
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${e=>e.theme.spacing.xs};
  font-family: ${e=>e.theme.typography.fontFamily.sans};
  font-weight: ${e=>e.theme.typography.fontWeight.medium};
  border-radius: ${e=>e.theme.spacing.xs};
  cursor: pointer;
  user-select: none;
  transition: ${e=>e.theme.animations.transitions.default};
  white-space: nowrap;

  /* Size */
  ${e=>ln[e.size||"medium"]}

  /* Variant */
  ${e=>un[e.variant||"primary"]}

  /* Full Width */
  ${e=>e.fullWidth&&j`
    width: 100%;
  `}

  /* Disabled */
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  /* Loading */
  ${e=>e.isLoading&&j`
    position: relative;
    color: transparent;
    pointer-events: none;

    &::after {
      content: '';
      position: absolute;
      width: 16px;
      height: 16px;
      top: 50%;
      left: 50%;
      margin-left: -8px;
      margin-top: -8px;
      border: ${t=>t.theme.spacing.xxs} solid currentColor;
      border-radius: 50%;
      border-right-color: transparent;
      animation: ${dn} 0.6s linear infinite;
    }
  `}

  /* Focus */
  &:focus-visible {
    outline: ${e=>e.theme.spacing.xxs} solid ${e=>e.theme.colors.primary};
    outline-offset: ${e=>e.theme.spacing.xxs};
  }

  /* Mobile touch target */
  ${e=>e.theme.mediaQueries.maxMobile} {
    min-height: 44px;
  }
`;C.defaultProps={variant:"primary",size:"medium",type:"button"};const Ir=m.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.spacing.xl};
  padding: ${e=>e.theme.spacing.lg} 0;
  max-width: 1400px;
  margin: 0 auto;
  width: 100%;
  min-width: 0;
`,zr=m.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.spacing.md};
`,Mr=m.h1`
  margin: 0;
  font-size: ${e=>e.theme.typography.fontSize["2xl"]};
  font-weight: ${e=>e.theme.typography.fontWeight.bold};
  color: ${e=>e.theme.colors.textPrimary};
`,Dr=m.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr 1fr 1fr 1fr;
  align-items: center;
  gap: ${e=>e.theme.spacing.xl};
  width: 100%;
  min-width: 0;

  & > *:first-child {
    grid-column: 3;
    min-width: 0;
  }

  & > *:nth-child(2) {
    grid-column: 4;
  }

  ${e=>e.theme.mediaQueries.maxMobile} {
    grid-template-columns: 1fr;
    
    & > *:first-child,
    & > *:nth-child(2) {
      grid-column: 1;
      width: 100%;
    }
  }
`;m.div`
  display: flex;
  gap: ${e=>e.theme.spacing.sm};
  align-items: center;

  ${e=>e.theme.mediaQueries.maxMobile} {
    width: 100%;
  }
`;const mn=m.div`
  text-align: center;
  padding: ${e=>e.theme.spacing["2xl"]};
  color: ${e=>e.theme.colors.textSecondary};
  font-size: ${e=>e.theme.typography.fontSize.base};
`;class hn extends p.Component{state={hasError:!1};static getDerivedStateFromError(){return{hasError:!0}}componentDidCatch(t,n){console.error(t,n.componentStack)}render(){return this.state.hasError?i.jsxs(mn,{role:"alert",children:[i.jsx("p",{children:"Não foi possível carregar esta página. Talvez uma nova versão tenha sido publicada."}),i.jsx(C,{variant:"primary",onClick:()=>window.location.reload(),children:"Recarregar"})]}):this.props.children}}const pn="1.0.1",gn={version:pn},fn=m.footer`
  font-size: ${e=>e.theme.typography.fontSize.xs};
  text-align: center;
  padding: ${e=>e.theme.spacing.md};
  color: ${e=>e.theme.colors.textTertiary};
  margin-top: auto;
`,Ee=m.p`
  margin: ${e=>e.theme.spacing.xs} 0;
`;function yn(){return i.jsxs(fn,{children:[i.jsxs(Ee,{children:["© ",new Date().getFullYear()," Calculadora D'Leite. Todos os direitos reservados."]}),i.jsxs(Ee,{children:["Versão ",gn.version]})]})}const xn={apiKey:"AIzaSyDCZtDHtJbGDHY4Dy2TXTh-Cd9TB6Ouz5M",authDomain:"calculadora-deleite.firebaseapp.com",projectId:"calculadora-deleite",storageBucket:"calculadora-deleite.firebasestorage.app",messagingSenderId:"499021770511",appId:"1:499021770511:web:dd150600ceebee0364587a",measurementId:"G-H1NYDH4PM8"},Ve=Ot(xn),V=Tt(Ve,{ignoreUndefinedProperties:!0,localCache:Lt({tabManager:Ht()})}),ae=Bt(Ve),bn=new Rt,$n=async()=>{try{return await Nt(ae,_t),await Qt(ae,bn)}catch(e){throw console.error("Error logging in: ",e),e}},Fe=async()=>{try{await Ut(ae)}catch(e){throw console.error("Error signing out:",e),e}};async function F(e){const t=Me(V,e);return(await Xt(t)).docs.map(r=>({id:r.id,...r.data()}))}function vn(e,t,n){return Jt(Me(V,e),r=>t(r.docs.map(o=>({id:o.id,...o.data()}))),n)}async function kn(e,t){const n=le(V,e,t),r=await Zt(n);return r.exists()?{id:r.id,...r.data()}:null}async function Ye(e,t){const n=Me(V,e);return(await Yt(n,t)).id}async function be(e,t,n){const r=le(V,e,t),o=Object.fromEntries(Object.entries(n).map(([s,a])=>[s,a===void 0?Wt():a]));await Vt(r,o,{merge:!0})}async function wn(e,t){const n=le(V,e,t);await Gt(n)}async function Cn(e){for(let n=0;n<e.length;n+=400){const r=Kt(V);for(const o of e.slice(n,n+400))r.set(le(V,o.collection,o.id),o.data);await r.commit()}}class ${static ingredients="/ingredients/";static bundles="/bundles/";static cakes="/cakes/";static config="/config/";static sizes="/sizes/";static orders="/orders/";static customers="/customers/";static allowedUsers="/allowedUsers/"}const oe={name:"Configurações",conversionRate:100,frame15PackagingPrice:0,frame25PackagingPrice:0,frame35PackagingPrice:0,slicePackagingPrice:0,ifoodTax:0,roundingStrategy:"none",laborCostPerHour:0,overheadPercentage:0,wastePercentage:0,priceStaleDays:90};function Ge(e){return Math.round(e*1e6)/1e4}function Ke(e){return Math.ceil(Ge(e))/100}function $e(e){return Ke(e).toFixed(2).replace(".",",")}function re(e,t){let n=e.quantity;return!n||n<=0?0:((e.unit==="kg"||e.unit==="l")&&(n*=1e3),e.price/n*t)}function ve(e){const t=(e.hydratedIngredients??[]).reduce((r,o)=>r+re(o.ingredient,o.quantity),0),n=(e.hydratedBundles??[]).reduce((r,o)=>r+(o.hydratedQuantities??[]).reduce((s,a)=>s+re(a.ingredient,a.quantity),0),0);return t+n}function ke(e,t){return e/(t/100)}function we(e,t){return e/(1-t/100)}function ne(e,t){const n=Math.ceil(Ge(e));switch(t){case"to_90":return Ae(n,90)/100;case"to_50":return Ae(n,50)/100;case"to_integer":return Math.ceil(n/100);default:return n/100}}function Ae(e,t){let n=Math.floor(e/100)*100+t;return n<e&&(n+=100),n}function jn(e){const t=[],n=o=>typeof o=="number"&&Number.isFinite(o);(!n(e.conversionRate)||e.conversionRate<=0||e.conversionRate>100)&&t.push("O custo sobre o preço (CMV) deve ser maior que 0 e no máximo 100%."),(!n(e.ifoodTax)||e.ifoodTax<0||e.ifoodTax>=100)&&t.push("A taxa do iFood deve ser de 0% a menos de 100%."),(!n(e.slicePackagingPrice)||e.slicePackagingPrice<0)&&t.push("O valor da embalagem da fatia deve ser um número maior ou igual a 0.");const r=[[e.laborCostPerHour,"O valor da hora de trabalho"],[e.overheadPercentage,"O percentual de gás/energia"],[e.wastePercentage,"O percentual de perdas"]];for(const[o,s]of r)o!==void 0&&(!n(o)||o<0)&&t.push(`${s} deve ser um número maior ou igual a 0.`);return e.priceStaleDays!==void 0&&(!n(e.priceStaleDays)||e.priceStaleDays<1)&&t.push("O prazo de preço desatualizado deve ser de pelo menos 1 dia."),t}function Er(e){const t=[];return e.name.trim()||t.push("Informe o nome do tamanho."),(!Number.isInteger(e.slices)||e.slices<1)&&t.push("O número de fatias deve ser um inteiro maior que 0."),(!Number.isFinite(e.packagingPrice)||e.packagingPrice<0)&&t.push("O valor da embalagem deve ser maior ou igual a 0."),t}function Sn(e,t){const n=ve(e),r=n*((t.wastePercentage??0)/100),o=n*((t.overheadPercentage??0)/100),s=(e.prepMinutes??0)/60*(t.laborCostPerHour??0);return{ingredients:n,waste:r,overhead:o,labor:s,total:n+r+o+s}}function Pn(e){return e>0?100/e:0}function Xe(e,t,n){if(!(n.slices>0))throw new Error(`Tamanho inválido: ${n.name}`);const r=n.packagingPrice,o=Sn(e,t),s=o.total,a=s/n.slices,c=ke(s,t.conversionRate),d=ke(a,t.conversionRate),g=c+r,h=d+t.slicePackagingPrice,y=ne(g,t.roundingStrategy),v=ne(h,t.roundingStrategy),k=ne(we(g,t.ifoodTax),t.roundingStrategy),l=ne(we(h,t.ifoodTax),t.roundingStrategy),x=f=>f*(1-t.ifoodTax/100);return{ingredientsCost:o.ingredients,indirectCost:o.waste+o.overhead+o.labor,base:s,baseWithPackaging:s+r,baseSlice:a,baseSliceWithPackaging:a+t.slicePackagingPrice,converted:c,convertedWithPackaging:g,convertedSlice:d,convertedSliceWithPackaging:h,sellingBasePrice:y,sellingSlicePrice:v,ifoodSellingBasePrice:k,ifoodSellingSlicePrice:l,profitBase:y-(s+r),profitSlice:v-(a+t.slicePackagingPrice),ifoodProfitBase:x(k)-(s+r),ifoodProfitSlice:x(l)-(a+t.slicePackagingPrice)}}const Ce={parseDecimal(e){const t=e.trim(),n=/^-?\d{1,3}(\.\d{3})+(,\d*)?$/.test(t)?t.replace(/\./g,""):t;return parseFloat(n.replace(",","."))},ceilDecimal(e){return Ke(e)},humanizePrice(e){return $e(e)},convertUnitForDisplay(e){return e==="kg"?"g":e==="l"?"ml":e},calculateIngredientCost(e,t){return re(e,t)},getIngredientOptionsForSelect(e){return e.map(t=>({value:t.id,label:t.name})).sort((t,n)=>t.label.localeCompare(n.label,"pt-BR"))},downloadTextFile(e,t,n){const r=URL.createObjectURL(new Blob([t],{type:n})),o=document.createElement("a");o.href=r,o.download=e,o.style.display="none",document.body.appendChild(o),o.click(),setTimeout(()=>{o.remove(),URL.revokeObjectURL(r)},1e3)}},In=["kg","g","l","ml","un"];function Je(e){return typeof e=="string"&&In.includes(e)}function X(e){return typeof e=="string"?e||null:e&&typeof e=="object"&&typeof e.id=="string"&&e.id||null}function I(e){if(typeof e=="number")return Number.isFinite(e)?e:0;const t=typeof e=="string"?parseFloat(e.replace(",",".")):NaN;return Number.isFinite(t)?t:0}function Z(e){if(!Array.isArray(e))return[];const t=new Set;return e.flatMap(n=>{const r=X(n?.ingredientId);return!r||t.has(r)?[]:(t.add(r),[{ingredientId:r,quantity:I(n.quantity)}])})}function Ze(e){return{id:e.id,name:typeof e.name=="string"?e.name.trim():"",price:I(e.price),quantity:I(e.quantity),unit:e.unit,priceUpdatedAt:typeof e.priceUpdatedAt=="string"?e.priceUpdatedAt:void 0,priceHistory:Array.isArray(e.priceHistory)?e.priceHistory.map(t=>({price:I(t?.price),quantity:I(t?.quantity),unit:Je(t?.unit)?t.unit:void 0,date:String(t?.date??"")})):void 0}}function zn(e){return Array.isArray(e.ingredients)?e.ingredients.some(t=>!(t&&typeof t=="object"&&"ingredientId"in t)):!0}function qe(e){return Array.isArray(e.bundles)&&e.bundles.some(t=>!(t&&typeof t=="object"&&"quantityOverrides"in t))}function je(e){const t=new Set,n=Array.isArray(e.ingredients)?e.ingredients.flatMap(r=>{const o=r&&typeof r=="object"&&"ingredientId"in r,s=X(o?r.ingredientId:r);return!s||t.has(s)?[]:(t.add(s),[{ingredientId:s,quantity:o?I(r.quantity):0}])}):[];return{id:e.id,name:typeof e.name=="string"?e.name.trim():"",ingredients:n}}function Se(e){const t=Array.isArray(e.bundles)?e.bundles.flatMap(n=>{const r=n,o=X(r?.id)??X(r?.bundleId);if(!o)return[];const s="quantityOverrides"in(r??{})?Z(r.quantityOverrides):Z(r.ingredientQuantities).filter(a=>a.quantity>0);return[{id:o,quantityOverrides:s}]}):[];return{id:e.id,name:typeof e.name=="string"?e.name.trim():"",frame:e.frame,prepMinutes:e.prepMinutes===void 0?void 0:I(e.prepMinutes),ingredients:Z(e.ingredients),bundles:t}}function Mn(e){return{name:e.name,price:e.price,quantity:e.quantity,unit:e.unit,priceUpdatedAt:e.priceUpdatedAt,priceHistory:e.priceHistory}}function Dn(e){return{name:e.name,ingredients:e.ingredients.map(t=>({ingredientId:t.ingredientId,quantity:t.quantity}))}}function En(e){return{name:e.name,frame:e.frame,prepMinutes:e.prepMinutes,ingredients:(e.ingredients??[]).map(t=>({ingredientId:t.ingredientId,quantity:t.quantity})),bundles:(e.bundles??[]).map(t=>({id:t.id,quantityOverrides:t.quantityOverrides.map(n=>({ingredientId:n.ingredientId,quantity:n.quantity}))}))}}function K(e){return new Map(e.filter(t=>t.id).map(t=>[t.id,t]))}function Pe(e,t){return e.map(n=>({...n,hydratedIngredients:n.ingredients.flatMap(r=>{const o=t.get(r.ingredientId);return o?[{...r,ingredient:o}]:[]})}))}function Fn(e,t,n){const r=new Map(t.quantityOverrides.map(o=>[o.ingredientId,o.quantity]));return e.ingredients.flatMap(o=>{const s=n.get(o.ingredientId);if(!s)return[];const a=r.get(o.ingredientId);return[{ingredientId:o.ingredientId,ingredient:s,recipeQuantity:o.quantity,quantity:a??o.quantity,isOverride:a!==void 0&&a!==o.quantity}]})}function Ie(e,t,n){return e.map(r=>({...r,hydratedIngredients:(r.ingredients??[]).flatMap(o=>{const s=t.get(o.ingredientId);return s?[{...o,ingredient:s}]:[]}),hydratedBundles:(r.bundles??[]).flatMap(o=>{const s=n.get(o.id);return s?[{...o,bundle:s,hydratedQuantities:Fn(s,o,t)}]:[]})}))}function Fr(e,t){return t.some(n=>n.ingredients.some(r=>r.ingredientId===e))}function Ar(e,t){return t.some(n=>n.ingredients?.some(r=>r.ingredientId===e)||n.bundles?.some(r=>r.quantityOverrides.some(o=>o.ingredientId===e)))}function qr(e,t){return t.some(n=>n.bundles?.some(r=>r.id===e))}function Or(e,t){const n=[];for(const r of e.ingredients){const o=t.get(r.ingredientId);o?r.quantity>0||n.push(`${o.name} sem quantidade na receita.`):n.push("Usa um ingrediente que foi removido.")}return n}function Tr(e,t,n){const r=[],o=s=>t.get(s)?.name??"ingrediente removido";for(const s of e.ingredients??[])t.has(s.ingredientId)?s.quantity>0||r.push(`${o(s.ingredientId)} está com quantidade 0.`):r.push("Usa um ingrediente que foi removido.");for(const s of e.bundles??[]){const a=n.get(s.id);if(!a){r.push("Usa um conjunto que foi removido.");continue}const c=new Map(s.quantityOverrides.map(d=>[d.ingredientId,d.quantity]));for(const d of a.ingredients)!c.has(d.ingredientId)&&!(d.quantity>0)&&r.push(`${a.name}: ${o(d.ingredientId)} sem quantidade na receita.`);for(const d of c.keys())a.ingredients.some(g=>g.ingredientId===d)||r.push(`${a.name}: ajuste de ${o(d)} ignorado (não faz mais parte da receita).`)}return r}function N(e){return e.normalize("NFD").replace(/[̀-ͯ]/g,"").trim().replace(/\s+/g," ").toLowerCase()}function Lr(e,t,n,r=()=>!0){const o=N(t);return e.some(s=>s.id!==n&&r(s)&&N(s.name)===o)}const me={frame15:"frame15",frame25:"frame25",frame35:"frame35"},he={frame15:8,frame25:12,frame35:16};function et(e){return[{id:me.frame15,name:"Aro 15",slices:he.frame15,packagingPrice:e.frame15PackagingPrice??0},{id:me.frame25,name:"Aro 25",slices:he.frame25,packagingPrice:e.frame25PackagingPrice??0},{id:me.frame35,name:"Aro 35",slices:he.frame35,packagingPrice:e.frame35PackagingPrice??0}]}function tt(e){return{id:e.id,name:typeof e.name=="string"?e.name.trim():"",slices:Math.round(I(e.slices)),packagingPrice:I(e.packagingPrice)}}function Oe(e){return{name:e.name,slices:e.slices,packagingPrice:e.packagingPrice}}function Br(e,t){return t.some(n=>n.frame===e)}function Rr(e,t){return t.get(e)?.name??"Tamanho removido"}const An={pending:"Pendente",delivered:"Entregue",cancelled:"Cancelado"},qn={counter:"Balcão",order:"Encomenda",ifood:"iFood",whatsapp:"WhatsApp",instagram:"Instagram",other:"Outro"},On={cake:"Bolo",slice:"Fatia",bundle:"Conjunto",custom:"Outro"},Tn={pix:"Pix",cash:"Dinheiro",card:"Cartão",other:"Outro"},Ln={pickup:"Retirada",delivery:"Entrega"};function nt(e){const t=e.getFullYear(),n=String(e.getMonth()+1).padStart(2,"0"),r=String(e.getDate()).padStart(2,"0");return`${t}-${n}-${r}`}function Bn(e,t){const[n,r,o]=e.split("-").map(Number);return nt(new Date(n,r-1,o+t))}const ce=/^\d{4}-\d{2}-\d{2}$/;function Nr(e){if(!ce.test(e))return"sem data";const[t,n,r]=e.split("-").map(Number);return`${new Date(t,n-1,r).toLocaleDateString("pt-BR",{weekday:"short"})} ${String(r).padStart(2,"0")}/${String(n).padStart(2,"0")}`}function _r(e){return{name:"",items:[],channel:"order",orderDate:e,dueDate:e,fulfillment:"pickup",deliveryFee:0,discount:0,status:"pending",paid:!1}}function Qr(e,t,n,r){const o=Xe(e,n,t);return{kind:"cake",refId:e.id,description:`${e.name} - ${t.name}`,quantity:1,unitPrice:r==="ifood"?o.ifoodSellingBasePrice:o.sellingBasePrice,unitCost:o.baseWithPackaging}}function Ur(e,t,n,r){const o=Xe(e,n,t);return{kind:"slice",refId:e.id,description:`${e.name} - fatia`,quantity:1,unitPrice:r==="ifood"?o.ifoodSellingSlicePrice:o.sellingSlicePrice,unitCost:o.baseSliceWithPackaging}}function Rn(e,t){return(e.hydratedIngredients??[]).reduce((r,o)=>r+re(o.ingredient,o.quantity),0)*(1+((t.wastePercentage??0)+(t.overheadPercentage??0))/100)}function Hr(e,t,n){const r=Rn(e,t),o=ke(r,t.conversionRate),s=n==="ifood"?we(o,t.ifoodTax):o;return{kind:"bundle",refId:e.id,description:`${e.name} (receita)`,quantity:1,unitPrice:ne(s,t.roundingStrategy),unitCost:r}}function Nn(e){const t=e.items.reduce((s,a)=>s+a.quantity*a.unitPrice,0),n=e.items.reduce((s,a)=>s+a.quantity*(a.unitCost??0),0),r=t+e.deliveryFee-e.discount,o=Math.max(0,t-e.discount)*((e.marketplaceFee??0)/100);return{subtotal:t,total:r,cost:n,fees:o,profit:t-e.discount-n-o,hasUnknownCost:e.items.some(s=>s.unitCost===void 0)}}function Wr(e,t){return e.map(n=>n.channel==="ifood"&&n.marketplaceFee===void 0?{...n,marketplaceFee:t}:n)}function Vr(e){const t=[];return e.name.trim()||t.push("Informe o nome do cliente."),e.items.length===0&&t.push("Adicione pelo menos um item."),e.items.forEach((n,r)=>{const o=n.description.trim()||`Item ${r+1}`;n.description.trim()||t.push(`Item ${r+1}: informe a descrição.`),n.quantity>0||t.push(`${o}: a quantidade deve ser maior que 0.`),n.unitPrice>=0||t.push(`${o}: preço inválido.`),n.unitCost!==void 0&&!(n.unitCost>=0)&&t.push(`${o}: custo inválido.`)}),ce.test(e.orderDate)||t.push("Informe a data do pedido."),ce.test(e.dueDate)||t.push("Informe a data de entrega/retirada."),e.deliveryFee>=0||t.push("A taxa de entrega deve ser maior ou igual a 0."),e.discount>=0||t.push("O desconto deve ser maior ou igual a 0."),e.discount>Nn(e).subtotal&&t.push("O desconto não pode ser maior que o valor dos itens."),e.fulfillment==="delivery"&&!e.address?.trim()&&t.push("Informe o endereço de entrega."),t}const ie=(e,t,n)=>typeof e=="string"&&e in t?e:n,E=e=>typeof e=="string"?e:"";function _n(e){const t=e;return{id:e.id,name:E(t.name).trim(),customerPhone:E(t.customerPhone)||void 0,customerId:E(t.customerId)||void 0,items:Array.isArray(t.items)?t.items.map(n=>({kind:ie(n?.kind,On,"custom"),refId:E(n?.refId)||void 0,description:E(n?.description),quantity:I(n?.quantity),unitPrice:I(n?.unitPrice),unitCost:n?.unitCost===void 0||n?.unitCost===null?void 0:I(n.unitCost)})):[],channel:ie(t.channel,qn,"other"),marketplaceFee:t.marketplaceFee===void 0||t.marketplaceFee===null?void 0:I(t.marketplaceFee),orderDate:E(t.orderDate),dueDate:E(t.dueDate),dueTime:E(t.dueTime)||void 0,fulfillment:ie(t.fulfillment,Ln,"pickup"),address:E(t.address)||void 0,deliveryFee:I(t.deliveryFee),discount:I(t.discount),status:ie(t.status,An,"pending"),paid:t.paid===!0,paymentMethod:typeof t.paymentMethod=="string"&&t.paymentMethod in Tn?t.paymentMethod:void 0,notes:E(t.notes)||void 0,createdAt:E(t.createdAt)||void 0}}function Yr(e){const{id:t,...n}=e;return{...n,name:e.name.trim(),address:e.fulfillment==="delivery"?e.address?.trim():void 0,items:e.items.map(r=>({...r,description:r.description.trim()}))}}function Gr(e,t){const n=N(t.search??""),r=n.replace(/\D/g,""),o=r.length>=3&&!/[a-z]/.test(n),s=a=>o&&(a??"").replace(/\D/g,"").includes(r);return e.filter(a=>(!t.from||a.dueDate>=t.from)&&(!t.to||a.dueDate<=t.to)&&(!t.status||t.status==="all"||a.status===t.status)&&(!t.paid||t.paid==="all"||a.paid===(t.paid==="paid"))&&(!n||N(a.name).includes(n)||s(a.customerPhone)||a.items.some(c=>N(c.description).includes(n)))).sort((a,c)=>`${c.dueDate} ${c.dueTime??""}`.localeCompare(`${a.dueDate} ${a.dueTime??""}`))}function Kr(e,t,n){const r=Bn(t,n-1),o=e.filter(a=>a.status==="pending"&&ce.test(a.dueDate)&&a.dueDate<=r).sort((a,c)=>`${a.dueDate} ${a.dueTime??"99:99"}`.localeCompare(`${c.dueDate} ${c.dueTime??"99:99"}`)),s=[];for(const a of o){const c=a.dueDate<t,d=c?"overdue":a.dueDate;let g=s.find(h=>c?h.overdue:h.date===d&&!h.overdue);g||(g={date:c?a.dueDate:d,overdue:c,orders:[]},s.push(g)),g.orders.push(a)}return s}function Xr(e,t){const n=new Map,r=new Set(e.map(s=>s.id));for(const s of e)n.set(N(s.name),{name:s.name,phone:s.phone,address:s.address,customerId:s.id});const o=[...t].sort((s,a)=>(a.orderDate??"").localeCompare(s.orderDate??""));for(const s of o){if(s.customerId&&r.has(s.customerId))continue;const a=N(s.name);a&&!n.has(a)&&n.set(a,{name:s.name,phone:s.customerPhone,address:s.address})}return[...n.values()].sort((s,a)=>s.name.localeCompare(a.name,"pt-BR"))}function Jr(e,t){const n=N(t);return n?e.find(r=>N(r.name)===n):void 0}const q={ingredients:["ingredients"],bundles:["bundles"],cakes:["cakes"],config:["config"],sizes:["sizes"],orders:["orders"],customers:["customers"]},Te=new WeakMap;function ot(e,t,n,r){return()=>{let o=Te.get(e);o||(o=new Map,Te.set(e,o));const s=o.get(n);if(s?.latest)return Promise.resolve(s.latest);if(s?.ready)return s.ready;const a={},c=o;return c.set(n,a),a.ready=new Promise((d,g)=>{vn(n,h=>{const y=h.map(r),v=a.latest===void 0;a.latest=y,v?d(y):e.setQueryData(t,y)},h=>{c.get(n)===a&&c.delete(n),a.latest===void 0?g(h):e.invalidateQueries({queryKey:t})})}),a.ready}}function Zr(){const e=ee();return Y({queryKey:q.orders,queryFn:ot(e,q.orders,$.orders,_n)})}function ei(){const e=ee();return Y({queryKey:q.customers,queryFn:ot(e,q.customers,$.customers,t=>t)})}function Qn(){return Y({queryKey:q.ingredients,queryFn:async()=>(await F($.ingredients)).map(Ze)})}function Un(){return Y({queryKey:q.bundles,queryFn:async()=>(await F($.bundles)).map(je)})}function Hn(){return Y({queryKey:q.cakes,queryFn:async()=>(await F($.cakes)).map(Se)})}function rt(){return Y({queryKey:q.config,queryFn:async()=>({...oe,...(await F($.config))[0]})})}function Wn(){return Y({queryKey:q.sizes,queryFn:async()=>(await F($.sizes)).map(tt)})}const se=[];function ti(){const e=Qn(),t=Un(),n=Hn(),r=Wn(),o=rt(),s=e.data??se,a=t.data??se,c=n.data??se,d=p.useMemo(()=>K(s),[s]),g=p.useMemo(()=>Pe(a,d),[a,d]),h=p.useMemo(()=>K(g),[g]),y=p.useMemo(()=>Ie(c,d,h),[c,d,h]),v=o.data??oe,k=r.data??se,l=k.length===0,x=p.useMemo(()=>l?et(v):[...k].sort((u,b)=>u.name.localeCompare(b.name,"pt-BR",{numeric:!0})),[l,k,v]),f=p.useMemo(()=>K(x),[x]);return{ingredients:s,bundles:g,cakes:y,ingredientsById:d,bundlesById:h,sizes:x,sizesById:f,isLegacySizes:l,config:v,isLoading:e.isPending||t.isPending||n.isPending||r.isPending||o.isPending,error:e.error??t.error??n.error??r.error??o.error}}function ni(e,t){const n=ee(),r=()=>n.invalidateQueries({queryKey:t}),o=ue({mutationFn:async({id:c,data:d})=>c?(await be(e,c,d),c):Ye(e,d),onSuccess:r}),s=ue({mutationFn:({id:c,data:d})=>be(e,c,d),onSuccess:r}),a=ue({mutationFn:c=>wn(e,c),onSuccess:r});return{save:o,patch:s,remove:a,isBusy:o.isPending||s.isPending||a.isPending}}const it=p.createContext(void 0);function st(){const e=p.useContext(it);if(!e)throw new Error("useToastContext must be used within a ToastProvider");return e}const Vn=m.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  animation: ${on} ${e=>e.theme.animations.duration.normal} ${e=>e.theme.animations.easing.easeOut};
  backdrop-filter: blur(4px);
`,Yn={xxs:`
    width: 90%;
    max-width: 280px;
    min-height: 200px;
  `,xs:`
    width: 90%;
    max-width: 320px;
    min-height: 200px;
  `,small:`
    width: 90%;
    max-width: 400px;
    min-height: 200px;
  `,medium:`
    width: 90%;
    max-width: 600px;
    min-height: 300px;
  `,large:`
    width: 90%;
    max-width: 900px;
    min-height: 600px;
  `},Gn=m.div`
  background: ${e=>e.theme.colors.surface};
  border-radius: ${e=>e.theme.spacing.sm};
  box-shadow: ${e=>e.theme.shadows.xl};
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  animation: ${rn} ${e=>e.theme.animations.duration.normal} ${e=>e.theme.animations.easing.easeOut};
  
  ${e=>Yn[e.$size]}
  ${e=>e.$minHeight&&`min-height: ${e.$minHeight};`}

  /* Mobile: full-screen */
  ${e=>e.theme.mediaQueries.maxMobile} {
    width: 100%;
    max-width: none;
    max-height: 100vh;
    border-radius: 0;
    animation: ${sn} 0.3s ease-out;
  }
`,Kn=m.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: ${e=>e.theme.spacing.md};
  border-bottom: 1px solid ${e=>e.theme.colors.divider};

  ${e=>e.theme.mediaQueries.maxMobile} {
    padding: ${e=>e.theme.spacing.sm};
  }
`,Xn=m.h2`
  margin: 0;
  font-size: ${e=>e.theme.typography.fontSize.xl};
  font-weight: ${e=>e.theme.typography.fontWeight.semibold};
  color: ${e=>e.theme.colors.textPrimary};
`,Jn=m.button`
  background: none;
  border: none;
  font-size: 2rem;
  line-height: 1;
  color: ${e=>e.theme.colors.textSecondary};
  cursor: pointer;
  padding: 0;
  width: 32px;
  height: 32px;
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
`,Zn=m.div`
  padding: ${e=>e.theme.spacing.md};
  overflow-y: auto;
  flex: 1;
  min-height: 0; /* Important for flex scrolling */

  ${e=>e.theme.mediaQueries.maxMobile} {
    padding: ${e=>e.theme.spacing.sm};
  }
`,eo=m.div`
  padding: ${e=>e.theme.spacing.md};
  border-top: 1px solid ${e=>e.theme.colors.divider};
  background: ${e=>e.theme.colors.surface};
  border-bottom-left-radius: ${e=>e.theme.spacing.sm};
  border-bottom-right-radius: ${e=>e.theme.spacing.sm};

  ${e=>e.theme.mediaQueries.maxMobile} {
    padding: ${e=>e.theme.spacing.sm};
  }
`,to='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',W=[],pe=e=>W[W.length-1]?.id===e;function no(e,t){const n=W.findIndex(r=>!!t&&!!r.element&&t.contains(r.element));W.splice(n===-1?W.length:n,0,{id:e,element:t})}function at({isOpen:e,onClose:t,title:n,children:r,footer:o,size:s="medium",minHeight:a}){const c=p.useRef(null),d=p.useId();p.useEffect(()=>{if(!e)return;const h=document.activeElement,y=c.current;no(d,y),document.body.style.overflow="hidden";const v=()=>Array.from(y?.querySelectorAll(to)??[]);pe(d)&&(v().find(l=>!l.matches("[aria-label='Fechar']"))??y)?.focus();const k=l=>{if(l.key!=="Tab"||!y||!pe(d))return;const x=v();if(x.length===0){l.preventDefault();return}const f=x[0],u=x[x.length-1];l.shiftKey&&(document.activeElement===f||!y.contains(document.activeElement))?(l.preventDefault(),u.focus()):!l.shiftKey&&(document.activeElement===u||!y.contains(document.activeElement))&&(l.preventDefault(),f.focus())};return document.addEventListener("keydown",k),()=>{document.removeEventListener("keydown",k);const l=W.findIndex(x=>x.id===d);l>=0&&W.splice(l,1),W.length===0&&(document.body.style.overflow=""),h?.isConnected&&h.focus()}},[e,d]),p.useEffect(()=>{const h=y=>{y.key==="Escape"&&e&&pe(d)&&t()};return document.addEventListener("keydown",h),()=>document.removeEventListener("keydown",h)},[e,t,d]);const g=p.useRef(!1);return e?i.jsx(Vn,{onMouseDown:h=>{g.current=h.target===h.currentTarget},onMouseUp:h=>{h.target!==h.currentTarget&&(g.current=!1)},onClick:h=>{g.current&&h.target===h.currentTarget&&t(),g.current=!1},children:i.jsxs(Gn,{ref:c,role:"dialog","aria-modal":"true","aria-labelledby":n?d:void 0,tabIndex:-1,$size:s,$minHeight:a,onClick:h=>h.stopPropagation(),children:[n&&i.jsxs(Kn,{children:[i.jsx(Xn,{id:d,children:n}),i.jsx(Jn,{onClick:t,"aria-label":"Fechar",children:"×"})]}),i.jsx(Zn,{children:r}),o&&i.jsx(eo,{children:o})]})}):null}const ze=m.div`
  display: flex;
  flex-direction: ${e=>e.horizontal?"row":"column"};
  flex-wrap: ${e=>e.horizontal?"wrap":"nowrap"};
  gap: ${e=>e.horizontal?e.theme.spacing.md:e.theme.spacing.xs};
  align-items: ${e=>e.horizontal?"center":"flex-start"};
  margin-bottom: ${e=>e.theme.spacing.md};

  /* Horizontal: label fixo, input flex */
  ${e=>e.horizontal&&`
    & > label {
      flex: 0 0 200px;
      font-weight: ${e.theme.typography.fontWeight.medium};
    }

    & > input,
    & > select,
    & > textarea {
      flex: 1;
    }

    & > small {
      flex-basis: 100%;
      margin-left: calc(200px + ${e.theme.spacing.md});
      margin-top: -${e.theme.spacing.xs};
    }
  `}

  /* Mobile: sempre vertical */
  ${e=>e.theme.mediaQueries.maxMobile} {
    flex-direction: column;
    align-items: flex-start;

    & > label {
      flex: none;
    }

    & > input,
    & > select,
    & > textarea {
      width: 100%;
    }

    & > small {
      margin-left: 0;
    }
  }
`;ze.defaultProps={horizontal:!1};const Le=m.label`
  display: block;
  font-family: ${e=>e.theme.typography.fontFamily.sans};
  font-size: ${e=>e.theme.typography.fontSize.sm};
  font-weight: ${e=>e.theme.typography.fontWeight.medium};
  color: ${e=>e.theme.colors.textPrimary};
  margin-bottom: ${e=>e.theme.spacing.xs};

  ${e=>e.required&&`
    &::after {
      content: ' *';
      color: ${e.theme.colors.error};
    }
  `}
`;m.small`
  display: block;
  font-family: ${e=>e.theme.typography.fontFamily.sans};
  font-size: ${e=>e.theme.typography.fontSize.xs};
  color: ${e=>e.theme.colors.error};
  margin-top: ${e=>e.theme.spacing.xs};
`;const B=m.small`
  display: block;
  font-family: ${e=>e.theme.typography.fontFamily.sans};
  font-size: ${e=>e.theme.typography.fontSize.xs};
  color: ${e=>e.theme.colors.textTertiary};
  margin-top: ${e=>e.theme.spacing.xs};
`,oo={left:"flex-start",center:"center",right:"flex-end",between:"space-between"},ct=m.div`
  display: flex;
  align-items: center;
  justify-content: ${e=>oo[e.align||"right"]};
  gap: ${e=>e.theme.spacing.sm};
  
  ${e=>!e.noDivider&&`
    margin-top: ${e.theme.spacing.md};
    padding-top: ${e.theme.spacing.md};
    border-top: 1px solid ${e.theme.colors.divider};
  `}

  /* Mobile: stack buttons vertically */
  ${e=>e.theme.mediaQueries.maxMobile} {
    flex-direction: column-reverse;
    
    & > button {
      width: 100%;
    }
  }
`;ct.defaultProps={align:"right",noDivider:!1};const ro={small:j`
    padding: ${e=>e.theme.spacing.xs} ${e=>e.theme.spacing.sm};
    font-size: ${e=>e.theme.typography.fontSize.sm};
    min-height: 32px;
  `,medium:j`
    padding: ${e=>e.theme.spacing.sm} ${e=>e.theme.spacing.md};
    font-size: ${e=>e.theme.typography.fontSize.base};
    min-height: 40px;
  `,large:j`
    padding: ${e=>e.theme.spacing.md} ${e=>e.theme.spacing.lg};
    font-size: ${e=>e.theme.typography.fontSize.lg};
    min-height: 48px;
  `},dt=m.input`
  /* Reset */
  display: block;
  width: ${e=>e.fullWidth?"100%":"auto"};
  font-family: ${e=>e.theme.typography.fontFamily.sans};
  font-weight: ${e=>e.theme.typography.fontWeight.normal};
  border-radius: ${e=>e.theme.spacing.xs};
  transition: ${e=>e.theme.animations.transitions.default};
  
  /* Size */
  ${e=>ro[e.inputSize||"medium"]}
  
  /* Default variant */
  background: ${e=>e.theme.colors.surface};
  color: ${e=>e.theme.colors.textPrimary};
  border: ${e=>e.theme.spacing.xxs} solid ${e=>e.theme.colors.border};

  &::placeholder {
    color: ${e=>e.theme.colors.textTertiary};
  }

  &:hover:not(:disabled) {
    border-color: ${e=>e.theme.colors.borderHover};
  }

  &:focus {
    outline: none;
    border-color: ${e=>e.theme.colors.primary};
    box-shadow: 0 0 0 3px ${e=>e.theme.colors.focus};
  }

  /* Error state */
  ${e=>e.error&&j`
    border-color: ${t=>t.theme.colors.error};

    &:focus {
      border-color: ${t=>t.theme.colors.error};
      box-shadow: 0 0 0 3px ${t=>t.theme.colors.errorFocus};
    }
  `}

  /* Success state */
  ${e=>e.success&&j`
    border-color: ${t=>t.theme.colors.success};

    &:focus {
      border-color: ${t=>t.theme.colors.success};
      box-shadow: 0 0 0 3px ${t=>t.theme.colors.successFocus};
    }
  `}

  /* Disabled */
  &:disabled {
    background: ${e=>e.theme.colors.surfaceVariant};
    color: ${e=>e.theme.colors.textDisabled};
    cursor: not-allowed;
    opacity: 0.6;
  }

  /* Remove number spinners */
  &[type='number'] {
    -moz-appearance: textfield;
    appearance: textfield;
    
    &::-webkit-outer-spin-button,
    &::-webkit-inner-spin-button {
      -webkit-appearance: none;
      margin: 0;
    }
  }

  /* Mobile touch target */
  ${e=>e.theme.mediaQueries.maxMobile} {
    min-height: 44px;
  }
`;dt.defaultProps={variant:"default",inputSize:"medium",type:"text"};const lt=m.select`
  /* Reset */
  display: block;
  width: ${e=>e.fullWidth?"100%":"auto"};
  font-family: ${e=>e.theme.typography.fontFamily.sans};
  font-weight: ${e=>e.theme.typography.fontWeight.normal};
  font-size: ${e=>e.theme.typography.fontSize.base};
  border-radius: ${e=>e.theme.spacing.xs};
  transition: ${e=>e.theme.animations.transitions.default};
  cursor: pointer;
  
  /* Styling */
  padding: ${e=>e.theme.spacing.sm} ${e=>e.theme.spacing.md};
  padding-right: ${e=>e.theme.spacing.xl};
  min-height: 40px;
  background: ${e=>e.theme.colors.surface};
  color: ${e=>e.theme.colors.textPrimary};
  border: ${e=>e.theme.spacing.xxs} solid ${e=>e.theme.colors.border};
  
  /* Custom arrow */
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23844830' d='M6 9L1 4h10z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right ${e=>e.theme.spacing.sm} center;

  &:hover:not(:disabled) {
    border-color: ${e=>e.theme.colors.borderHover};
  }

  &:focus {
    outline: none;
    border-color: ${e=>e.theme.colors.primary};
    box-shadow: 0 0 0 3px ${e=>e.theme.colors.focus};
  }

  /* Error state */
  ${e=>e.error&&`
    border-color: ${e.theme.colors.error};

    &:focus {
      border-color: ${e.theme.colors.error};
      box-shadow: 0 0 0 3px ${e.theme.colors.errorFocus};
    }
  `}

  /* Disabled */
  &:disabled {
    background: ${e=>e.theme.colors.surfaceVariant};
    color: ${e=>e.theme.colors.textDisabled};
    cursor: not-allowed;
    opacity: 0.6;
  }

  /* Mobile touch target */
  ${e=>e.theme.mediaQueries.maxMobile} {
    min-height: 44px;
  }

  /* Options styling */
  option {
    background: ${e=>e.theme.colors.surface};
    color: ${e=>e.theme.colors.textPrimary};
    padding: ${e=>e.theme.spacing.sm};
  }
`;lt.defaultProps={fullWidth:!1};function de(e){return Array.isArray(e)?`[${e.map(de).join(",")}]`:e&&typeof e=="object"?`{${Object.keys(e).filter(t=>e[t]!==void 0).sort().map(t=>`${JSON.stringify(t)}:${de(e[t])}`).join(",")}}`:JSON.stringify(e)}function io(e){const{id:t,...n}=e;return n}function so(e){const t=new Map;for(const o of e)t.set(o,(t.get(o)??0)+1);let n,r=0;for(const[o,s]of t)s>r&&(n=o,r=s);return n}function ao(e,t){return[...Z(e.ingredients),...(Array.isArray(e.bundles)?e.bundles:[]).flatMap(r=>Z(r?.ingredientQuantities))].reduce((r,o)=>{const s=t.get(o.ingredientId);return s?r+re(s,o.quantity):r},0)}function co(e){const t=[],n=[],r=(f,u,b)=>{if(u.id&&de(io(u))!==de(b)){const w=typeof b.name=="string"?b.name:u.name??u.id;t.push({collection:f,id:u.id,name:w,data:b})}};let o=(e.sizes??[]).map(tt);if(o.length===0){o=et(e.config??oe);for(const f of o)t.push({collection:$.sizes,id:f.id,name:f.name,data:Oe(f)})}else(e.sizes??[]).forEach((f,u)=>r($.sizes,f,Oe(o[u])));const s=new Set(o.map(f=>f.id)),a=e.ingredients.map(Ze);a.forEach((f,u)=>{Je(f.unit)||n.push(`Ingrediente ${f.name}: unidade inválida (${String(f.unit)}).`),r($.ingredients,e.ingredients[u],Mn(f))});const c=K(a),d=f=>c.get(f)?.name??`ingrediente removido (${f})`,g=new Map;for(const f of e.cakes)if(Array.isArray(f.bundles))for(const u of f.bundles){const b=X(u?.id)??X(u?.bundleId);if(!b||!("ingredientQuantities"in(u??{})))continue;const w=g.get(b)??new Map;for(const G of Z(u.ingredientQuantities))G.quantity>0&&w.set(G.ingredientId,[...w.get(G.ingredientId)??[],G.quantity]);g.set(b,w)}const h=e.bundles.map(f=>{const u=je(f);if(zn(f)){const b=g.get(u.id)??new Map;u.ingredients=u.ingredients.map(w=>({ingredientId:w.ingredientId,quantity:so(b.get(w.ingredientId)??[])??0}))}for(const b of u.ingredients)c.has(b.ingredientId)?b.quantity>0||n.push(`Conjunto ${u.name}: nenhum bolo tem quantidade para ${d(b.ingredientId)}. Preencha a receita.`):n.push(`Conjunto ${u.name}: usa um ingrediente que foi removido (${b.ingredientId}).`);return r($.bundles,f,Dn(u)),u}),y=K(h),v=e.cakes.map(f=>{const u=Se(f);return s.has(u.frame)||n.push(`Bolo ${u.name}: tamanho inválido (${String(u.frame)}).`),u.bundles=(u.bundles??[]).flatMap(b=>{const w=y.get(b.id);if(!w)return n.push(`Bolo ${u.name}: usa um conjunto que foi removido. A referência será retirada.`),[];const G=new Map(w.ingredients.map(O=>[O.ingredientId,O.quantity]));if(qe(f)){const O=new Set(b.quantityOverrides.map(te=>te.ingredientId));for(const te of w.ingredients)!O.has(te.ingredientId)&&te.quantity>0&&n.push(`Bolo ${u.name}: ${w.name} não tinha quantidade de ${d(te.ingredientId)}; passa a usar a receita.`)}const Ct=b.quantityOverrides.filter(O=>G.has(O.ingredientId)?O.quantity!==G.get(O.ingredientId):(n.push(`Bolo ${u.name}: ${d(O.ingredientId)} não faz mais parte de ${w.name} e deixa de ser cobrado.`),!1));return[{id:b.id,quantityOverrides:Ct}]}),r($.cakes,f,En(u)),u}),k=Ie(v,c,K(Pe(h,c))),l=K(Pe(e.bundles.map(je),c)),x=e.cakes.flatMap((f,u)=>{const b=qe(f)?ao(f,c):ve(Ie([Se(f)],c,l)[0]),w=ve(k[u]);return Math.abs(b-w)>.005?[{cakeName:v[u].name,before:b,after:w}]:[]});return{updates:t,warnings:n,costChanges:x}}const lo=m.section`
  margin-top: ${e=>e.theme.spacing.lg};
  padding-top: ${e=>e.theme.spacing.md};
  border-top: 1px solid ${e=>e.theme.colors.border};
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.spacing.sm};
`,Be=m.ul`
  max-height: 160px;
  overflow-y: auto;
  margin: 0;
  padding-left: ${e=>e.theme.spacing.lg};
  font-size: ${e=>e.theme.typography.fontSize.sm};
  color: ${e=>e.theme.colors.textPrimary};
`,ge=m.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.spacing.sm};
`,uo=[["ingredients",$.ingredients],["bundles",$.bundles],["cakes",$.cakes],["sizes",$.sizes],["config",$.config],["orders",$.orders],["customers",$.customers]];function mo(){const[e,t]=p.useState(null),[n,r]=p.useState(!1),[o,s]=p.useState(!1),[a,c]=p.useState(!1),d=st(),g=ee();async function h(){c(!0);try{const[l,x,f,u,b]=await Promise.all([F($.ingredients),F($.bundles),F($.cakes),F($.sizes),F($.config)]),w={ingredients:l,bundles:x,cakes:f,sizes:u,config:b[0]??null};t(co(w)),s(!1)}catch(l){console.error(l),d.error("Erro ao verificar os dados.")}finally{c(!1)}}async function y(){c(!0);try{const l=await Promise.all(uo.map(async([u,b])=>[u,await F(b)])),x=Object.fromEntries(l);x.config=x.config[0]??null;const f=JSON.stringify({exportedAt:new Date().toISOString(),...x},null,2);Ce.downloadTextFile(`backup-calculadora-deleite-${nt(new Date)}.json`,f,"application/json"),r(!0)}catch(l){console.error(l),d.error("Erro ao gerar o backup.")}finally{c(!1)}}async function v(){if(e){c(!0);try{await Cn(e.updates),await g.invalidateQueries(),d.success(`${e.updates.length} documento(s) migrado(s) com sucesso!`),r(!1),await h()}catch(l){console.error(l),d.error("Erro durante a migração. Os dados já gravados estão corretos; verifique e rode de novo."),c(!1)}}}const k=l=>e?.updates.filter(x=>x.collection===l).length??0;return i.jsxs(lo,{children:[i.jsx("strong",{children:"Manutenção de dados"}),i.jsx(B,{children:"Backup: baixa um arquivo JSON com todos os dados (ingredientes, conjuntos, bolos, tamanhos, configurações, vendas e clientes). Guarde-o fora do computador de vez em quando."}),i.jsx(ge,{children:i.jsx(C,{type:"button",variant:"secondary",onClick:()=>{y()},disabled:a,children:"Baixar backup completo (JSON)"})}),i.jsx(B,{children:"Converte os dados antigos para o formato atual: cada conjunto passa a ter a receita-base (quantidade mais usada pelos bolos), cada bolo guarda só as quantidades ajustadas e os aros 15/25/35 viram tamanhos cadastrados (com as embalagens atuais)."}),i.jsx(ge,{children:i.jsx(C,{type:"button",variant:"secondary",onClick:h,disabled:a,children:e?"Verificar de novo":"Verificar dados"})}),e&&e.updates.length===0&&i.jsx(B,{children:"✅ Os dados já estão no formato atual. Nada a migrar."}),e&&e.updates.length>0&&i.jsxs(i.Fragment,{children:[i.jsxs(B,{children:[e.updates.length," documento(s) para atualizar: ",k($.ingredients)," ingrediente(s),"," ",k($.bundles)," conjunto(s), ",k($.cakes)," bolo(s), ",k($.sizes)," tamanho(s)."]}),e.costChanges.length>0?i.jsxs(i.Fragment,{children:[i.jsx("strong",{children:"⚠ Custos que vão mudar (dados inconsistentes hoje):"}),i.jsx(Be,{children:e.costChanges.map((l,x)=>i.jsxs("li",{children:[l.cakeName,": R$ ",$e(l.before)," → R$ ",$e(l.after)]},x))})]}):i.jsx(B,{children:"O custo de todos os bolos continua o mesmo."}),e.warnings.length>0&&i.jsxs(i.Fragment,{children:[i.jsxs("strong",{children:["Avisos (",e.warnings.length,"):"]}),i.jsx(Be,{children:e.warnings.map((l,x)=>i.jsx("li",{children:l},x))})]}),i.jsxs(ge,{children:[i.jsx(C,{type:"button",variant:"secondary",onClick:()=>{y()},disabled:a,children:"1. Baixar backup (JSON)"}),o?i.jsxs(i.Fragment,{children:[i.jsx(C,{type:"button",variant:"danger",onClick:v,disabled:a,children:a?"Migrando...":"Confirmar migração"}),i.jsx(C,{type:"button",variant:"secondary",onClick:()=>s(!1),disabled:a,children:"Cancelar"})]}):i.jsxs(C,{type:"button",variant:"primary",onClick:()=>s(!0),disabled:!n||a,title:n?void 0:"Baixe o backup antes de migrar",children:["2. Migrar ",e.updates.length," documento(s)"]})]})]})]})}const fe=[{field:"conversionRate",label:"Custo sobre o preço / CMV (%)",placeholder:"Ex: 33,33",help:"Quanto do preço de venda é custo. Ex.: 33,33 → preço = custo × 3 (100 = sem margem)."},{field:"ifoodTax",label:"Taxa do iFood (%)",placeholder:"Ex: 27",help:"Comissão da plataforma sobre o preço final. O preço é ajustado para você receber o valor praticado."},{field:"slicePackagingPrice",label:"Embalagem fatia (R$)",placeholder:"Ex: 1,50",help:"Embalagens dos bolos inteiros ficam em Tamanhos."},{field:"laborCostPerHour",label:"Mão de obra (R$/hora)",placeholder:"Ex: 25",help:"Multiplicado pelo tempo de preparo de cada bolo. 0 = não considerar."},{field:"overheadPercentage",label:"Gás/energia (% dos ingredientes)",placeholder:"Ex: 10"},{field:"wastePercentage",label:"Perdas (% dos ingredientes)",placeholder:"Ex: 5"},{field:"priceStaleDays",label:"Preço desatualizado após (dias)",placeholder:"Ex: 90"}];function ho(e){return e===void 0?"":String(e).replace(".",",")}function po({isOpen:e,onClose:t}){const[n,r]=p.useState(oe),[o,s]=p.useState(null),[a,c]=p.useState(!1),d=p.useRef(!1),g=st(),h=ee(),{data:y}=rt();p.useEffect(()=>{if(!e||!y)return;const l={...oe,...y};r(l),s({...Object.fromEntries(fe.map(({field:x})=>[x,ho(l[x])])),roundingStrategy:l.roundingStrategy})},[e,y]);async function v(){if(!o||d.current)return;const l={...n,roundingStrategy:o.roundingStrategy},x=[];for(const{field:u,label:b}of fe){const w=Ce.parseDecimal(o[u]||"0");Number.isNaN(w)?x.push(`${b}: valor inválido.`):l[u]=w}const f=x.length>0?x:jn(l);if(f.length>0){f.forEach(u=>g.error(u));return}d.current=!0,c(!0);try{const{id:u,...b}=l;n.id?await be($.config,n.id,b):await Ye($.config,b),await h.invalidateQueries({queryKey:q.config})}catch(u){console.error(u),g.error("Erro ao salvar as configurações.");return}finally{d.current=!1,c(!1)}g.success("Configurações salvas com sucesso!"),t()}const k=o?Pn(Ce.parseDecimal(o.conversionRate||"0")):0;return i.jsxs(at,{isOpen:e,onClose:t,title:"⚙️ Configurações",size:"medium",children:[o&&i.jsxs("form",{onSubmit:l=>{l.preventDefault(),v()},children:[fe.map(({field:l,label:x,placeholder:f,help:u})=>i.jsxs(ze,{horizontal:!0,children:[i.jsx(Le,{htmlFor:`config-${l}`,children:x}),i.jsx(dt,{type:"text",id:`config-${l}`,value:o[l],onChange:b=>s({...o,[l]:b.target.value}),placeholder:f}),u&&i.jsx(B,{children:u}),l==="conversionRate"&&k>0&&Number.isFinite(k)&&i.jsxs(B,{children:["Equivale a multiplicar o custo por ",k.toFixed(2).replace(".",","),"."]})]},l)),i.jsxs(ze,{horizontal:!0,children:[i.jsx(Le,{htmlFor:"rounding-strategy",children:"Estratégia de arredondamento"}),i.jsxs(lt,{id:"rounding-strategy",value:o.roundingStrategy,onChange:l=>s({...o,roundingStrategy:l.target.value}),children:[i.jsx("option",{value:"none",children:"Nenhum"}),i.jsx("option",{value:"to_90",children:"Próximo ,90"}),i.jsx("option",{value:"to_50",children:"Próximo ,50"}),i.jsx("option",{value:"to_integer",children:"Próximo inteiro"})]}),i.jsx(B,{children:"Os preços finais são sempre arredondados para cima"})]}),i.jsx(B,{children:"Custos indiretos entram no custo antes da margem. Se o seu CMV atual já cobre esses custos (ex.: ×3), aumente o CMV (reduzindo o multiplicador) ao lançá-los aqui, para não cobrar duas vezes."}),i.jsxs(ct,{children:[i.jsx(C,{type:"button",onClick:t,variant:"secondary",children:"Cancelar"}),i.jsx(C,{type:"submit",variant:"primary",disabled:a,children:a?"Salvando...":"Salvar Configurações"})]})]}),i.jsx(mo,{})]})}const ut=p.createContext(void 0);function go(){const e=p.useContext(ut);if(!e)throw new Error("useTheme must be used within ThemeProvider");return e}const fo=m.button`
  background: ${e=>e.theme.colors.surfaceVariant};
  border: ${e=>e.theme.spacing.xxs} solid ${e=>e.theme.colors.border};
  cursor: pointer;
  padding: ${e=>e.theme.spacing.sm};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${e=>e.theme.colors.textPrimary};
  border-radius: 50%;
  transition: ${e=>e.theme.animations.transitions.default};
  width: 40px;
  height: 40px;

  &:hover {
    background-color: ${e=>e.theme.colors.hover};
    border-color: ${e=>e.theme.colors.primary};
  }

  &:active {
    background-color: ${e=>e.theme.colors.surfaceVariant};
  }

  &:focus-visible {
    outline: ${e=>e.theme.spacing.xxs} solid ${e=>e.theme.colors.primary};
    outline-offset: ${e=>e.theme.spacing.xxs};
  }

  svg {
    width: 32px;
    height: 32px;
    transition: transform 0.3s ease;
  }

  &:hover svg {
    transform: rotate(20deg);
  }
`;function yo(){const{themeMode:e,toggleTheme:t}=go();return i.jsx(fo,{onClick:t,"aria-label":`Alternar para modo ${e==="light"?"escuro":"claro"}`,title:`Modo ${e==="light"?"escuro":"claro"}`,children:e==="light"?i.jsx(It,{}):i.jsx(zt,{})})}function mt(){const[e,t]=p.useState(!1),n=p.useCallback(()=>t(!0),[]),r=p.useCallback(()=>t(!1),[]),o=p.useCallback(()=>t(s=>!s),[]);return p.useMemo(()=>({isOpen:e,open:n,close:r,toggle:o}),[e,n,r,o])}const xo=m.nav`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${e=>e.theme.spacing.sm};
  flex-wrap: wrap;
  position: relative;
  width: 100%;
  max-width: 100%;
  padding: ${e=>e.theme.spacing.sm} ${e=>e.theme.spacing.lg};
  box-sizing: border-box;
`,bo=m.div`
  display: flex;
  align-items: center;
  gap: ${e=>e.theme.spacing.sm};
  position: absolute;
  right: ${e=>e.theme.spacing.xl};

  ${e=>e.theme.mediaQueries.maxMobile} {
    position: static;
    margin-top: ${e=>e.theme.spacing.sm};
  }
`,Re=m.button`
  background: ${e=>e.theme.colors.surfaceVariant};
  border: ${e=>e.theme.spacing.xxs} solid ${e=>e.theme.colors.border};
  cursor: pointer;
  padding: ${e=>e.theme.spacing.sm};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${e=>e.theme.colors.textPrimary};
  border-radius: 50%;
  transition: ${e=>e.theme.animations.transitions.default};
  width: 40px;
  height: 40px;

  &:hover {
    background-color: ${e=>e.theme.colors.hover};
    border-color: ${e=>e.theme.colors.primary};
  }

  &:active {
    background-color: ${e=>e.theme.colors.surfaceVariant};
  }

  &:focus-visible {
    outline: ${e=>e.theme.spacing.xxs} solid ${e=>e.theme.colors.primary};
    outline-offset: ${e=>e.theme.spacing.xxs};
  }

  svg {
    width: 32px;
    height: 32px;
  }
`,ht=m.div`
  position: relative;
  display: inline-block;
`,$o=m.div`
  display: none;
  position: absolute;
  top: 100%;
  left: -0.2rem;
  background-color: ${e=>e.theme.colors.surface};
  box-shadow: ${e=>e.theme.shadows.lg};
  border-radius: 8px;
  overflow: hidden;
  z-index: 1000;
  flex-direction: column;

  ${ht}:hover & {
    display: flex;
  }

  a {
    text-decoration: none;
    display: block;
  }

  a + a {
    margin-top: 4px;
  }
`;function vo(){const{signOut:e}=We(),t=Qe(),n=mt();return i.jsxs(xo,{children:[i.jsxs(ht,{children:[i.jsx(C,{variant:"ghost",className:t.pathname==="/"||t.pathname==="/calculadora"?"active":"",children:"Dashboard"}),i.jsxs($o,{children:[i.jsx(U,{to:"/",children:i.jsx(C,{variant:"ghost",className:t.pathname==="/"?"active":"",children:"Visão Geral"})}),i.jsx(U,{to:"/calculadora",children:i.jsx(C,{variant:"ghost",className:t.pathname==="/calculadora"?"active":"",children:"Calculadora"})})]})]}),i.jsx(U,{to:"/ingredientes",children:i.jsx(C,{variant:"ghost",className:t.pathname==="/ingredientes"?"active":"",children:"Ingredientes"})}),i.jsx(U,{to:"/conjuntos",children:i.jsx(C,{variant:"ghost",className:t.pathname==="/conjuntos"?"active":"",children:"Conjuntos"})}),i.jsx(U,{to:"/bolos",children:i.jsx(C,{variant:"ghost",className:t.pathname==="/bolos"?"active":"",children:"Bolos"})}),i.jsx(U,{to:"/vendas",children:i.jsx(C,{variant:"ghost",className:t.pathname==="/vendas"?"active":"",children:"Vendas"})}),i.jsx(U,{to:"/clientes",children:i.jsx(C,{variant:"ghost",className:t.pathname==="/clientes"?"active":"",children:"Clientes"})}),i.jsx(U,{to:"/tamanhos",children:i.jsx(C,{variant:"ghost",className:t.pathname==="/tamanhos"?"active":"",children:"Tamanhos"})}),i.jsxs(bo,{children:[i.jsx(yo,{}),i.jsx(Re,{onClick:n.open,"aria-label":"Configuração",title:"Configuração",children:i.jsx(Mt,{size:32})}),i.jsx(Re,{onClick:()=>e(!0),"aria-label":"Sair",title:"Sair",children:i.jsx(Dt,{size:24})})]}),i.jsx(po,{isOpen:n.isOpen,onClose:n.close})]})}const ko=z`
  0% { transform: scale(0.8); opacity: 0; }
  100% { transform: scale(1); opacity: 1; }
`,pt=z`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`,wo=m.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  animation: ${ko} ${e=>e.theme.animations.duration.slow} ${e=>e.theme.animations.easing.easeOut};
`,Co=m.circle`
  stroke: ${e=>e.theme.colors.textPrimary};
  stroke-width: 6;
  fill: none;
  opacity: 0.3;
  transform-origin: center;
  animation: ${pt} 3s linear infinite;
`,jo=m.circle`
  fill: ${e=>e.theme.colors.primary};
  transform-origin: center;
  animation: ${pt} 1s linear infinite;
`;function Ne(){return i.jsx(wo,{children:i.jsxs("svg",{width:"100",height:"100",viewBox:"0 0 100 100",xmlns:"http://www.w3.org/2000/svg",children:[i.jsx(Co,{cx:"50",cy:"50",r:"45"}),i.jsx(jo,{cx:"50",cy:"5",r:"7",children:i.jsx("animateTransform",{attributeName:"transform",attributeType:"XML",type:"rotate",from:"0 50 50",to:"360 50 50",dur:"1s",repeatCount:"indefinite"})})]})})}const So=m.button`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 50px;
  padding: ${e=>e.theme.spacing.sm} ${e=>e.theme.spacing.lg};
  background: ${e=>e.theme.colors.surface};
  border: ${e=>e.theme.spacing.xxs} solid ${e=>e.theme.colors.border};
  border-radius: ${e=>e.theme.spacing.xs};
  font-family: ${e=>e.theme.typography.fontFamily.sans};
  font-size: ${e=>e.theme.typography.fontSize.base};
  font-weight: ${e=>e.theme.typography.fontWeight.medium};
  color: ${e=>e.theme.colors.textPrimary};
  cursor: pointer;
  transition: ${e=>e.theme.animations.transitions.default};

  &:hover {
    background: ${e=>e.theme.colors.surfaceHover};
    border-color: ${e=>e.theme.colors.borderHover};
  }

  &:active {
    transform: scale(0.98);
  }

  &:focus {
    outline: none;
    border-color: ${e=>e.theme.colors.primary};
    box-shadow: 0 0 0 3px ${e=>e.theme.colors.focus};
  }
`,Po=m.svg`
  margin-right: ${e=>e.theme.spacing.sm};
  flex-shrink: 0;
`,Io=m.span`
  display: inline;
`,zo=m.span`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
`;function Mo(e){return i.jsxs(So,{onClick:e.handleClick,children:[i.jsxs(Po,{version:"1.1",xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 48 48",width:24,height:24,xmlnsXlink:"http://www.w3.org/1999/xlink",children:[i.jsx("path",{fill:"#EA4335",d:"M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"}),i.jsx("path",{fill:"#4285F4",d:"M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"}),i.jsx("path",{fill:"#FBBC05",d:"M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"}),i.jsx("path",{fill:"#34A853",d:"M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"}),i.jsx("path",{fill:"none",d:"M0 0h48v48H0z"})]}),i.jsx(Io,{children:"Entrar com Google"}),i.jsx(zo,{children:"Entrar com Google"})]})}function Do(){const[e,t]=p.useState([]),n=p.useCallback(c=>{t(d=>d.filter(g=>g.id!==c))},[]),r=p.useCallback((c,d)=>{const h={id:Date.now()+Math.random(),message:c,type:d};t(y=>[...y,h])},[]),o=p.useCallback(c=>{r(c,"success")},[r]),s=p.useCallback(c=>{r(c,"error")},[r]),a=p.useCallback(c=>{r(c,"info")},[r]);return{toasts:e,remove:n,success:o,error:s,info:a}}const Eo=m.div`
  position: fixed;
  top: ${e=>e.theme.spacing.md};
  right: ${e=>e.theme.spacing.md};
  z-index: 9999;
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.spacing.sm};
  max-width: 400px;

  /* Mobile: bottom position */
  ${e=>e.theme.mediaQueries.maxMobile} {
    top: auto;
    bottom: ${e=>e.theme.spacing.md};
    left: ${e=>e.theme.spacing.md};
    right: ${e=>e.theme.spacing.md};
    max-width: none;
  }
`,Fo={success:j`
    border-left: 4px solid ${e=>e.theme.colors.success};

    & > span:first-child {
      background-color: ${e=>e.theme.colors.success};
    }
  `,error:j`
    border-left: 4px solid ${e=>e.theme.colors.error};

    & > span:first-child {
      background-color: ${e=>e.theme.colors.error};
    }
  `,info:j`
    border-left: 4px solid ${e=>e.theme.colors.info};

    & > span:first-child {
      background-color: ${e=>e.theme.colors.info};
    }
  `},Ao=m.div`
  display: flex;
  align-items: center;
  gap: ${e=>e.theme.spacing.sm};
  padding: ${e=>e.theme.spacing.md};
  border-radius: ${e=>e.theme.spacing.sm};
  box-shadow: ${e=>e.theme.shadows.lg};
  background: ${e=>e.theme.colors.surface};
  animation: ${an} 0.3s ease-out;
  min-width: 300px;

  ${e=>Fo[e.$variant]}

  /* Mobile: slide from bottom */
  ${e=>e.theme.mediaQueries.maxMobile} {
    min-width: auto;
    animation: ${cn} 0.3s ease-out;
  }
`,qo=m.span`
  flex-shrink: 0;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: ${e=>e.theme.typography.fontWeight.bold};
  font-size: ${e=>e.theme.typography.fontSize.sm};
  color: ${e=>e.theme.colors.surface};
`,Oo=m.span`
  flex: 1;
  font-size: ${e=>e.theme.typography.fontSize.sm};
  color: ${e=>e.theme.colors.textPrimary};
`,To=m.button`
  flex-shrink: 0;
  background: none;
  border: none;
  font-size: 1.5rem;
  line-height: 1;
  color: ${e=>e.theme.colors.textTertiary};
  cursor: pointer;
  padding: 0;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: ${e=>e.theme.animations.transitions.colors};

  &:hover {
    color: ${e=>e.theme.colors.textPrimary};
  }

  &:focus-visible {
    outline: ${e=>e.theme.spacing.xxs} solid ${e=>e.theme.colors.primary};
    outline-offset: ${e=>e.theme.spacing.xxs};
  }
`;function Lo({id:e,message:t,type:n,onClose:r,duration:o}){const s=o||(n==="error"?5e3:3e3);p.useEffect(()=>{const c=setTimeout(()=>{r(e)},s);return()=>clearTimeout(c)},[e,s,r]);const a={success:"✓",error:"✕",info:"ℹ"};return i.jsxs(Ao,{$variant:n,role:n==="error"?"alert":"status",children:[i.jsx(qo,{"aria-hidden":!0,children:a[n]}),i.jsx(Oo,{children:t}),i.jsx(To,{onClick:()=>r(e),"aria-label":"Fechar",children:"×"})]})}function Bo({toasts:e,onClose:t}){return i.jsx(Eo,{role:"region","aria-label":"Notificações",children:e.map(n=>i.jsx(Lo,{...n,onClose:t},n.id))})}function Ro({children:e}){const t=Do(),{success:n,error:r,info:o}=t,s=p.useMemo(()=>({success:n,error:r,info:o}),[n,r,o]);return i.jsxs(it.Provider,{value:s,children:[e,i.jsx(Bo,{toasts:t.toasts,onClose:t.remove})]})}const No=m.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.spacing.lg};
`,_o=m.p`
  color: ${e=>e.theme.colors.textSecondary};
  font-size: ${e=>e.theme.typography.fontSize.base};
  line-height: ${e=>e.theme.typography.lineHeight.relaxed};
  margin: 0;
`,Qo=m.div`
  display: flex;
  gap: ${e=>e.theme.spacing.sm};
  justify-content: flex-end;
  padding-top: ${e=>e.theme.spacing.lg};
  border-top: 1px solid ${e=>e.theme.colors.divider};

  /* Mobile: stack vertically */
  ${e=>e.theme.mediaQueries.maxMobile} {
    flex-direction: column-reverse;
  }
`,Uo={info:j`
    background-color: ${e=>e.theme.colors.info};

    &:hover:not(:disabled) {
      background-color: ${e=>e.theme.colors.infoDark};
    }
  `,warning:j`
    background-color: ${e=>e.theme.colors.warning};

    &:hover:not(:disabled) {
      background-color: ${e=>e.theme.colors.warningDark};
    }
  `,danger:j`
    background-color: ${e=>e.theme.colors.error};

    &:hover:not(:disabled) {
      background-color: ${e=>e.theme.colors.errorDark};
    }
  `},Ho=m.button`
  padding: ${e=>e.theme.spacing.sm} ${e=>e.theme.spacing.md};
  border-radius: ${e=>e.theme.spacing.xs};
  font-size: ${e=>e.theme.typography.fontSize.sm};
  font-weight: ${e=>e.theme.typography.fontWeight.medium};
  font-family: ${e=>e.theme.typography.fontFamily.sans};
  cursor: pointer;
  transition: ${e=>e.theme.animations.transitions.default};
  border: none;
  background-color: ${e=>e.theme.colors.surfaceVariant};
  color: ${e=>e.theme.colors.textPrimary};

  &:hover:not(:disabled) {
    background-color: ${e=>e.theme.colors.hover};
  }

  &:focus-visible {
    outline: ${e=>e.theme.spacing.xxs} solid ${e=>e.theme.colors.primary};
    outline-offset: ${e=>e.theme.spacing.xxs};
  }

  /* Mobile: full width */
  ${e=>e.theme.mediaQueries.maxMobile} {
    width: 100%;
    padding: ${e=>e.theme.spacing.sm};
  }
`,Wo=m.button`
  padding: ${e=>e.theme.spacing.sm} ${e=>e.theme.spacing.md};
  border-radius: ${e=>e.theme.spacing.xs};
  font-size: ${e=>e.theme.typography.fontSize.sm};
  font-weight: ${e=>e.theme.typography.fontWeight.medium};
  font-family: ${e=>e.theme.typography.fontFamily.sans};
  cursor: pointer;
  transition: ${e=>e.theme.animations.transitions.default};
  border: none;
  color: ${e=>e.theme.colors.surface};

  ${e=>Uo[e.$variant]}

  &:focus-visible {
    outline: ${e=>e.theme.spacing.xxs} solid ${e=>e.theme.colors.primary};
    outline-offset: ${e=>e.theme.spacing.xxs};
  }

  /* Mobile: full width */
  ${e=>e.theme.mediaQueries.maxMobile} {
    width: 100%;
    padding: ${e=>e.theme.spacing.sm};
  }
`;function Vo({isOpen:e,title:t,message:n,confirmText:r="Confirmar",cancelText:o="Cancelar",onConfirm:s,onCancel:a,variant:c="info"}){const d=async()=>{await s()};return i.jsx(at,{isOpen:e,onClose:a,title:t,size:"small",children:i.jsxs(No,{children:[i.jsx(_o,{children:n}),i.jsxs(Qo,{children:[i.jsx(Ho,{onClick:a,children:o}),i.jsx(Wo,{$variant:c,onClick:d,children:r})]})]})})}function Yo(e){const t=e?.email?.toLowerCase()??null,n=Y({queryKey:["allowedUsers",t],queryFn:async()=>{try{return await kn($.allowedUsers,t)!==null}catch(r){if(r.code==="permission-denied")return!1;throw r}},enabled:t!==null,staleTime:1/0,retry:!1});return{isAuthorized:n.data===!0,isChecking:t!==null&&n.isPending,error:n.error}}const Go=m.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  width: 100vw;
  max-width: 100vw;
  overflow-x: hidden;
`,Ko=m.main`
  flex-grow: 1;
  padding: ${e=>e.theme.spacing.lg};
  width: 100%;
  max-width: 100%;
  overflow-x: hidden;

  ${e=>e.theme.mediaQueries.maxMobile} {
    padding: ${e=>e.theme.spacing.md};
  }
`,Xo=m.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  padding: ${e=>e.theme.spacing.xl};
  text-align: center;
  gap: ${e=>e.theme.spacing.lg};
`,Jo=m.h1`
  color: ${e=>e.theme.colors.textPrimary};
  font-size: ${e=>e.theme.typography.fontSize["2xl"]};
  font-weight: ${e=>e.theme.typography.fontWeight.bold};
  margin: 0;
`,Zo=m.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: ${e=>e.theme.spacing.xl};
  text-align: center;
  gap: ${e=>e.theme.spacing.lg};
`,er=m.h1`
  color: ${e=>e.theme.colors.textPrimary};
  font-size: ${e=>e.theme.typography.fontSize["2xl"]};
  font-weight: ${e=>e.theme.typography.fontWeight.bold};
  margin: 0;
`;function tr(){const e=Qe(),{user:t,loading:n,signInWithGoogle:r,signOut:o,confirmLogoutModal:s,handleConfirmLogout:a}=We(),{isAuthorized:c,isChecking:d,error:g}=Yo(t);return n||d?i.jsx(Ne,{}):i.jsxs(Ro,{children:[t?c?i.jsxs(Go,{children:[i.jsx(vo,{}),i.jsx(Ko,{children:i.jsx(hn,{children:i.jsx(p.Suspense,{fallback:i.jsx(Ne,{}),children:i.jsx(Ue,{})})},e.pathname)}),i.jsx(yn,{})]}):i.jsxs(Xo,{children:[i.jsx(Jo,{children:g?"Não foi possível verificar o seu acesso. Confira a conexão e recarregue a página.":"Você não tem permissão para acessar esta página"}),i.jsx(C,{onClick:async()=>await o(),children:"Sair"})]}):i.jsxs(Zo,{children:[i.jsx(er,{children:"Faça o login para acessar esta página"}),i.jsx(Mo,{handleClick:async()=>{try{await r()}catch(h){console.error(h)}}})]}),i.jsx(Vo,{isOpen:s.isOpen,onCancel:s.close,onConfirm:a,title:"Confirmar Saída",message:"Tem certeza que deseja sair?",variant:"warning"})]})}function nr(){return i.jsx("div",{children:i.jsx(Ue,{})})}const ye="calculadora-deleite:chunk-reload";function Q(e){return p.lazy(async()=>{try{const t=await e();try{sessionStorage.removeItem(ye)}catch{}return{default:t}}catch(t){let n=!0;try{n=sessionStorage.getItem(ye)==="1",n||sessionStorage.setItem(ye,"1")}catch{}if(!n)return window.location.reload(),new Promise(()=>{});throw t}})}const R={darkChocolate:"#220b03",milkChocolate:"#502516",cream:"#e1cdb5"},S={50:"#F0E8DC",100:"#e1cdb5",300:"#C08560",400:"#A36548",500:"#844830",600:"#6B3420",700:"#502516"},H={100:"#F5D9C8",400:"#E08A5B",500:"#D4713D",600:"#B85E2F"},M={50:"#fafcfb",200:"#e1cdb5",300:"#D1BFA8",400:"#B5A593",600:"#6B5D51"},A={50:"#1A0F0A",100:"#2A1B12",200:"#3D2618",300:"#502516",400:"#6B3420",600:"#A36548",700:"#C08560"},P=(e,t)=>{const n=parseInt(e.slice(1,3),16),r=parseInt(e.slice(3,5),16),o=parseInt(e.slice(5,7),16);return`rgba(${n}, ${r}, ${o}, ${t})`},or={success:"#7A9D54",successLight:"#A8C786",successDark:"#5E7D40",successFocus:P("#7A9D54",.12),warning:"#D4A017",warningLight:"#E5B73B",warningDark:"#A67D0F",error:"#C44536",errorLight:"#D4634F",errorDark:"#9A3428",errorFocus:P("#C44536",.12),info:"#5B8FA3",infoLight:"#7AA8BB",infoDark:"#46717F"},rr={success:"#92B868",successLight:"#A8C786",successDark:"#7A9D54",successFocus:P("#92B868",.12),warning:"#E5B73B",warningLight:"#F0CA66",warningDark:"#D4A017",error:"#D4634F",errorLight:"#E0826F",errorDark:"#C44536",errorFocus:P("#D4634F",.12),info:"#72A3B5",infoLight:"#8BB5C5",infoDark:"#5B8FA3"},ir={background:S[50],surface:M[50],surfaceVariant:R.cream,surfaceHover:M[200],primary:S[500],primaryHover:S[400],primaryPressed:S[600],primaryLight:S[100],onPrimary:M[50],secondary:H[500],secondaryHover:H[400],secondaryPressed:H[600],secondaryLight:H[100],onSecondary:M[50],textPrimary:R.darkChocolate,textSecondary:R.milkChocolate,textTertiary:M[600],textDisabled:M[400],textOnPrimary:M[50],border:R.cream,borderLight:M[300],borderHover:M[400],divider:M[300],hover:P(S[500],.08),pressed:P(S[500],.12),focus:P(S[500],.12),disabled:P(S[500],.38),hoverOverlay:P(M[50],.1),activeOverlay:P(M[50],.15),...or},sr={background:A[50],surface:A[100],surfaceVariant:A[200],surfaceHover:A[300],primary:S[400],primaryHover:S[300],primaryPressed:S[500],primaryLight:S[700],onPrimary:R.darkChocolate,secondary:H[400],secondaryHover:H[100],secondaryPressed:H[500],secondaryLight:H[600],onSecondary:R.darkChocolate,textPrimary:R.cream,textSecondary:A[700],textTertiary:A[600],textDisabled:A[400],textOnPrimary:R.darkChocolate,border:R.milkChocolate,borderLight:A[300],borderHover:A[400],divider:A[200],hover:P(S[300],.08),pressed:P(S[300],.12),focus:P(S[300],.12),disabled:P(S[300],.38),hoverOverlay:P(M[50],.08),activeOverlay:P(M[50],.12),...rr},gt={xxs:"2px",xs:"4px",sm:"8px",md:"16px",lg:"24px",xl:"32px","2xl":"48px","3xl":"64px","4xl":"96px"},ft={sans:"'Inter', 'Segoe UI', 'Roboto', -apple-system, BlinkMacSystemFont, sans-serif",mono:"'Roboto Mono', 'Courier New', monospace"},yt={xs:"12px",sm:"14px",base:"16px",lg:"18px",xl:"20px","2xl":"24px","3xl":"30px","4xl":"36px","5xl":"48px"},xt={normal:400,medium:500,semibold:600,bold:700},bt={tight:1.2,normal:1.5,relaxed:1.75,loose:2},$t={tight:"-0.02em",normal:"0",wide:"0.02em",wider:"0.05em"},J={mobile:"0px",tablet:"768px",desktop:"1024px",wide:"1440px"},xe={tablet:768,desktop:1024,wide:1440},vt={mobile:`@media (min-width: ${J.mobile})`,tablet:`@media (min-width: ${J.tablet})`,desktop:`@media (min-width: ${J.desktop})`,wide:`@media (min-width: ${J.wide})`,maxMobile:`@media (max-width: ${xe.tablet-1}px)`,maxTablet:`@media (max-width: ${xe.desktop-1}px)`,maxDesktop:`@media (max-width: ${xe.wide-1}px)`},ar={none:"none",sm:"0 1px 2px rgba(34, 11, 3, 0.05)",md:"0 4px 6px rgba(34, 11, 3, 0.07)",lg:"0 10px 15px rgba(34, 11, 3, 0.1)",xl:"0 20px 25px rgba(34, 11, 3, 0.15)","2xl":"0 25px 50px rgba(34, 11, 3, 0.2)",inner:"inset 0 2px 4px rgba(34, 11, 3, 0.06)"},cr={none:"none",sm:"0 1px 2px rgba(0, 0, 0, 0.3)",md:"0 4px 6px rgba(0, 0, 0, 0.4)",lg:"0 10px 15px rgba(0, 0, 0, 0.5)",xl:"0 20px 25px rgba(0, 0, 0, 0.6)","2xl":"0 25px 50px rgba(0, 0, 0, 0.7)",inner:"inset 0 2px 4px rgba(0, 0, 0, 0.25)"},T={fast:"150ms",normal:"250ms",slow:"350ms",slower:"500ms"},L={easeIn:"cubic-bezier(0.4, 0, 1, 1)",easeOut:"cubic-bezier(0, 0, 0.2, 1)",easeInOut:"cubic-bezier(0.4, 0, 0.2, 1)",sharp:"cubic-bezier(0.4, 0, 0.6, 1)"},kt={default:`all ${T.normal} ${L.easeInOut}`,fast:`all ${T.fast} ${L.easeOut}`,slow:`all ${T.slow} ${L.easeInOut}`,colors:`background-color ${T.normal} ${L.easeInOut}, color ${T.normal} ${L.easeInOut}, border-color ${T.normal} ${L.easeInOut}`,transform:`transform ${T.normal} ${L.easeOut}`},wt={fadeIn:`
    @keyframes fadeIn {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }
  `,slideUp:`
    @keyframes slideUp {
      from {
        transform: translateY(20px);
        opacity: 0;
      }
      to {
        transform: translateY(0);
        opacity: 1;
      }
    }
  `,slideUpMobile:`
    @keyframes slideUpMobile {
      from {
        transform: translateY(100%);
      }
      to {
        transform: translateY(0);
      }
    }
  `,slideInRight:`
    @keyframes slideInRight {
      from {
        transform: translateX(100%);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
  `,slideInUp:`
    @keyframes slideInUp {
      from {
        transform: translateY(100%);
        opacity: 0;
      }
      to {
        transform: translateY(0);
        opacity: 1;
      }
    }
  `},dr={colors:ir,spacing:gt,typography:{fontFamily:ft,fontSize:yt,fontWeight:xt,lineHeight:bt,letterSpacing:$t},breakpoints:J,mediaQueries:vt,shadows:ar,animations:{duration:T,easing:L,transitions:kt,keyframes:wt},isDark:!1},lr={colors:sr,spacing:gt,typography:{fontFamily:ft,fontSize:yt,fontWeight:xt,lineHeight:bt,letterSpacing:$t},breakpoints:J,mediaQueries:vt,shadows:cr,animations:{duration:T,easing:L,transitions:kt,keyframes:wt},isDark:!0},_e="calculadora-deleite-theme";function ur({children:e}){const[t,n]=p.useState(()=>{let a=null;try{a=localStorage.getItem(_e)}catch{}return a==="light"||a==="dark"?a:window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}),r=t==="dark"?lr:dr;p.useEffect(()=>{try{localStorage.setItem(_e,t)}catch{}document.documentElement.setAttribute("data-theme",t)},[t]);const o=()=>{n(a=>a==="light"?"dark":"light")},s=a=>{n(a)};return i.jsx(ut.Provider,{value:{theme:r,themeMode:t,toggleTheme:o,setThemeMode:s},children:i.jsx(Et,{theme:r,children:e})})}const mr=Ft`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    font-size: 16px;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  body {
    font-family: ${e=>e.theme.typography.fontFamily.sans};
    font-size: ${e=>e.theme.typography.fontSize.base};
    font-weight: ${e=>e.theme.typography.fontWeight.normal};
    line-height: ${e=>e.theme.typography.lineHeight.normal};
    color: ${e=>e.theme.colors.textPrimary};
    background-color: ${e=>e.theme.colors.background};
    transition: ${e=>e.theme.animations.transitions.colors};
    
    /* Prevent horizontal scroll */
    overflow-x: hidden;
  }

  h1, h2, h3, h4, h5, h6 {
    font-weight: ${e=>e.theme.typography.fontWeight.bold};
    line-height: ${e=>e.theme.typography.lineHeight.tight};
    color: ${e=>e.theme.colors.textPrimary};
    transition: ${e=>e.theme.animations.transitions.colors};
  }

  h1 {
    font-size: ${e=>e.theme.typography.fontSize["4xl"]};
    
    ${e=>e.theme.mediaQueries.maxMobile} {
      font-size: ${e=>e.theme.typography.fontSize["3xl"]};
    }
  }

  h2 {
    font-size: ${e=>e.theme.typography.fontSize["3xl"]};
    
    ${e=>e.theme.mediaQueries.maxMobile} {
      font-size: ${e=>e.theme.typography.fontSize["2xl"]};
    }
  }

  h3 {
    font-size: ${e=>e.theme.typography.fontSize["2xl"]};
  }

  h4 {
    font-size: ${e=>e.theme.typography.fontSize.xl};
  }

  a {
    color: ${e=>e.theme.colors.primary};
    text-decoration: none;
    transition: ${e=>e.theme.animations.transitions.fast};

    &:hover {
      color: ${e=>e.theme.colors.primaryHover};
      text-decoration: underline;
    }
  }

  button {
    font-family: inherit;
    cursor: pointer;
    border: none;
    background: none;
  }

  input, textarea, select {
    font-family: inherit;
    font-size: inherit;
  }

  /* Custom scrollbar */
  ::-webkit-scrollbar {
    width: 12px;
    height: 12px;
  }

  ::-webkit-scrollbar-track {
    background: ${e=>e.theme.colors.surface};
  }

  ::-webkit-scrollbar-thumb {
    background: ${e=>e.theme.colors.border};
    border-radius: 6px;

    &:hover {
      background: ${e=>e.theme.colors.borderHover};
    }
  }

  /* Focus visible for accessibility */
  *:focus-visible {
    outline: ${e=>e.theme.spacing.xxs} solid ${e=>e.theme.colors.primary};
    outline-offset: ${e=>e.theme.spacing.xxs};
  }

  /* Remove default focus outline (replaced by focus-visible) */
  *:focus:not(:focus-visible) {
    outline: none;
  }

  /* Remove number input spinners */
  input[type="number"]::-webkit-outer-spin-button,
  input[type="number"]::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }

  input[type="number"] {
    appearance: textfield;
    -moz-appearance: textfield;
  }

  /* Root layout */
  #root {
    height: 100vh;
    width: 100vw;
    text-align: center;
    overflow: auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
  }

  /* List reset */
  ul {
    list-style-type: none;
    padding: 0;
  }

  /* Active utility class */
  .active {
    background-color: ${e=>e.theme.colors.primary};
    outline: 4px auto -webkit-focus-ring-color;
  }

  /* Printing (cardápio): hide app chrome and controls */
  @media print {
    nav, footer, .no-print {
      display: none !important;
    }
    body {
      background: #fff !important;
      color: #000 !important;
    }
  }

  /* Respect user's motion preferences */
  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }
`,hr=Q(()=>_(()=>import("./DashboardOverview-DHCMAJ79.js"),__vite__mapDeps([0,1,2,3,4,5])).then(e=>e.DashboardOverview)),pr=Q(()=>_(()=>import("./DashboardCalculator-7lvWZz4y.js"),__vite__mapDeps([6,1,2,7,4,5])).then(e=>e.DashboardCalculator)),gr=Q(()=>_(()=>import("./Ingredients-DgVzo21n.js"),__vite__mapDeps([8,1,9,7,2,10,11,5])).then(e=>e.Ingredients)),fr=Q(()=>_(()=>import("./Bundles-B8gL_odR.js"),__vite__mapDeps([12,1,13,2,14,7,9,10,11,5])).then(e=>e.Bundles)),yr=Q(()=>_(()=>import("./Cakes-BmcsBXB4.js"),__vite__mapDeps([15,1,13,2,10,14,7,9,11,5])).then(e=>e.Cakes)),xr=Q(()=>_(()=>import("./Sizes-KO0G2_1V.js"),__vite__mapDeps([16,1,2,9,7,5])).then(e=>e.Sizes)),br=Q(()=>_(()=>import("./Menu-CayMsn91.js"),__vite__mapDeps([17,1,2,5])).then(e=>e.Menu)),$r=Q(()=>_(()=>import("./Sales-zKmgkMcB.js"),__vite__mapDeps([18,1,2,10,9,7,19,3,4,5])).then(e=>e.Sales)),vr=Q(()=>_(()=>import("./Customers-iTNCIUql.js"),__vite__mapDeps([20,1,2,10,9,7,19,3,4,11,5])).then(e=>e.Customers));function kr(){return i.jsxs(ur,{children:[i.jsx(mr,{}),i.jsx(jt,{children:i.jsx(St,{children:i.jsxs(D,{element:i.jsx(tr,{}),children:[i.jsxs(D,{path:"/",element:i.jsx(nr,{}),children:[i.jsx(D,{index:!0,element:i.jsx(hr,{})}),i.jsx(D,{path:"calculadora",element:i.jsx(pr,{})})]}),i.jsx(D,{path:"/ingredientes",element:i.jsx(gr,{})}),i.jsx(D,{path:"/conjuntos",element:i.jsx(fr,{})}),i.jsx(D,{path:"/bolos",element:i.jsx(yr,{})}),i.jsx(D,{path:"/tamanhos",element:i.jsx(xr,{})}),i.jsx(D,{path:"/cardapio",element:i.jsx(br,{})}),i.jsx(D,{path:"/vendas",element:i.jsx($r,{})}),i.jsx(D,{path:"/clientes",element:i.jsx(vr,{})})]})})})]})}const wr=({children:e})=>{const[t,n]=p.useState(null),[r,o]=p.useState(!0),s=mt(),a=ee();p.useEffect(()=>{const y=en(ae,v=>{n(v),o(!1)});return()=>y()},[]);const c=p.useCallback(async()=>{await $n()},[]),d=p.useCallback(async(y=!1)=>{y?s.open():(await Fe(),a.clear())},[s,a]),g=p.useCallback(async()=>{await Fe(),a.clear(),s.close()},[s,a]),h=p.useMemo(()=>({user:t,loading:r,signInWithGoogle:c,signOut:d,confirmLogoutModal:s,handleConfirmLogout:g}),[t,r,c,d,s,g]);return i.jsx(He.Provider,{value:h,children:e})},Cr=new At({defaultOptions:{queries:{staleTime:300*1e3,refetchOnWindowFocus:!1,retry:1}}});Pt.createRoot(document.getElementById("root")).render(i.jsx(p.StrictMode,{children:i.jsx(qt,{client:Cr,children:i.jsx(wr,{children:i.jsx(kr,{})})})}));export{Tn as $,Ar as A,C as B,qn as C,oe as D,mn as E,ze as F,Lr as G,B as H,dt as I,q as J,$ as K,Le as L,at as M,Or as N,qr as O,Ir as P,Tr as Q,Er as R,lt as S,Oe as T,Br as U,Cn as V,Xr as W,Jr as X,Nn as Y,Ln as Z,On as _,rt as a,An as a0,N as a1,Qr as a2,Ur as a3,Hr as a4,ei as a5,Gr as a6,Kr as a7,Bn as a8,Nr as a9,Vr as aa,Yr as ab,_r as ac,on as ad,go as b,Sn as c,ti as d,Pe as e,$e as f,Xe as g,Ie as h,K as i,Ce as j,st as k,zr as l,Mr as m,Dr as n,Ne as o,ct as p,ni as q,Ke as r,Rr as s,nt as t,Zr as u,jn as v,Wr as w,mt as x,Vo as y,Fr as z};
