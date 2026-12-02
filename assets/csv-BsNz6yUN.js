function p(n,e){const o=t=>{if(typeof t=="number")return String(t).replace(".",",");const r=/^[=+\-@\t\r]/.test(t)?`'${t}`:t;return/[";\n\r]/.test(r)?`"${r.replace(/"/g,'""')}"`:r};return"\uFEFF"+[n,...e].map(t=>t.map(o).join(";")).join(`\r
`)}export{p as t};
