const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/DashboardOverview-Bii4-mg2.js","assets/rolldown-runtime-Dl_DZoUm.js","assets/react-select-D3GeTV7r.js","assets/vendor-nF8jv2TO.js","assets/react-bGbLlGqK.js","assets/salesStats-DSDuqWxU.js","assets/csv-D6CuxFBa.js","assets/DashboardCalculator-CpqstNN1.js","assets/table-CAmMA1CR.js","assets/Ingredients-CE6NRL6a.js","assets/Actions-C7bExP6_.js","assets/SearchBar-C2NrCkIs.js","assets/useSearch-VsPnEC6o.js","assets/Bundles-UQsKD4WB.js","assets/CakeForm.styled-CCKOuTgl.js","assets/Cakes-D4cIGKfN.js","assets/Sizes-Dxx5NxO4.js","assets/Menu-CSyotnQL.js","assets/Sales-SvyoEYUZ.js","assets/WhatsAppLink-DT-yZU-t.js","assets/Customers-Dns5Xt8V.js"])))=>i.map(i=>d[i]);
import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{r as t}from"./react-select-D3GeTV7r.js";import{a as n,c as r,i,n as a,o,r as s,s as c,t as l}from"./react-bGbLlGqK.js";import{A as u,C as d,F as f,I as p,L as m,M as h,N as g,O as ee,P as _,R as te,T as ne,j as v,u as re,z as y}from"./vendor-nF8jv2TO.js";import{_ as ie,a as ae,b as oe,c as se,d as ce,f as le,g as ue,h as de,i as fe,l as pe,m as me,n as he,o as ge,p as _e,r as ve,s as ye,t as be,u as xe,v as Se,x as Ce,y as b}from"./firebase-DNKZCfll.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var x=e(t(),1),we=(0,x.createContext)(void 0),Te=()=>{let e=(0,x.useContext)(we);if(!e)throw Error(`useAuth must be used inside an AuthProvider`);return e},Ee=p`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`,De=p`
  from {
    transform: translateY(20px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
`,Oe=p`
  from {
    transform: translateY(100%);
  }
  to {
    transform: translateY(0);
  }
`,ke=p`
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
`,Ae=p`
  from {
    transform: translateY(100%);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
`;p`
  from {
    transform: translateX(-100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
`,p`
  from {
    transform: translateY(-20px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
`,p`
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
`,p`
  from {
    transform: scale(0.9);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
`,p`
  from {
    transform: scale(1);
    opacity: 1;
  }
  to {
    transform: scale(0.9);
    opacity: 0;
  }
`;var je=p`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`;p`
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
`,p`
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
`;var Me={small:y`
    padding: ${e=>e.theme.spacing.xs} ${e=>e.theme.spacing.sm};
    font-size: ${e=>e.theme.typography.fontSize.sm};
    min-height: 32px;
  `,medium:y`
    padding: ${e=>e.theme.spacing.sm} ${e=>e.theme.spacing.md};
    font-size: ${e=>e.theme.typography.fontSize.base};
    min-height: 40px;
  `,large:y`
    padding: ${e=>e.theme.spacing.md} ${e=>e.theme.spacing.lg};
    font-size: ${e=>e.theme.typography.fontSize.lg};
    min-height: 48px;
  `},Ne={primary:y`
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
  `,secondary:y`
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
  `,danger:y`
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
  `,ghost:y`
    background: transparent;
    color: ${e=>e.theme.colors.textPrimary};
    border: ${e=>e.theme.spacing.xxs} solid transparent;

    &:hover:not(:disabled) {
      background: ${e=>e.theme.colors.hover};
    }

    &:active:not(:disabled) {
      background: ${e=>e.theme.colors.pressed};
    }
  `},S=m.button`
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
  ${e=>Me[e.size||`medium`]}

  /* Variant */
  ${e=>Ne[e.variant||`primary`]}

  /* Full Width */
  ${e=>e.fullWidth&&y`
    width: 100%;
  `}

  /* Disabled */
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  /* Loading */
  ${e=>e.isLoading&&y`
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
      border: ${e=>e.theme.spacing.xxs} solid currentColor;
      border-radius: 50%;
      border-right-color: transparent;
      animation: ${je} 0.6s linear infinite;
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
`;S.defaultProps={variant:`primary`,size:`medium`,type:`button`};var Pe=m.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.spacing.xl};
  padding: ${e=>e.theme.spacing.lg} 0;
  max-width: 1400px;
  margin: 0 auto;
  width: 100%;
  min-width: 0;
`,Fe=m.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.spacing.md};
`,Ie=m.h1`
  margin: 0;
  font-size: ${e=>e.theme.typography.fontSize[`2xl`]};
  font-weight: ${e=>e.theme.typography.fontWeight.bold};
  color: ${e=>e.theme.colors.textPrimary};
`,Le=m.div`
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
`;var Re=m.div`
  text-align: center;
  padding: ${e=>e.theme.spacing[`2xl`]};
  color: ${e=>e.theme.colors.textSecondary};
  font-size: ${e=>e.theme.typography.fontSize.base};
`,C=a(),ze=class extends x.Component{state={hasError:!1};static getDerivedStateFromError(){return{hasError:!0}}componentDidCatch(e,t){console.error(e,t.componentStack)}render(){return this.state.hasError?(0,C.jsxs)(Re,{role:`alert`,children:[(0,C.jsx)(`p`,{children:`Não foi possível carregar esta página. Talvez uma nova versão tenha sido publicada.`}),(0,C.jsx)(S,{variant:`primary`,onClick:()=>window.location.reload(),children:`Recarregar`})]}):this.props.children}},Be={name:`calculadora-deleite`,private:!0,version:`1.0.1`,type:`module`,scripts:{dev:`vite`,build:`tsc -b && vite build`,lint:`eslint .`,preview:`vite preview`,deploy:`npm run build && gh-pages -d dist`,test:`vitest run`,typecheck:`tsc -b`,"test:rules":`firebase emulators:exec --only firestore --project demo-calculadora-deleite "vitest run --config vitest.rules.config.ts"`},dependencies:{"@tanstack/react-query":`^5.108.4`,firebase:`^13.4.0`,react:`^19.1.0`,"react-dom":`^19.1.0`,"react-icons":`^5.5.0`,"react-router-dom":`^7.7.1`,"react-select":`^5.10.2`,"styled-components":`^6.1.19`},devDependencies:{"@eslint/js":`^10.0.1`,"@firebase/rules-unit-testing":`^6.0.0`,"@testing-library/dom":`^10.4.2`,"@testing-library/react":`^16.3.3`,"@testing-library/user-event":`^14.6.14`,"@types/react":`^19.1.8`,"@types/react-dom":`^19.1.6`,"@vitejs/plugin-react":`^6.3.1`,eslint:`^10.16.0`,"eslint-plugin-react-hooks":`^7.1.1`,"eslint-plugin-react-refresh":`^0.5.8`,"gh-pages":`^6.3.0`,globals:`^17.15.0`,jsdom:`^29.1.1`,typescript:`~6.0.3`,"typescript-eslint":`^8.74.0`,vite:`^8.4.1`,"vite-plugin-pwa":`^2.0.0`,vitest:`^5.1.2`},license:`UNLICENSED`},Ve=m.footer`
  font-size: ${e=>e.theme.typography.fontSize.xs};
  text-align: center;
  padding: ${e=>e.theme.spacing.md};
  color: ${e=>e.theme.colors.textTertiary};
  margin-top: auto;
`,He=m.p`
  margin: ${e=>e.theme.spacing.xs} 0;
`;function Ue(){return(0,C.jsxs)(Ve,{children:[(0,C.jsxs)(He,{children:[`© `,new Date().getFullYear(),` Calculadora D'Leite. Todos os direitos reservados.`]}),(0,C.jsxs)(He,{children:[`Versão `,Be.version]})]})}var We=Ce({apiKey:`AIzaSyDCZtDHtJbGDHY4Dy2TXTh-Cd9TB6Ouz5M`,authDomain:`calculadora-deleite.firebaseapp.com`,projectId:`calculadora-deleite`,storageBucket:`calculadora-deleite.firebasestorage.app`,messagingSenderId:`499021770511`,appId:`1:499021770511:web:dd150600ceebee0364587a`,measurementId:`G-H1NYDH4PM8`}),w=oe(We,{ignoreUndefinedProperties:!0,localCache:_e({tabManager:me()})}),Ge=ve(We),Ke=new be,qe=async()=>{try{return await ae(Ge,he),await ge(Ge,Ke)}catch(e){throw console.error(`Error logging in: `,e),e}},Je=async()=>{try{await ye(Ge)}catch(e){throw console.error(`Error signing out:`,e),e}};async function T(e){let t=ie(w,e);return(await ce(t)).docs.map(e=>({id:e.id,...e.data()}))}function Ye(e,t,n){return le(ie(w,e),e=>t(e.docs.map(e=>({id:e.id,...e.data()}))),n)}async function Xe(e,t){let n=b(w,e,t),r=await xe(n);return r.exists()?{id:r.id,...r.data()}:null}async function Ze(e,t){let n=ie(w,e);return(await se(n,t)).id}async function Qe(e,t,n){let r=b(w,e,t),i=Object.fromEntries(Object.entries(n).map(([e,t])=>[e,t===void 0?Se():t]));await de(r,i,{merge:!0})}async function $e(e,t){let n=b(w,e,t);await pe(n)}async function et(e){for(let t=0;t<e.length;t+=400){let n=ue(w);for(let r of e.slice(t,t+400))n.set(b(w,r.collection,r.id),r.data);await n.commit()}}var E=class{static ingredients=`/ingredients/`;static bundles=`/bundles/`;static cakes=`/cakes/`;static config=`/config/`;static sizes=`/sizes/`;static orders=`/orders/`;static customers=`/customers/`;static allowedUsers=`/allowedUsers/`},D={name:`Configurações`,conversionRate:100,frame15PackagingPrice:0,frame25PackagingPrice:0,frame35PackagingPrice:0,slicePackagingPrice:0,ifoodTax:0,roundingStrategy:`none`,laborCostPerHour:0,overheadPercentage:0,wastePercentage:0,priceStaleDays:90};function tt(e){return Math.round(e*1e6)/1e4}function nt(e){return Math.ceil(tt(e))/100}function O(e){return nt(e).toFixed(2).replace(`.`,`,`)}function k(e,t){let n=e.quantity;return!n||n<=0?0:((e.unit===`kg`||e.unit===`l`)&&(n*=1e3),e.price/n*t)}function rt(e){return(e.hydratedIngredients??[]).reduce((e,t)=>e+k(t.ingredient,t.quantity),0)+(e.hydratedBundles??[]).reduce((e,t)=>e+(t.hydratedQuantities??[]).reduce((e,t)=>e+k(t.ingredient,t.quantity),0),0)}function it(e,t){return e/(t/100)}function at(e,t){return e/(1-t/100)}function A(e,t){let n=Math.ceil(tt(e));switch(t){case`to_90`:return ot(n,90)/100;case`to_50`:return ot(n,50)/100;case`to_integer`:return Math.ceil(n/100);default:return n/100}}function ot(e,t){let n=Math.floor(e/100)*100+t;return n<e&&(n+=100),n}function st(e){let t=[],n=e=>typeof e==`number`&&Number.isFinite(e);(!n(e.conversionRate)||e.conversionRate<=0||e.conversionRate>100)&&t.push(`O custo sobre o preço (CMV) deve ser maior que 0 e no máximo 100%.`),(!n(e.ifoodTax)||e.ifoodTax<0||e.ifoodTax>=100)&&t.push(`A taxa do iFood deve ser de 0% a menos de 100%.`),(!n(e.slicePackagingPrice)||e.slicePackagingPrice<0)&&t.push(`O valor da embalagem da fatia deve ser um número maior ou igual a 0.`);let r=[[e.laborCostPerHour,`O valor da hora de trabalho`],[e.overheadPercentage,`O percentual de gás/energia`],[e.wastePercentage,`O percentual de perdas`]];for(let[e,i]of r)e!==void 0&&(!n(e)||e<0)&&t.push(`${i} deve ser um número maior ou igual a 0.`);return e.priceStaleDays!==void 0&&(!n(e.priceStaleDays)||e.priceStaleDays<1)&&t.push(`O prazo de preço desatualizado deve ser de pelo menos 1 dia.`),t}function ct(e){let t=[];return e.name.trim()||t.push(`Informe o nome do tamanho.`),(!Number.isInteger(e.slices)||e.slices<1)&&t.push(`O número de fatias deve ser um inteiro maior que 0.`),(!Number.isFinite(e.packagingPrice)||e.packagingPrice<0)&&t.push(`O valor da embalagem deve ser maior ou igual a 0.`),t}function lt(e,t){let n=rt(e),r=n*((t.wastePercentage??0)/100),i=n*((t.overheadPercentage??0)/100),a=(e.prepMinutes??0)/60*(t.laborCostPerHour??0);return{ingredients:n,waste:r,overhead:i,labor:a,total:n+r+i+a}}function ut(e){return e>0?100/e:0}function dt(e,t,n){if(!(n.slices>0))throw Error(`Tamanho inválido: ${n.name}`);let r=n.packagingPrice,i=lt(e,t),a=i.total,o=a/n.slices,s=it(a,t.conversionRate),c=it(o,t.conversionRate),l=s+r,u=c+t.slicePackagingPrice,d=A(l,t.roundingStrategy),f=A(u,t.roundingStrategy),p=A(at(l,t.ifoodTax),t.roundingStrategy),m=A(at(u,t.ifoodTax),t.roundingStrategy),h=e=>e*(1-t.ifoodTax/100);return{ingredientsCost:i.ingredients,indirectCost:i.waste+i.overhead+i.labor,base:a,baseWithPackaging:a+r,baseSlice:o,baseSliceWithPackaging:o+t.slicePackagingPrice,converted:s,convertedWithPackaging:l,convertedSlice:c,convertedSliceWithPackaging:u,sellingBasePrice:d,sellingSlicePrice:f,ifoodSellingBasePrice:p,ifoodSellingSlicePrice:m,profitBase:d-(a+r),profitSlice:f-(o+t.slicePackagingPrice),ifoodProfitBase:h(p)-(a+r),ifoodProfitSlice:h(m)-(o+t.slicePackagingPrice)}}var j={parseDecimal(e){let t=e.trim(),n=/^-?\d{1,3}(\.\d{3})+(,\d*)?$/.test(t)?t.replace(/\./g,``):t;return parseFloat(n.replace(`,`,`.`))},ceilDecimal(e){return nt(e)},humanizePrice(e){return O(e)},convertUnitForDisplay(e){return e===`kg`?`g`:e===`l`?`ml`:e},calculateIngredientCost(e,t){return k(e,t)},getIngredientOptionsForSelect(e){return e.map(e=>({value:e.id,label:e.name})).sort((e,t)=>e.label.localeCompare(t.label,`pt-BR`))},downloadTextFile(e,t,n){let r=URL.createObjectURL(new Blob([t],{type:n})),i=document.createElement(`a`);i.href=r,i.download=e,i.style.display=`none`,document.body.appendChild(i),i.click(),setTimeout(()=>{i.remove(),URL.revokeObjectURL(r)},1e3)}},ft=[`kg`,`g`,`l`,`ml`,`un`];function pt(e){return typeof e==`string`&&ft.includes(e)}function M(e){return typeof e==`string`?e||null:e&&typeof e==`object`&&typeof e.id==`string`&&e.id||null}function N(e){if(typeof e==`number`)return Number.isFinite(e)?e:0;let t=typeof e==`string`?parseFloat(e.replace(`,`,`.`)):NaN;return Number.isFinite(t)?t:0}function P(e){if(!Array.isArray(e))return[];let t=new Set;return e.flatMap(e=>{let n=M(e?.ingredientId);return!n||t.has(n)?[]:(t.add(n),[{ingredientId:n,quantity:N(e.quantity)}])})}function mt(e){return{id:e.id,name:typeof e.name==`string`?e.name.trim():``,price:N(e.price),quantity:N(e.quantity),unit:e.unit,priceUpdatedAt:typeof e.priceUpdatedAt==`string`?e.priceUpdatedAt:void 0,priceHistory:Array.isArray(e.priceHistory)?e.priceHistory.map(e=>({price:N(e?.price),quantity:N(e?.quantity),unit:pt(e?.unit)?e.unit:void 0,date:String(e?.date??``)})):void 0}}function ht(e){return!Array.isArray(e.ingredients)||e.ingredients.some(e=>!(e&&typeof e==`object`&&`ingredientId`in e))}function gt(e){return Array.isArray(e.bundles)&&e.bundles.some(e=>!(e&&typeof e==`object`&&`quantityOverrides`in e))}function _t(e){let t=new Set,n=Array.isArray(e.ingredients)?e.ingredients.flatMap(e=>{let n=e&&typeof e==`object`&&`ingredientId`in e,r=M(n?e.ingredientId:e);return!r||t.has(r)?[]:(t.add(r),[{ingredientId:r,quantity:n?N(e.quantity):0}])}):[];return{id:e.id,name:typeof e.name==`string`?e.name.trim():``,ingredients:n}}function vt(e){let t=Array.isArray(e.bundles)?e.bundles.flatMap(e=>{let t=e,n=M(t?.id)??M(t?.bundleId);return n?[{id:n,quantityOverrides:`quantityOverrides`in(t??{})?P(t.quantityOverrides):P(t.ingredientQuantities).filter(e=>e.quantity>0)}]:[]}):[];return{id:e.id,name:typeof e.name==`string`?e.name.trim():``,frame:e.frame,prepMinutes:e.prepMinutes===void 0?void 0:N(e.prepMinutes),ingredients:P(e.ingredients),bundles:t}}function yt(e){return{name:e.name,price:e.price,quantity:e.quantity,unit:e.unit,priceUpdatedAt:e.priceUpdatedAt,priceHistory:e.priceHistory}}function bt(e){return{name:e.name,ingredients:e.ingredients.map(e=>({ingredientId:e.ingredientId,quantity:e.quantity}))}}function xt(e){return{name:e.name,frame:e.frame,prepMinutes:e.prepMinutes,ingredients:(e.ingredients??[]).map(e=>({ingredientId:e.ingredientId,quantity:e.quantity})),bundles:(e.bundles??[]).map(e=>({id:e.id,quantityOverrides:e.quantityOverrides.map(e=>({ingredientId:e.ingredientId,quantity:e.quantity}))}))}}function F(e){return new Map(e.filter(e=>e.id).map(e=>[e.id,e]))}function I(e,t){return e.map(e=>({...e,hydratedIngredients:e.ingredients.flatMap(e=>{let n=t.get(e.ingredientId);return n?[{...e,ingredient:n}]:[]})}))}function St(e,t,n){let r=new Map(t.quantityOverrides.map(e=>[e.ingredientId,e.quantity]));return e.ingredients.flatMap(e=>{let t=n.get(e.ingredientId);if(!t)return[];let i=r.get(e.ingredientId);return[{ingredientId:e.ingredientId,ingredient:t,recipeQuantity:e.quantity,quantity:i??e.quantity,isOverride:i!==void 0&&i!==e.quantity}]})}function L(e,t,n){return e.map(e=>({...e,hydratedIngredients:(e.ingredients??[]).flatMap(e=>{let n=t.get(e.ingredientId);return n?[{...e,ingredient:n}]:[]}),hydratedBundles:(e.bundles??[]).flatMap(e=>{let r=n.get(e.id);return r?[{...e,bundle:r,hydratedQuantities:St(r,e,t)}]:[]})}))}function Ct(e,t){return t.some(t=>t.ingredients.some(t=>t.ingredientId===e))}function wt(e,t){return t.some(t=>t.ingredients?.some(t=>t.ingredientId===e)||t.bundles?.some(t=>t.quantityOverrides.some(t=>t.ingredientId===e)))}function Tt(e,t){return t.some(t=>t.bundles?.some(t=>t.id===e))}function Et(e,t){let n=[];for(let r of e.ingredients){let e=t.get(r.ingredientId);e?r.quantity>0||n.push(`${e.name} sem quantidade na receita.`):n.push(`Usa um ingrediente que foi removido.`)}return n}function Dt(e,t,n){let r=[],i=e=>t.get(e)?.name??`ingrediente removido`;for(let n of e.ingredients??[])t.has(n.ingredientId)?n.quantity>0||r.push(`${i(n.ingredientId)} está com quantidade 0.`):r.push(`Usa um ingrediente que foi removido.`);for(let t of e.bundles??[]){let e=n.get(t.id);if(!e){r.push(`Usa um conjunto que foi removido.`);continue}let a=new Map(t.quantityOverrides.map(e=>[e.ingredientId,e.quantity]));for(let t of e.ingredients)!a.has(t.ingredientId)&&!(t.quantity>0)&&r.push(`${e.name}: ${i(t.ingredientId)} sem quantidade na receita.`);for(let t of a.keys())e.ingredients.some(e=>e.ingredientId===t)||r.push(`${e.name}: ajuste de ${i(t)} ignorado (não faz mais parte da receita).`)}return r}function R(e){return e.normalize(`NFD`).replace(/[̀-ͯ]/g,``).trim().replace(/\s+/g,` `).toLowerCase()}function Ot(e,t,n,r=()=>!0){let i=R(t);return e.some(e=>e.id!==n&&r(e)&&R(e.name)===i)}var kt={frame15:`frame15`,frame25:`frame25`,frame35:`frame35`};Object.values(kt);var At={frame15:8,frame25:12,frame35:16};function jt(e){return[{id:kt.frame15,name:`Aro 15`,slices:At.frame15,packagingPrice:e.frame15PackagingPrice??0},{id:kt.frame25,name:`Aro 25`,slices:At.frame25,packagingPrice:e.frame25PackagingPrice??0},{id:kt.frame35,name:`Aro 35`,slices:At.frame35,packagingPrice:e.frame35PackagingPrice??0}]}function Mt(e){return{id:e.id,name:typeof e.name==`string`?e.name.trim():``,slices:Math.round(N(e.slices)),packagingPrice:N(e.packagingPrice)}}function Nt(e){return{name:e.name,slices:e.slices,packagingPrice:e.packagingPrice}}function Pt(e,t){return t.some(t=>t.frame===e)}function Ft(e,t){return t.get(e)?.name??`Tamanho removido`}var It={pending:`Pendente`,delivered:`Entregue`,cancelled:`Cancelado`},Lt={counter:`Balcão`,order:`Encomenda`,ifood:`iFood`,whatsapp:`WhatsApp`,instagram:`Instagram`,other:`Outro`},Rt={cake:`Bolo`,slice:`Fatia`,bundle:`Conjunto`,custom:`Outro`},zt={pix:`Pix`,cash:`Dinheiro`,card:`Cartão`,other:`Outro`},Bt={pickup:`Retirada`,delivery:`Entrega`};function Vt(e){return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`}function Ht(e,t){let[n,r,i]=e.split(`-`).map(Number);return Vt(new Date(n,r-1,i+t))}var Ut=/^\d{4}-\d{2}-\d{2}$/;function Wt(e){if(!Ut.test(e))return`sem data`;let[t,n,r]=e.split(`-`).map(Number);return`${new Date(t,n-1,r).toLocaleDateString(`pt-BR`,{weekday:`short`})} ${String(r).padStart(2,`0`)}/${String(n).padStart(2,`0`)}`}function Gt(e){return{name:``,items:[],channel:`order`,orderDate:e,dueDate:e,fulfillment:`pickup`,deliveryFee:0,discount:0,status:`pending`,paid:!1}}function Kt(e,t,n,r){let i=dt(e,n,t);return{kind:`cake`,refId:e.id,description:`${e.name} - ${t.name}`,quantity:1,unitPrice:r===`ifood`?i.ifoodSellingBasePrice:i.sellingBasePrice,unitCost:i.baseWithPackaging}}function qt(e,t,n,r){let i=dt(e,n,t);return{kind:`slice`,refId:e.id,description:`${e.name} - fatia`,quantity:1,unitPrice:r===`ifood`?i.ifoodSellingSlicePrice:i.sellingSlicePrice,unitCost:i.baseSliceWithPackaging}}function Jt(e,t){return(e.hydratedIngredients??[]).reduce((e,t)=>e+k(t.ingredient,t.quantity),0)*(1+((t.wastePercentage??0)+(t.overheadPercentage??0))/100)}function Yt(e,t,n){let r=Jt(e,t),i=it(r,t.conversionRate),a=n===`ifood`?at(i,t.ifoodTax):i;return{kind:`bundle`,refId:e.id,description:`${e.name} (receita)`,quantity:1,unitPrice:A(a,t.roundingStrategy),unitCost:r}}function Xt(e){let t=e.items.reduce((e,t)=>e+t.quantity*t.unitPrice,0),n=e.items.reduce((e,t)=>e+t.quantity*(t.unitCost??0),0),r=t+e.deliveryFee-e.discount,i=Math.max(0,t-e.discount)*((e.marketplaceFee??0)/100);return{subtotal:t,total:r,cost:n,fees:i,profit:t-e.discount-n-i,hasUnknownCost:e.items.some(e=>e.unitCost===void 0)}}function Zt(e,t){return e.map(e=>e.channel===`ifood`&&e.marketplaceFee===void 0?{...e,marketplaceFee:t}:e)}function Qt(e){let t=[];return e.name.trim()||t.push(`Informe o nome do cliente.`),e.items.length===0&&t.push(`Adicione pelo menos um item.`),e.items.forEach((e,n)=>{let r=e.description.trim()||`Item ${n+1}`;e.description.trim()||t.push(`Item ${n+1}: informe a descrição.`),e.quantity>0||t.push(`${r}: a quantidade deve ser maior que 0.`),e.unitPrice>=0||t.push(`${r}: preço inválido.`),e.unitCost!==void 0&&!(e.unitCost>=0)&&t.push(`${r}: custo inválido.`)}),Ut.test(e.orderDate)||t.push(`Informe a data do pedido.`),Ut.test(e.dueDate)||t.push(`Informe a data de entrega/retirada.`),e.deliveryFee>=0||t.push(`A taxa de entrega deve ser maior ou igual a 0.`),e.discount>=0||t.push(`O desconto deve ser maior ou igual a 0.`),e.discount>Xt(e).subtotal&&t.push(`O desconto não pode ser maior que o valor dos itens.`),e.fulfillment===`delivery`&&!e.address?.trim()&&t.push(`Informe o endereço de entrega.`),t}var $t=(e,t,n)=>typeof e==`string`&&e in t?e:n,z=e=>typeof e==`string`?e:``;function en(e){let t=e;return{id:e.id,name:z(t.name).trim(),customerPhone:z(t.customerPhone)||void 0,customerId:z(t.customerId)||void 0,items:Array.isArray(t.items)?t.items.map(e=>({kind:$t(e?.kind,Rt,`custom`),refId:z(e?.refId)||void 0,description:z(e?.description),quantity:N(e?.quantity),unitPrice:N(e?.unitPrice),unitCost:e?.unitCost===void 0||e?.unitCost===null?void 0:N(e.unitCost)})):[],channel:$t(t.channel,Lt,`other`),marketplaceFee:t.marketplaceFee===void 0||t.marketplaceFee===null?void 0:N(t.marketplaceFee),orderDate:z(t.orderDate),dueDate:z(t.dueDate),dueTime:z(t.dueTime)||void 0,fulfillment:$t(t.fulfillment,Bt,`pickup`),address:z(t.address)||void 0,deliveryFee:N(t.deliveryFee),discount:N(t.discount),status:$t(t.status,It,`pending`),paid:t.paid===!0,paymentMethod:typeof t.paymentMethod==`string`&&t.paymentMethod in zt?t.paymentMethod:void 0,notes:z(t.notes)||void 0,createdAt:z(t.createdAt)||void 0}}function tn(e){let{id:t,...n}=e;return{...n,name:e.name.trim(),address:e.fulfillment===`delivery`?e.address?.trim():void 0,items:e.items.map(e=>({...e,description:e.description.trim()}))}}function nn(e,t){let n=R(t.search??``),r=n.replace(/\D/g,``),i=r.length>=3&&!/[a-z]/.test(n),a=e=>i&&(e??``).replace(/\D/g,``).includes(r);return e.filter(e=>(!t.from||e.dueDate>=t.from)&&(!t.to||e.dueDate<=t.to)&&(!t.status||t.status===`all`||e.status===t.status)&&(!t.paid||t.paid===`all`||e.paid===(t.paid===`paid`))&&(!n||R(e.name).includes(n)||a(e.customerPhone)||e.items.some(e=>R(e.description).includes(n)))).sort((e,t)=>`${t.dueDate} ${t.dueTime??``}`.localeCompare(`${e.dueDate} ${e.dueTime??``}`))}function rn(e,t,n){let r=Ht(t,n-1),i=e.filter(e=>e.status===`pending`&&Ut.test(e.dueDate)&&e.dueDate<=r).sort((e,t)=>`${e.dueDate} ${e.dueTime??`99:99`}`.localeCompare(`${t.dueDate} ${t.dueTime??`99:99`}`)),a=[];for(let e of i){let n=e.dueDate<t,r=n?`overdue`:e.dueDate,i=a.find(e=>n?e.overdue:e.date===r&&!e.overdue);i||(i={date:n?e.dueDate:r,overdue:n,orders:[]},a.push(i)),i.orders.push(e)}return a}function an(e,t){let n=new Map,r=new Set(e.map(e=>e.id));for(let t of e)n.set(R(t.name),{name:t.name,phone:t.phone,address:t.address,customerId:t.id});let i=[...t].sort((e,t)=>(t.orderDate??``).localeCompare(e.orderDate??``));for(let e of i){if(e.customerId&&r.has(e.customerId))continue;let t=R(e.name);t&&!n.has(t)&&n.set(t,{name:e.name,phone:e.customerPhone,address:e.address})}return[...n.values()].sort((e,t)=>e.name.localeCompare(t.name,`pt-BR`))}function on(e,t){let n=R(t);return n?e.find(e=>R(e.name)===n):void 0}var B={ingredients:[`ingredients`],bundles:[`bundles`],cakes:[`cakes`],config:[`config`],sizes:[`sizes`],orders:[`orders`],customers:[`customers`]},sn=new WeakMap;function cn(e,t,n,r){return()=>{let i=sn.get(e);i||(i=new Map,sn.set(e,i));let a=i.get(n);if(a?.latest)return Promise.resolve(a.latest);if(a?.ready)return a.ready;let o={},s=i;return s.set(n,o),o.ready=new Promise((i,a)=>{Ye(n,n=>{let a=n.map(r),s=o.latest===void 0;o.latest=a,s?i(a):e.setQueryData(t,a)},r=>{s.get(n)===o&&s.delete(n),o.latest===void 0?a(r):e.invalidateQueries({queryKey:t})})}),o.ready}}function ln(){let e=_();return v({queryKey:B.orders,queryFn:cn(e,B.orders,E.orders,en)})}function un(){let e=_();return v({queryKey:B.customers,queryFn:cn(e,B.customers,E.customers,e=>e)})}function dn(){return v({queryKey:B.ingredients,queryFn:async()=>(await T(E.ingredients)).map(mt)})}function fn(){return v({queryKey:B.bundles,queryFn:async()=>(await T(E.bundles)).map(_t)})}function pn(){return v({queryKey:B.cakes,queryFn:async()=>(await T(E.cakes)).map(vt)})}function mn(){return v({queryKey:B.config,queryFn:async()=>({...D,...(await T(E.config))[0]})})}function hn(){return v({queryKey:B.sizes,queryFn:async()=>(await T(E.sizes)).map(Mt)})}var gn=[];function _n(){let e=dn(),t=fn(),n=pn(),r=hn(),i=mn(),a=e.data??gn,o=t.data??gn,s=n.data??gn,c=(0,x.useMemo)(()=>F(a),[a]),l=(0,x.useMemo)(()=>I(o,c),[o,c]),u=(0,x.useMemo)(()=>F(l),[l]),d=(0,x.useMemo)(()=>L(s,c,u),[s,c,u]),f=i.data??D,p=r.data??gn,m=p.length===0,h=(0,x.useMemo)(()=>m?jt(f):[...p].sort((e,t)=>e.name.localeCompare(t.name,`pt-BR`,{numeric:!0})),[m,p,f]);return{ingredients:a,bundles:l,cakes:d,ingredientsById:c,bundlesById:u,sizes:h,sizesById:(0,x.useMemo)(()=>F(h),[h]),isLegacySizes:m,config:f,isLoading:e.isPending||t.isPending||n.isPending||r.isPending||i.isPending,error:e.error??t.error??n.error??r.error??i.error}}function vn(e,t){let n=_(),r=()=>n.invalidateQueries({queryKey:t}),i=u({mutationFn:async({id:t,data:n})=>t?(await Qe(e,t,n),t):Ze(e,n),onSuccess:r}),a=u({mutationFn:({id:t,data:n})=>Qe(e,t,n),onSuccess:r}),o=u({mutationFn:t=>$e(e,t),onSuccess:r});return{save:i,patch:a,remove:o,isBusy:i.isPending||a.isPending||o.isPending}}var yn=(0,x.createContext)(void 0);function bn(){let e=(0,x.useContext)(yn);if(!e)throw Error(`useToastContext must be used within a ToastProvider`);return e}var xn=m.div`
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
  animation: ${Ee} ${e=>e.theme.animations.duration.normal} ${e=>e.theme.animations.easing.easeOut};
  backdrop-filter: blur(4px);
`,Sn={xxs:`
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
  `},Cn=m.div`
  background: ${e=>e.theme.colors.surface};
  border-radius: ${e=>e.theme.spacing.sm};
  box-shadow: ${e=>e.theme.shadows.xl};
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  animation: ${De} ${e=>e.theme.animations.duration.normal} ${e=>e.theme.animations.easing.easeOut};
  
  ${e=>Sn[e.$size]}
  ${e=>e.$minHeight&&`min-height: ${e.$minHeight};`}

  /* Mobile: full-screen */
  ${e=>e.theme.mediaQueries.maxMobile} {
    width: 100%;
    max-width: none;
    max-height: 100vh;
    border-radius: 0;
    animation: ${Oe} 0.3s ease-out;
  }
`,wn=m.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: ${e=>e.theme.spacing.md};
  border-bottom: 1px solid ${e=>e.theme.colors.divider};

  ${e=>e.theme.mediaQueries.maxMobile} {
    padding: ${e=>e.theme.spacing.sm};
  }
`,Tn=m.h2`
  margin: 0;
  font-size: ${e=>e.theme.typography.fontSize.xl};
  font-weight: ${e=>e.theme.typography.fontWeight.semibold};
  color: ${e=>e.theme.colors.textPrimary};
`,En=m.button`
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
`,Dn=m.div`
  padding: ${e=>e.theme.spacing.md};
  overflow-y: auto;
  flex: 1;
  min-height: 0; /* Important for flex scrolling */

  ${e=>e.theme.mediaQueries.maxMobile} {
    padding: ${e=>e.theme.spacing.sm};
  }
`,On=m.div`
  padding: ${e=>e.theme.spacing.md};
  border-top: 1px solid ${e=>e.theme.colors.divider};
  background: ${e=>e.theme.colors.surface};
  border-bottom-left-radius: ${e=>e.theme.spacing.sm};
  border-bottom-right-radius: ${e=>e.theme.spacing.sm};

  ${e=>e.theme.mediaQueries.maxMobile} {
    padding: ${e=>e.theme.spacing.sm};
  }
`,kn=`a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])`,V=[],An=e=>V[V.length-1]?.id===e;function jn(e,t){let n=V.findIndex(e=>!!t&&!!e.element&&t.contains(e.element));V.splice(n===-1?V.length:n,0,{id:e,element:t})}function Mn({isOpen:e,onClose:t,title:n,children:r,footer:i,size:a=`medium`,minHeight:o}){let s=(0,x.useRef)(null),c=(0,x.useId)();(0,x.useEffect)(()=>{if(!e)return;let t=document.activeElement,n=s.current;jn(c,n),document.body.style.overflow=`hidden`;let r=()=>Array.from(n?.querySelectorAll(kn)??[]);An(c)&&(r().find(e=>!e.matches(`[aria-label='Fechar']`))??n)?.focus();let i=e=>{if(e.key!==`Tab`||!n||!An(c))return;let t=r();if(t.length===0){e.preventDefault();return}let i=t[0],a=t[t.length-1];e.shiftKey&&(document.activeElement===i||!n.contains(document.activeElement))?(e.preventDefault(),a.focus()):e.shiftKey||document.activeElement!==a&&n.contains(document.activeElement)||(e.preventDefault(),i.focus())};return document.addEventListener(`keydown`,i),()=>{document.removeEventListener(`keydown`,i);let e=V.findIndex(e=>e.id===c);e>=0&&V.splice(e,1),V.length===0&&(document.body.style.overflow=``),t?.isConnected&&t.focus()}},[e,c]),(0,x.useEffect)(()=>{let n=n=>{n.key===`Escape`&&e&&An(c)&&t()};return document.addEventListener(`keydown`,n),()=>document.removeEventListener(`keydown`,n)},[e,t,c]);let l=(0,x.useRef)(!1);return e?(0,C.jsx)(xn,{onMouseDown:e=>{l.current=e.target===e.currentTarget},onMouseUp:e=>{e.target!==e.currentTarget&&(l.current=!1)},onClick:e=>{l.current&&e.target===e.currentTarget&&t(),l.current=!1},children:(0,C.jsxs)(Cn,{ref:s,role:`dialog`,"aria-modal":`true`,"aria-labelledby":n?c:void 0,tabIndex:-1,$size:a,$minHeight:o,onClick:e=>e.stopPropagation(),children:[n&&(0,C.jsxs)(wn,{children:[(0,C.jsx)(Tn,{id:c,children:n}),(0,C.jsx)(En,{onClick:t,"aria-label":`Fechar`,children:`×`})]}),(0,C.jsx)(Dn,{children:r}),i&&(0,C.jsx)(On,{children:i})]})}):null}var Nn=m.div`
  display: flex;
  flex-direction: ${e=>e.horizontal?`row`:`column`};
  flex-wrap: ${e=>e.horizontal?`wrap`:`nowrap`};
  gap: ${e=>e.horizontal?e.theme.spacing.md:e.theme.spacing.xs};
  align-items: ${e=>e.horizontal?`center`:`flex-start`};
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
`;Nn.defaultProps={horizontal:!1};var Pn=m.label`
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
`;var H=m.small`
  display: block;
  font-family: ${e=>e.theme.typography.fontFamily.sans};
  font-size: ${e=>e.theme.typography.fontSize.xs};
  color: ${e=>e.theme.colors.textTertiary};
  margin-top: ${e=>e.theme.spacing.xs};
`,Fn={left:`flex-start`,center:`center`,right:`flex-end`,between:`space-between`},In=m.div`
  display: flex;
  align-items: center;
  justify-content: ${e=>Fn[e.align||`right`]};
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
`;In.defaultProps={align:`right`,noDivider:!1};var Ln={small:y`
    padding: ${e=>e.theme.spacing.xs} ${e=>e.theme.spacing.sm};
    font-size: ${e=>e.theme.typography.fontSize.sm};
    min-height: 32px;
  `,medium:y`
    padding: ${e=>e.theme.spacing.sm} ${e=>e.theme.spacing.md};
    font-size: ${e=>e.theme.typography.fontSize.base};
    min-height: 40px;
  `,large:y`
    padding: ${e=>e.theme.spacing.md} ${e=>e.theme.spacing.lg};
    font-size: ${e=>e.theme.typography.fontSize.lg};
    min-height: 48px;
  `},Rn=m.input`
  /* Reset */
  display: block;
  width: ${e=>e.fullWidth?`100%`:`auto`};
  font-family: ${e=>e.theme.typography.fontFamily.sans};
  font-weight: ${e=>e.theme.typography.fontWeight.normal};
  border-radius: ${e=>e.theme.spacing.xs};
  transition: ${e=>e.theme.animations.transitions.default};
  
  /* Size */
  ${e=>Ln[e.inputSize||`medium`]}
  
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
  ${e=>e.error&&y`
    border-color: ${e=>e.theme.colors.error};

    &:focus {
      border-color: ${e=>e.theme.colors.error};
      box-shadow: 0 0 0 3px ${e=>e.theme.colors.errorFocus};
    }
  `}

  /* Success state */
  ${e=>e.success&&y`
    border-color: ${e=>e.theme.colors.success};

    &:focus {
      border-color: ${e=>e.theme.colors.success};
      box-shadow: 0 0 0 3px ${e=>e.theme.colors.successFocus};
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
`;Rn.defaultProps={variant:`default`,inputSize:`medium`,type:`text`};var zn=m.select`
  /* Reset */
  display: block;
  width: ${e=>e.fullWidth?`100%`:`auto`};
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
`;zn.defaultProps={fullWidth:!1};function Bn(e){return Array.isArray(e)?`[${e.map(Bn).join(`,`)}]`:e&&typeof e==`object`?`{${Object.keys(e).filter(t=>e[t]!==void 0).sort().map(t=>`${JSON.stringify(t)}:${Bn(e[t])}`).join(`,`)}}`:JSON.stringify(e)}function Vn(e){let{id:t,...n}=e;return n}function Hn(e){let t=new Map;for(let n of e)t.set(n,(t.get(n)??0)+1);let n,r=0;for(let[e,i]of t)i>r&&(n=e,r=i);return n}function Un(e,t){return[...P(e.ingredients),...(Array.isArray(e.bundles)?e.bundles:[]).flatMap(e=>P(e?.ingredientQuantities))].reduce((e,n)=>{let r=t.get(n.ingredientId);return r?e+k(r,n.quantity):e},0)}function Wn(e){let t=[],n=[],r=(e,n,r)=>{if(n.id&&Bn(Vn(n))!==Bn(r)){let i=typeof r.name==`string`?r.name:n.name??n.id;t.push({collection:e,id:n.id,name:i,data:r})}},i=(e.sizes??[]).map(Mt);if(i.length===0){i=jt(e.config??D);for(let e of i)t.push({collection:E.sizes,id:e.id,name:e.name,data:Nt(e)})}else(e.sizes??[]).forEach((e,t)=>r(E.sizes,e,Nt(i[t])));let a=new Set(i.map(e=>e.id)),o=e.ingredients.map(mt);o.forEach((t,i)=>{pt(t.unit)||n.push(`Ingrediente ${t.name}: unidade inválida (${String(t.unit)}).`),r(E.ingredients,e.ingredients[i],yt(t))});let s=F(o),c=e=>s.get(e)?.name??`ingrediente removido (${e})`,l=new Map;for(let t of e.cakes)if(Array.isArray(t.bundles))for(let e of t.bundles){let t=M(e?.id)??M(e?.bundleId);if(!t||!(`ingredientQuantities`in(e??{})))continue;let n=l.get(t)??new Map;for(let t of P(e.ingredientQuantities))t.quantity>0&&n.set(t.ingredientId,[...n.get(t.ingredientId)??[],t.quantity]);l.set(t,n)}let u=e.bundles.map(e=>{let t=_t(e);if(ht(e)){let e=l.get(t.id)??new Map;t.ingredients=t.ingredients.map(t=>({ingredientId:t.ingredientId,quantity:Hn(e.get(t.ingredientId)??[])??0}))}for(let e of t.ingredients)s.has(e.ingredientId)?e.quantity>0||n.push(`Conjunto ${t.name}: nenhum bolo tem quantidade para ${c(e.ingredientId)}. Preencha a receita.`):n.push(`Conjunto ${t.name}: usa um ingrediente que foi removido (${e.ingredientId}).`);return r(E.bundles,e,bt(t)),t}),d=F(u),f=e.cakes.map(e=>{let t=vt(e);return a.has(t.frame)||n.push(`Bolo ${t.name}: tamanho inválido (${String(t.frame)}).`),t.bundles=(t.bundles??[]).flatMap(r=>{let i=d.get(r.id);if(!i)return n.push(`Bolo ${t.name}: usa um conjunto que foi removido. A referência será retirada.`),[];let a=new Map(i.ingredients.map(e=>[e.ingredientId,e.quantity]));if(gt(e)){let e=new Set(r.quantityOverrides.map(e=>e.ingredientId));for(let r of i.ingredients)!e.has(r.ingredientId)&&r.quantity>0&&n.push(`Bolo ${t.name}: ${i.name} não tinha quantidade de ${c(r.ingredientId)}; passa a usar a receita.`)}let o=r.quantityOverrides.filter(e=>a.has(e.ingredientId)?e.quantity!==a.get(e.ingredientId):(n.push(`Bolo ${t.name}: ${c(e.ingredientId)} não faz mais parte de ${i.name} e deixa de ser cobrado.`),!1));return[{id:r.id,quantityOverrides:o}]}),r(E.cakes,e,xt(t)),t}),p=L(f,s,F(I(u,s))),m=F(I(e.bundles.map(_t),s));return{updates:t,warnings:n,costChanges:e.cakes.flatMap((e,t)=>{let n=gt(e)?Un(e,s):rt(L([vt(e)],s,m)[0]),r=rt(p[t]);return Math.abs(n-r)>.005?[{cakeName:f[t].name,before:n,after:r}]:[]})}}var Gn=m.section`
  margin-top: ${e=>e.theme.spacing.lg};
  padding-top: ${e=>e.theme.spacing.md};
  border-top: 1px solid ${e=>e.theme.colors.border};
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.spacing.sm};
`,Kn=m.ul`
  max-height: 160px;
  overflow-y: auto;
  margin: 0;
  padding-left: ${e=>e.theme.spacing.lg};
  font-size: ${e=>e.theme.typography.fontSize.sm};
  color: ${e=>e.theme.colors.textPrimary};
`,qn=m.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.spacing.sm};
`,Jn=[[`ingredients`,E.ingredients],[`bundles`,E.bundles],[`cakes`,E.cakes],[`sizes`,E.sizes],[`config`,E.config],[`orders`,E.orders],[`customers`,E.customers]];function Yn(){let[e,t]=(0,x.useState)(null),[n,r]=(0,x.useState)(!1),[i,a]=(0,x.useState)(!1),[o,s]=(0,x.useState)(!1),c=bn(),l=_();async function u(){s(!0);try{let[e,n,r,i,o]=await Promise.all([T(E.ingredients),T(E.bundles),T(E.cakes),T(E.sizes),T(E.config)]),s={ingredients:e,bundles:n,cakes:r,sizes:i,config:o[0]??null};t(Wn(s)),a(!1)}catch(e){console.error(e),c.error(`Erro ao verificar os dados.`)}finally{s(!1)}}async function d(){s(!0);try{let e=await Promise.all(Jn.map(async([e,t])=>[e,await T(t)])),t=Object.fromEntries(e);t.config=t.config[0]??null;let n=JSON.stringify({exportedAt:new Date().toISOString(),...t},null,2);j.downloadTextFile(`backup-calculadora-deleite-${Vt(new Date)}.json`,n,`application/json`),r(!0)}catch(e){console.error(e),c.error(`Erro ao gerar o backup.`)}finally{s(!1)}}async function f(){if(e){s(!0);try{await et(e.updates),await l.invalidateQueries(),c.success(`${e.updates.length} documento(s) migrado(s) com sucesso!`),r(!1),await u()}catch(e){console.error(e),c.error(`Erro durante a migração. Os dados já gravados estão corretos; verifique e rode de novo.`),s(!1)}}}let p=t=>e?.updates.filter(e=>e.collection===t).length??0;return(0,C.jsxs)(Gn,{children:[(0,C.jsx)(`strong`,{children:`Manutenção de dados`}),(0,C.jsx)(H,{children:`Backup: baixa um arquivo JSON com todos os dados (ingredientes, conjuntos, bolos, tamanhos, configurações, vendas e clientes). Guarde-o fora do computador de vez em quando.`}),(0,C.jsx)(qn,{children:(0,C.jsx)(S,{type:`button`,variant:`secondary`,onClick:()=>void d(),disabled:o,children:`Baixar backup completo (JSON)`})}),(0,C.jsx)(H,{children:`Converte os dados antigos para o formato atual: cada conjunto passa a ter a receita-base (quantidade mais usada pelos bolos), cada bolo guarda só as quantidades ajustadas e os aros 15/25/35 viram tamanhos cadastrados (com as embalagens atuais).`}),(0,C.jsx)(qn,{children:(0,C.jsx)(S,{type:`button`,variant:`secondary`,onClick:u,disabled:o,children:e?`Verificar de novo`:`Verificar dados`})}),e&&e.updates.length===0&&(0,C.jsx)(H,{children:`✅ Os dados já estão no formato atual. Nada a migrar.`}),e&&e.updates.length>0&&(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)(H,{children:[e.updates.length,` documento(s) para atualizar: `,p(E.ingredients),` ingrediente(s),`,` `,p(E.bundles),` conjunto(s), `,p(E.cakes),` bolo(s), `,p(E.sizes),` tamanho(s).`]}),e.costChanges.length>0?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(`strong`,{children:`⚠ Custos que vão mudar (dados inconsistentes hoje):`}),(0,C.jsx)(Kn,{children:e.costChanges.map((e,t)=>(0,C.jsxs)(`li`,{children:[e.cakeName,`: R$ `,O(e.before),` → R$ `,O(e.after)]},t))})]}):(0,C.jsx)(H,{children:`O custo de todos os bolos continua o mesmo.`}),e.warnings.length>0&&(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)(`strong`,{children:[`Avisos (`,e.warnings.length,`):`]}),(0,C.jsx)(Kn,{children:e.warnings.map((e,t)=>(0,C.jsx)(`li`,{children:e},t))})]}),(0,C.jsxs)(qn,{children:[(0,C.jsx)(S,{type:`button`,variant:`secondary`,onClick:()=>void d(),disabled:o,children:`1. Baixar backup (JSON)`}),i?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(S,{type:`button`,variant:`danger`,onClick:f,disabled:o,children:o?`Migrando...`:`Confirmar migração`}),(0,C.jsx)(S,{type:`button`,variant:`secondary`,onClick:()=>a(!1),disabled:o,children:`Cancelar`})]}):(0,C.jsxs)(S,{type:`button`,variant:`primary`,onClick:()=>a(!0),disabled:!n||o,title:n?void 0:`Baixe o backup antes de migrar`,children:[`2. Migrar `,e.updates.length,` documento(s)`]})]})]})]})}var Xn=[{field:`conversionRate`,label:`Custo sobre o preço / CMV (%)`,placeholder:`Ex: 33,33`,help:`Quanto do preço de venda é custo. Ex.: 33,33 → preço = custo × 3 (100 = sem margem).`},{field:`ifoodTax`,label:`Taxa do iFood (%)`,placeholder:`Ex: 27`,help:`Comissão da plataforma sobre o preço final. O preço é ajustado para você receber o valor praticado.`},{field:`slicePackagingPrice`,label:`Embalagem fatia (R$)`,placeholder:`Ex: 1,50`,help:`Embalagens dos bolos inteiros ficam em Tamanhos.`},{field:`laborCostPerHour`,label:`Mão de obra (R$/hora)`,placeholder:`Ex: 25`,help:`Multiplicado pelo tempo de preparo de cada bolo. 0 = não considerar.`},{field:`overheadPercentage`,label:`Gás/energia (% dos ingredientes)`,placeholder:`Ex: 10`},{field:`wastePercentage`,label:`Perdas (% dos ingredientes)`,placeholder:`Ex: 5`},{field:`priceStaleDays`,label:`Preço desatualizado após (dias)`,placeholder:`Ex: 90`}];function Zn(e){return e===void 0?``:String(e).replace(`.`,`,`)}function Qn({isOpen:e,onClose:t}){let[n,r]=(0,x.useState)(D),[i,a]=(0,x.useState)(null),[o,s]=(0,x.useState)(!1),c=(0,x.useRef)(!1),l=bn(),u=_(),{data:d}=mn(),f=e?d??null:null,[p,m]=(0,x.useState)(null);if(f!==p&&(m(f),f)){let e={...D,...f};r(e),a({...Object.fromEntries(Xn.map(({field:t})=>[t,Zn(e[t])])),roundingStrategy:e.roundingStrategy})}async function h(){if(!i||c.current)return;let e={...n,roundingStrategy:i.roundingStrategy},r=[];for(let{field:t,label:n}of Xn){let a=j.parseDecimal(i[t]||`0`);Number.isNaN(a)?r.push(`${n}: valor inválido.`):e[t]=a}let a=r.length>0?r:st(e);if(a.length>0)a.forEach(e=>l.error(e));else{c.current=!0,s(!0);try{let{id:t,...r}=e;n.id?await Qe(E.config,n.id,r):await Ze(E.config,r),await u.invalidateQueries({queryKey:B.config})}catch(e){console.error(e),l.error(`Erro ao salvar as configurações.`);return}finally{c.current=!1,s(!1)}l.success(`Configurações salvas com sucesso!`),t()}}let g=i?ut(j.parseDecimal(i.conversionRate||`0`)):0;return(0,C.jsxs)(Mn,{isOpen:e,onClose:t,title:`⚙️ Configurações`,size:`medium`,children:[i&&(0,C.jsxs)(`form`,{onSubmit:e=>{e.preventDefault(),h()},children:[Xn.map(({field:e,label:t,placeholder:n,help:r})=>(0,C.jsxs)(Nn,{horizontal:!0,children:[(0,C.jsx)(Pn,{htmlFor:`config-${e}`,children:t}),(0,C.jsx)(Rn,{type:`text`,id:`config-${e}`,value:i[e],onChange:t=>a({...i,[e]:t.target.value}),placeholder:n}),r&&(0,C.jsx)(H,{children:r}),e===`conversionRate`&&g>0&&Number.isFinite(g)&&(0,C.jsxs)(H,{children:[`Equivale a multiplicar o custo por `,g.toFixed(2).replace(`.`,`,`),`.`]})]},e)),(0,C.jsxs)(Nn,{horizontal:!0,children:[(0,C.jsx)(Pn,{htmlFor:`rounding-strategy`,children:`Estratégia de arredondamento`}),(0,C.jsxs)(zn,{id:`rounding-strategy`,value:i.roundingStrategy,onChange:e=>a({...i,roundingStrategy:e.target.value}),children:[(0,C.jsx)(`option`,{value:`none`,children:`Nenhum`}),(0,C.jsx)(`option`,{value:`to_90`,children:`Próximo ,90`}),(0,C.jsx)(`option`,{value:`to_50`,children:`Próximo ,50`}),(0,C.jsx)(`option`,{value:`to_integer`,children:`Próximo inteiro`})]}),(0,C.jsx)(H,{children:`Os preços finais são sempre arredondados para cima`})]}),(0,C.jsx)(H,{children:`Custos indiretos entram no custo antes da margem. Se o seu CMV atual já cobre esses custos (ex.: ×3), aumente o CMV (reduzindo o multiplicador) ao lançá-los aqui, para não cobrar duas vezes.`}),(0,C.jsxs)(In,{children:[(0,C.jsx)(S,{type:`button`,onClick:t,variant:`secondary`,children:`Cancelar`}),(0,C.jsx)(S,{type:`submit`,variant:`primary`,disabled:o,children:o?`Salvando...`:`Salvar Configurações`})]})]}),(0,C.jsx)(Yn,{})]})}var $n=(0,x.createContext)(void 0);function er(){let e=(0,x.useContext)($n);if(!e)throw Error(`useTheme must be used within ThemeProvider`);return e}var tr=m.button`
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
`;function nr(){let{themeMode:e,toggleTheme:t}=er();return(0,C.jsx)(tr,{onClick:t,"aria-label":`Alternar para modo ${e===`light`?`escuro`:`claro`}`,title:`Modo ${e===`light`?`escuro`:`claro`}`,children:e===`light`?(0,C.jsx)(ne,{}):(0,C.jsx)(ee,{})})}function rr(){let[e,t]=(0,x.useState)(!1),n=(0,x.useCallback)(()=>t(!0),[]),r=(0,x.useCallback)(()=>t(!1),[]),i=(0,x.useCallback)(()=>t(e=>!e),[]);return(0,x.useMemo)(()=>({isOpen:e,open:n,close:r,toggle:i}),[e,n,r,i])}var ir=m.nav`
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
`,ar=m.div`
  display: flex;
  align-items: center;
  gap: ${e=>e.theme.spacing.sm};
  position: absolute;
  right: ${e=>e.theme.spacing.xl};

  ${e=>e.theme.mediaQueries.maxMobile} {
    position: static;
    margin-top: ${e=>e.theme.spacing.sm};
  }
`,or=m.button`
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
`,sr=m.div`
  position: relative;
  display: inline-block;
`,cr=m.div`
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

  ${sr}:hover & {
    display: flex;
  }

  a {
    text-decoration: none;
    display: block;
  }

  a + a {
    margin-top: 4px;
  }
`;function lr(){let{signOut:e}=Te(),t=r(),n=rr();return(0,C.jsxs)(ir,{children:[(0,C.jsxs)(sr,{children:[(0,C.jsx)(S,{variant:`ghost`,className:t.pathname===`/`||t.pathname===`/calculadora`?`active`:``,children:`Dashboard`}),(0,C.jsxs)(cr,{children:[(0,C.jsx)(i,{to:`/`,children:(0,C.jsx)(S,{variant:`ghost`,className:t.pathname===`/`?`active`:``,children:`Visão Geral`})}),(0,C.jsx)(i,{to:`/calculadora`,children:(0,C.jsx)(S,{variant:`ghost`,className:t.pathname===`/calculadora`?`active`:``,children:`Calculadora`})})]})]}),(0,C.jsx)(i,{to:`/ingredientes`,children:(0,C.jsx)(S,{variant:`ghost`,className:t.pathname===`/ingredientes`?`active`:``,children:`Ingredientes`})}),(0,C.jsx)(i,{to:`/conjuntos`,children:(0,C.jsx)(S,{variant:`ghost`,className:t.pathname===`/conjuntos`?`active`:``,children:`Conjuntos`})}),(0,C.jsx)(i,{to:`/bolos`,children:(0,C.jsx)(S,{variant:`ghost`,className:t.pathname===`/bolos`?`active`:``,children:`Bolos`})}),(0,C.jsx)(i,{to:`/vendas`,children:(0,C.jsx)(S,{variant:`ghost`,className:t.pathname===`/vendas`?`active`:``,children:`Vendas`})}),(0,C.jsx)(i,{to:`/clientes`,children:(0,C.jsx)(S,{variant:`ghost`,className:t.pathname===`/clientes`?`active`:``,children:`Clientes`})}),(0,C.jsx)(i,{to:`/tamanhos`,children:(0,C.jsx)(S,{variant:`ghost`,className:t.pathname===`/tamanhos`?`active`:``,children:`Tamanhos`})}),(0,C.jsxs)(ar,{children:[(0,C.jsx)(nr,{}),(0,C.jsx)(or,{onClick:n.open,"aria-label":`Configuração`,title:`Configuração`,children:(0,C.jsx)(re,{size:32})}),(0,C.jsx)(or,{onClick:()=>e(!0),"aria-label":`Sair`,title:`Sair`,children:(0,C.jsx)(d,{size:24})})]}),(0,C.jsx)(Qn,{isOpen:n.isOpen,onClose:n.close})]})}var ur=p`
  0% { transform: scale(0.8); opacity: 0; }
  100% { transform: scale(1); opacity: 1; }
`,dr=p`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`,fr=m.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  animation: ${ur} ${e=>e.theme.animations.duration.slow} ${e=>e.theme.animations.easing.easeOut};
`,pr=m.circle`
  stroke: ${e=>e.theme.colors.textPrimary};
  stroke-width: 6;
  fill: none;
  opacity: 0.3;
  transform-origin: center;
  animation: ${dr} 3s linear infinite;
`,mr=m.circle`
  fill: ${e=>e.theme.colors.primary};
  transform-origin: center;
  animation: ${dr} 1s linear infinite;
`;function hr(){return(0,C.jsx)(fr,{children:(0,C.jsxs)(`svg`,{width:`100`,height:`100`,viewBox:`0 0 100 100`,xmlns:`http://www.w3.org/2000/svg`,children:[(0,C.jsx)(pr,{cx:`50`,cy:`50`,r:`45`}),(0,C.jsx)(mr,{cx:`50`,cy:`5`,r:`7`,children:(0,C.jsx)(`animateTransform`,{attributeName:`transform`,attributeType:`XML`,type:`rotate`,from:`0 50 50`,to:`360 50 50`,dur:`1s`,repeatCount:`indefinite`})})]})})}var gr=m.button`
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
`,_r=m.svg`
  margin-right: ${e=>e.theme.spacing.sm};
  flex-shrink: 0;
`,vr=m.span`
  display: inline;
`,yr=m.span`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
`;function br(e){return(0,C.jsxs)(gr,{onClick:e.handleClick,children:[(0,C.jsxs)(_r,{version:`1.1`,xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 48 48`,width:24,height:24,xmlnsXlink:`http://www.w3.org/1999/xlink`,children:[(0,C.jsx)(`path`,{fill:`#EA4335`,d:`M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z`}),(0,C.jsx)(`path`,{fill:`#4285F4`,d:`M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z`}),(0,C.jsx)(`path`,{fill:`#FBBC05`,d:`M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z`}),(0,C.jsx)(`path`,{fill:`#34A853`,d:`M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z`}),(0,C.jsx)(`path`,{fill:`none`,d:`M0 0h48v48H0z`})]}),(0,C.jsx)(vr,{children:`Entrar com Google`}),(0,C.jsx)(yr,{children:`Entrar com Google`})]})}function xr(){let[e,t]=(0,x.useState)([]),n=(0,x.useCallback)(e=>{t(t=>t.filter(t=>t.id!==e))},[]),r=(0,x.useCallback)((e,n)=>{let r={id:Date.now()+Math.random(),message:e,type:n};t(e=>[...e,r])},[]);return{toasts:e,remove:n,success:(0,x.useCallback)(e=>{r(e,`success`)},[r]),error:(0,x.useCallback)(e=>{r(e,`error`)},[r]),info:(0,x.useCallback)(e=>{r(e,`info`)},[r])}}var Sr=m.div`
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
`,Cr={success:y`
    border-left: 4px solid ${e=>e.theme.colors.success};

    & > span:first-child {
      background-color: ${e=>e.theme.colors.success};
    }
  `,error:y`
    border-left: 4px solid ${e=>e.theme.colors.error};

    & > span:first-child {
      background-color: ${e=>e.theme.colors.error};
    }
  `,info:y`
    border-left: 4px solid ${e=>e.theme.colors.info};

    & > span:first-child {
      background-color: ${e=>e.theme.colors.info};
    }
  `},wr=m.div`
  display: flex;
  align-items: center;
  gap: ${e=>e.theme.spacing.sm};
  padding: ${e=>e.theme.spacing.md};
  border-radius: ${e=>e.theme.spacing.sm};
  box-shadow: ${e=>e.theme.shadows.lg};
  background: ${e=>e.theme.colors.surface};
  animation: ${ke} 0.3s ease-out;
  min-width: 300px;

  ${e=>Cr[e.$variant]}

  /* Mobile: slide from bottom */
  ${e=>e.theme.mediaQueries.maxMobile} {
    min-width: auto;
    animation: ${Ae} 0.3s ease-out;
  }
`,Tr=m.span`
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
`,Er=m.span`
  flex: 1;
  font-size: ${e=>e.theme.typography.fontSize.sm};
  color: ${e=>e.theme.colors.textPrimary};
`,Dr=m.button`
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
`;function Or({id:e,message:t,type:n,onClose:r,duration:i}){let a=i||(n===`error`?5e3:3e3);return(0,x.useEffect)(()=>{let t=setTimeout(()=>{r(e)},a);return()=>clearTimeout(t)},[e,a,r]),(0,C.jsxs)(wr,{$variant:n,role:n===`error`?`alert`:`status`,children:[(0,C.jsx)(Tr,{"aria-hidden":!0,children:{success:`✓`,error:`✕`,info:`ℹ`}[n]}),(0,C.jsx)(Er,{children:t}),(0,C.jsx)(Dr,{onClick:()=>r(e),"aria-label":`Fechar`,children:`×`})]})}function kr({toasts:e,onClose:t}){return(0,C.jsx)(Sr,{role:`region`,"aria-label":`Notificações`,children:e.map(e=>(0,C.jsx)(Or,{...e,onClose:t},e.id))})}function Ar({children:e}){let t=xr(),{success:n,error:r,info:i}=t,a=(0,x.useMemo)(()=>({success:n,error:r,info:i}),[n,r,i]);return(0,C.jsxs)(yn.Provider,{value:a,children:[e,(0,C.jsx)(kr,{toasts:t.toasts,onClose:t.remove})]})}var jr=m.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.spacing.lg};
`,Mr=m.p`
  color: ${e=>e.theme.colors.textSecondary};
  font-size: ${e=>e.theme.typography.fontSize.base};
  line-height: ${e=>e.theme.typography.lineHeight.relaxed};
  margin: 0;
`,Nr=m.div`
  display: flex;
  gap: ${e=>e.theme.spacing.sm};
  justify-content: flex-end;
  padding-top: ${e=>e.theme.spacing.lg};
  border-top: 1px solid ${e=>e.theme.colors.divider};

  /* Mobile: stack vertically */
  ${e=>e.theme.mediaQueries.maxMobile} {
    flex-direction: column-reverse;
  }
`,Pr={info:y`
    background-color: ${e=>e.theme.colors.info};

    &:hover:not(:disabled) {
      background-color: ${e=>e.theme.colors.infoDark};
    }
  `,warning:y`
    background-color: ${e=>e.theme.colors.warning};

    &:hover:not(:disabled) {
      background-color: ${e=>e.theme.colors.warningDark};
    }
  `,danger:y`
    background-color: ${e=>e.theme.colors.error};

    &:hover:not(:disabled) {
      background-color: ${e=>e.theme.colors.errorDark};
    }
  `},Fr=m.button`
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
`,Ir=m.button`
  padding: ${e=>e.theme.spacing.sm} ${e=>e.theme.spacing.md};
  border-radius: ${e=>e.theme.spacing.xs};
  font-size: ${e=>e.theme.typography.fontSize.sm};
  font-weight: ${e=>e.theme.typography.fontWeight.medium};
  font-family: ${e=>e.theme.typography.fontFamily.sans};
  cursor: pointer;
  transition: ${e=>e.theme.animations.transitions.default};
  border: none;
  color: ${e=>e.theme.colors.surface};

  ${e=>Pr[e.$variant]}

  &:focus-visible {
    outline: ${e=>e.theme.spacing.xxs} solid ${e=>e.theme.colors.primary};
    outline-offset: ${e=>e.theme.spacing.xxs};
  }

  /* Mobile: full width */
  ${e=>e.theme.mediaQueries.maxMobile} {
    width: 100%;
    padding: ${e=>e.theme.spacing.sm};
  }
`;function Lr({isOpen:e,title:t,message:n,confirmText:r=`Confirmar`,cancelText:i=`Cancelar`,onConfirm:a,onCancel:o,variant:s=`info`}){return(0,C.jsx)(Mn,{isOpen:e,onClose:o,title:t,size:`small`,children:(0,C.jsxs)(jr,{children:[(0,C.jsx)(Mr,{children:n}),(0,C.jsxs)(Nr,{children:[(0,C.jsx)(Fr,{onClick:o,children:i}),(0,C.jsx)(Ir,{$variant:s,onClick:async()=>{await a()},children:r})]})]})})}function Rr(e){let t=e?.email?.toLowerCase()??null,n=v({queryKey:[`allowedUsers`,t],queryFn:async()=>{try{return await Xe(E.allowedUsers,t)!==null}catch(e){if(e.code===`permission-denied`)return!1;throw e}},enabled:t!==null,staleTime:1/0,retry:!1});return{isAuthorized:n.data===!0,isChecking:t!==null&&n.isPending,error:n.error}}var zr=m.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  width: 100vw;
  max-width: 100vw;
  overflow-x: hidden;
`,Br=m.main`
  flex-grow: 1;
  padding: ${e=>e.theme.spacing.lg};
  width: 100%;
  max-width: 100%;
  overflow-x: hidden;

  ${e=>e.theme.mediaQueries.maxMobile} {
    padding: ${e=>e.theme.spacing.md};
  }
`,Vr=m.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  padding: ${e=>e.theme.spacing.xl};
  text-align: center;
  gap: ${e=>e.theme.spacing.lg};
`,Hr=m.h1`
  color: ${e=>e.theme.colors.textPrimary};
  font-size: ${e=>e.theme.typography.fontSize[`2xl`]};
  font-weight: ${e=>e.theme.typography.fontWeight.bold};
  margin: 0;
`,Ur=m.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: ${e=>e.theme.spacing.xl};
  text-align: center;
  gap: ${e=>e.theme.spacing.lg};
`,Wr=m.h1`
  color: ${e=>e.theme.colors.textPrimary};
  font-size: ${e=>e.theme.typography.fontSize[`2xl`]};
  font-weight: ${e=>e.theme.typography.fontWeight.bold};
  margin: 0;
`;function Gr(){let e=r(),{user:t,loading:i,signInWithGoogle:a,signOut:o,confirmLogoutModal:s,handleConfirmLogout:c}=Te(),{isAuthorized:l,isChecking:u,error:d}=Rr(t);return i||u?(0,C.jsx)(hr,{}):(0,C.jsxs)(Ar,{children:[t?l?(0,C.jsxs)(zr,{children:[(0,C.jsx)(lr,{}),(0,C.jsx)(Br,{children:(0,C.jsx)(ze,{children:(0,C.jsx)(x.Suspense,{fallback:(0,C.jsx)(hr,{}),children:(0,C.jsx)(n,{})})},e.pathname)}),(0,C.jsx)(Ue,{})]}):(0,C.jsxs)(Vr,{children:[(0,C.jsx)(Hr,{children:d?`Não foi possível verificar o seu acesso. Confira a conexão e recarregue a página.`:`Você não tem permissão para acessar esta página`}),(0,C.jsx)(S,{onClick:async()=>await o(),children:`Sair`})]}):(0,C.jsxs)(Ur,{children:[(0,C.jsx)(Wr,{children:`Faça o login para acessar esta página`}),(0,C.jsx)(br,{handleClick:async()=>{try{await a()}catch(e){console.error(e)}}})]}),(0,C.jsx)(Lr,{isOpen:s.isOpen,onCancel:s.close,onConfirm:c,title:`Confirmar Saída`,message:`Tem certeza que deseja sair?`,variant:`warning`})]})}function Kr(){return(0,C.jsx)(`div`,{children:(0,C.jsx)(n,{})})}var qr=`calculadora-deleite:chunk-reload`;function U(e){return(0,x.lazy)(async()=>{try{let t=await e();try{sessionStorage.removeItem(qr)}catch{}return{default:t}}catch(e){let t=!0;try{t=sessionStorage.getItem(qr)===`1`,t||sessionStorage.setItem(qr,`1`)}catch{}if(!t)return window.location.reload(),new Promise(()=>{});throw e}})}var W={darkChocolate:`#220b03`,caramel:`#844830`,milkChocolate:`#502516`,cream:`#e1cdb5`,offWhite:`#fafcfb`},G={50:`#F0E8DC`,100:`#e1cdb5`,300:`#C08560`,400:`#A36548`,500:`#844830`,600:`#6B3420`,700:`#502516`,900:`#220b03`},K={100:`#F5D9C8`,400:`#E08A5B`,500:`#D4713D`,600:`#B85E2F`},q={50:`#fafcfb`,100:`#F5F3F0`,200:`#e1cdb5`,300:`#D1BFA8`,400:`#B5A593`,500:`#998A7A`,600:`#6B5D51`,700:`#502516`,800:`#3A1A0E`,900:`#220b03`},J={50:`#1A0F0A`,100:`#2A1B12`,200:`#3D2618`,300:`#502516`,400:`#6B3420`,500:`#844830`,600:`#A36548`,700:`#C08560`,800:`#D5A581`,900:`#e1cdb5`},Y=(e,t)=>`rgba(${parseInt(e.slice(1,3),16)}, ${parseInt(e.slice(3,5),16)}, ${parseInt(e.slice(5,7),16)}, ${t})`,Jr={success:`#7A9D54`,successLight:`#A8C786`,successDark:`#5E7D40`,successFocus:Y(`#7A9D54`,.12),warning:`#D4A017`,warningLight:`#E5B73B`,warningDark:`#A67D0F`,error:`#C44536`,errorLight:`#D4634F`,errorDark:`#9A3428`,errorFocus:Y(`#C44536`,.12),info:`#5B8FA3`,infoLight:`#7AA8BB`,infoDark:`#46717F`},Yr={success:`#92B868`,successLight:`#A8C786`,successDark:`#7A9D54`,successFocus:Y(`#92B868`,.12),warning:`#E5B73B`,warningLight:`#F0CA66`,warningDark:`#D4A017`,error:`#D4634F`,errorLight:`#E0826F`,errorDark:`#C44536`,errorFocus:Y(`#D4634F`,.12),info:`#72A3B5`,infoLight:`#8BB5C5`,infoDark:`#5B8FA3`},Xr={background:G[50],surface:q[50],surfaceVariant:W.cream,surfaceHover:q[200],primary:G[500],primaryHover:G[400],primaryPressed:G[600],primaryLight:G[100],onPrimary:q[50],secondary:K[500],secondaryHover:K[400],secondaryPressed:K[600],secondaryLight:K[100],onSecondary:q[50],textPrimary:W.darkChocolate,textSecondary:W.milkChocolate,textTertiary:q[600],textDisabled:q[400],textOnPrimary:q[50],border:W.cream,borderLight:q[300],borderHover:q[400],divider:q[300],hover:Y(G[500],.08),pressed:Y(G[500],.12),focus:Y(G[500],.12),disabled:Y(G[500],.38),hoverOverlay:Y(q[50],.1),activeOverlay:Y(q[50],.15),...Jr},Zr={background:J[50],surface:J[100],surfaceVariant:J[200],surfaceHover:J[300],primary:G[400],primaryHover:G[300],primaryPressed:G[500],primaryLight:G[700],onPrimary:W.darkChocolate,secondary:K[400],secondaryHover:K[100],secondaryPressed:K[500],secondaryLight:K[600],onSecondary:W.darkChocolate,textPrimary:W.cream,textSecondary:J[700],textTertiary:J[600],textDisabled:J[400],textOnPrimary:W.darkChocolate,border:W.milkChocolate,borderLight:J[300],borderHover:J[400],divider:J[200],hover:Y(G[300],.08),pressed:Y(G[300],.12),focus:Y(G[300],.12),disabled:Y(G[300],.38),hoverOverlay:Y(q[50],.08),activeOverlay:Y(q[50],.12),...Yr},Qr={xxs:`2px`,xs:`4px`,sm:`8px`,md:`16px`,lg:`24px`,xl:`32px`,"2xl":`48px`,"3xl":`64px`,"4xl":`96px`},$r={sans:`'Inter', 'Segoe UI', 'Roboto', -apple-system, BlinkMacSystemFont, sans-serif`,mono:`'Roboto Mono', 'Courier New', monospace`},ei={xs:`12px`,sm:`14px`,base:`16px`,lg:`18px`,xl:`20px`,"2xl":`24px`,"3xl":`30px`,"4xl":`36px`,"5xl":`48px`},ti={normal:400,medium:500,semibold:600,bold:700},ni={tight:1.2,normal:1.5,relaxed:1.75,loose:2},ri={tight:`-0.02em`,normal:`0`,wide:`0.02em`,wider:`0.05em`},X={mobile:`0px`,tablet:`768px`,desktop:`1024px`,wide:`1440px`},ii={mobile:0,tablet:768,desktop:1024,wide:1440},ai={mobile:`@media (min-width: ${X.mobile})`,tablet:`@media (min-width: ${X.tablet})`,desktop:`@media (min-width: ${X.desktop})`,wide:`@media (min-width: ${X.wide})`,maxMobile:`@media (max-width: ${ii.tablet-1}px)`,maxTablet:`@media (max-width: ${ii.desktop-1}px)`,maxDesktop:`@media (max-width: ${ii.wide-1}px)`},oi={none:`none`,sm:`0 1px 2px rgba(34, 11, 3, 0.05)`,md:`0 4px 6px rgba(34, 11, 3, 0.07)`,lg:`0 10px 15px rgba(34, 11, 3, 0.1)`,xl:`0 20px 25px rgba(34, 11, 3, 0.15)`,"2xl":`0 25px 50px rgba(34, 11, 3, 0.2)`,inner:`inset 0 2px 4px rgba(34, 11, 3, 0.06)`},si={none:`none`,sm:`0 1px 2px rgba(0, 0, 0, 0.3)`,md:`0 4px 6px rgba(0, 0, 0, 0.4)`,lg:`0 10px 15px rgba(0, 0, 0, 0.5)`,xl:`0 20px 25px rgba(0, 0, 0, 0.6)`,"2xl":`0 25px 50px rgba(0, 0, 0, 0.7)`,inner:`inset 0 2px 4px rgba(0, 0, 0, 0.25)`},Z={fast:`150ms`,normal:`250ms`,slow:`350ms`,slower:`500ms`},Q={easeIn:`cubic-bezier(0.4, 0, 1, 1)`,easeOut:`cubic-bezier(0, 0, 0.2, 1)`,easeInOut:`cubic-bezier(0.4, 0, 0.2, 1)`,sharp:`cubic-bezier(0.4, 0, 0.6, 1)`},ci={default:`all ${Z.normal} ${Q.easeInOut}`,fast:`all ${Z.fast} ${Q.easeOut}`,slow:`all ${Z.slow} ${Q.easeInOut}`,colors:`background-color ${Z.normal} ${Q.easeInOut}, color ${Z.normal} ${Q.easeInOut}, border-color ${Z.normal} ${Q.easeInOut}`,transform:`transform ${Z.normal} ${Q.easeOut}`},li={fadeIn:`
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
  `},ui={colors:Xr,spacing:Qr,typography:{fontFamily:$r,fontSize:ei,fontWeight:ti,lineHeight:ni,letterSpacing:ri},breakpoints:X,mediaQueries:ai,shadows:oi,animations:{duration:Z,easing:Q,transitions:ci,keyframes:li},isDark:!1},di={colors:Zr,spacing:Qr,typography:{fontFamily:$r,fontSize:ei,fontWeight:ti,lineHeight:ni,letterSpacing:ri},breakpoints:X,mediaQueries:ai,shadows:si,animations:{duration:Z,easing:Q,transitions:ci,keyframes:li},isDark:!0},fi=`calculadora-deleite-theme`;function pi({children:e}){let[t,n]=(0,x.useState)(()=>{let e=null;try{e=localStorage.getItem(fi)}catch{}return e===`light`||e===`dark`?e:window.matchMedia&&window.matchMedia(`(prefers-color-scheme: dark)`).matches?`dark`:`light`}),r=t===`dark`?di:ui;return(0,x.useEffect)(()=>{try{localStorage.setItem(fi,t)}catch{}document.documentElement.setAttribute(`data-theme`,t)},[t]),(0,C.jsx)($n.Provider,{value:{theme:r,themeMode:t,toggleTheme:()=>{n(e=>e===`light`?`dark`:`light`)},setThemeMode:e=>{n(e)}},children:(0,C.jsx)(te,{theme:r,children:e})})}var mi=f`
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
    font-size: ${e=>e.theme.typography.fontSize[`4xl`]};
    
    ${e=>e.theme.mediaQueries.maxMobile} {
      font-size: ${e=>e.theme.typography.fontSize[`3xl`]};
    }
  }

  h2 {
    font-size: ${e=>e.theme.typography.fontSize[`3xl`]};
    
    ${e=>e.theme.mediaQueries.maxMobile} {
      font-size: ${e=>e.theme.typography.fontSize[`2xl`]};
    }
  }

  h3 {
    font-size: ${e=>e.theme.typography.fontSize[`2xl`]};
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
`,hi=`modulepreload`,gi=function(e){return`/calculadora-deleite/`+e},_i={},vi={},yi=function(e){return e.pathname.endsWith(`.css`)},bi=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},$=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=gi(t,n);let r=s(t),i=yi(r);return bi(_i,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?vi[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:hi,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete vi[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(vi[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},xi=U(()=>$(()=>import(`./DashboardOverview-Bii4-mg2.js`).then(e=>e.DashboardOverview),__vite__mapDeps([0,1,2,3,4,5,6]))),Si=U(()=>$(()=>import(`./DashboardCalculator-CpqstNN1.js`).then(e=>e.DashboardCalculator),__vite__mapDeps([7,1,2,4,3,8,6]))),Ci=U(()=>$(()=>import(`./Ingredients-CE6NRL6a.js`).then(e=>e.Ingredients),__vite__mapDeps([9,1,2,10,3,4,8,11,12]))),wi=U(()=>$(()=>import(`./Bundles-UQsKD4WB.js`).then(e=>e.Bundles),__vite__mapDeps([13,1,14,3,2,4,8,11,12,10]))),Ti=U(()=>$(()=>import(`./Cakes-D4cIGKfN.js`).then(e=>e.Cakes),__vite__mapDeps([15,1,14,3,2,4,11,8,12,10]))),Ei=U(()=>$(()=>import(`./Sizes-Dxx5NxO4.js`).then(e=>e.Sizes),__vite__mapDeps([16,1,2,3,4,10,8]))),Di=U(()=>$(()=>import(`./Menu-CSyotnQL.js`).then(e=>e.Menu),__vite__mapDeps([17,1,2,3,4]))),Oi=U(()=>$(()=>import(`./Sales-SvyoEYUZ.js`).then(e=>e.Sales),__vite__mapDeps([18,1,2,3,4,11,10,19,5,6,8]))),ki=U(()=>$(()=>import(`./Customers-Dns5Xt8V.js`).then(e=>e.Customers),__vite__mapDeps([20,1,2,3,4,11,10,19,5,6,8,12])));function Ai(){return(0,C.jsxs)(pi,{children:[(0,C.jsx)(mi,{}),(0,C.jsx)(s,{children:(0,C.jsx)(c,{children:(0,C.jsxs)(o,{element:(0,C.jsx)(Gr,{}),children:[(0,C.jsxs)(o,{path:`/`,element:(0,C.jsx)(Kr,{}),children:[(0,C.jsx)(o,{index:!0,element:(0,C.jsx)(xi,{})}),(0,C.jsx)(o,{path:`calculadora`,element:(0,C.jsx)(Si,{})})]}),(0,C.jsx)(o,{path:`/ingredientes`,element:(0,C.jsx)(Ci,{})}),(0,C.jsx)(o,{path:`/conjuntos`,element:(0,C.jsx)(wi,{})}),(0,C.jsx)(o,{path:`/bolos`,element:(0,C.jsx)(Ti,{})}),(0,C.jsx)(o,{path:`/tamanhos`,element:(0,C.jsx)(Ei,{})}),(0,C.jsx)(o,{path:`/cardapio`,element:(0,C.jsx)(Di,{})}),(0,C.jsx)(o,{path:`/vendas`,element:(0,C.jsx)(Oi,{})}),(0,C.jsx)(o,{path:`/clientes`,element:(0,C.jsx)(ki,{})})]})})})]})}var ji=l(),Mi=({children:e})=>{let[t,n]=(0,x.useState)(null),[r,i]=(0,x.useState)(!0),a=rr(),o=_();(0,x.useEffect)(()=>{let e=fe(Ge,e=>{n(e),i(!1)});return()=>e()},[]);let s=(0,x.useCallback)(async()=>{await qe()},[]),c=(0,x.useCallback)(async(e=!1)=>{e?a.open():(await Je(),o.clear())},[a,o]),l=(0,x.useCallback)(async()=>{await Je(),o.clear(),a.close()},[a,o]),u=(0,x.useMemo)(()=>({user:t,loading:r,signInWithGoogle:s,signOut:c,confirmLogoutModal:a,handleConfirmLogout:l}),[t,r,s,c,a,l]);return(0,C.jsx)(we.Provider,{value:u,children:e})},Ni=new h({defaultOptions:{queries:{staleTime:3e5,refetchOnWindowFocus:!1,retry:1}}});(0,ji.createRoot)(document.getElementById(`root`)).render((0,C.jsx)(x.StrictMode,{children:(0,C.jsx)(g,{client:Ni,children:(0,C.jsx)(Mi,{children:(0,C.jsx)(Ai,{})})})}));export{D as $,Xt as A,Nt as B,It as C,nn as D,Gt as E,Vt as F,I as G,Et as H,rn as I,Tt as J,L as K,Qt as L,Yt as M,Kt as N,on as O,qt as P,j as Q,Zt as R,zt as S,an as T,Dt as U,Ft as V,Ot as W,wt as X,Ct as Y,R as Z,vn as _,zn as a,ct as at,Bt as b,H as c,Re as ct,Mn as d,Fe as dt,lt as et,bn as f,Ie as ft,un as g,mn as h,er as i,st as it,tn as j,Wt as k,Pn as l,Le as lt,_n as m,Ee as mt,hr as n,O as nt,Rn as o,E as ot,B as p,S as pt,F as q,rr as r,nt as rt,In as s,et as st,Lr as t,dt as tt,Nn as u,Pe as ut,ln as v,Ht as w,Rt as x,Lt as y,Pt as z};