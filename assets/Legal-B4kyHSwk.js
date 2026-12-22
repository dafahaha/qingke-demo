import{j as p,k as v,c as n,b as e,t as i,i as r,l as k,m as _,u as m,o as l}from"./index-DqQQoTG4.js";import{_ as h}from"./_plugin-vue_export-helper-DlAUqK2U.js";const q={class:"qk-page"},g={class:"hd"},f={class:"qk-h1"},y={class:"qk-card"},x={key:0,class:"qk-legal"},b={key:1,class:"qk-caption"},w={__name:"Legal",setup(B){const u=m(),o=k(()=>u.query.doc||"eula"),s=_(""),d={eula:"最终用户许可协议（EULA）",privacy:"隐私保护指引",copyright:"版权与反盗版条款",opensource:"开源声明"};async function c(){if(s.value="",o.value==="opensource"){s.value=`开源声明

本项目不直接分发第三方源代码，所依赖的开源库（按惯例列示主要项）：

- Vue 3（MIT）
- Vite（MIT）
- SheetJS xlsx（Apache-2.0）
- javascript-obfuscator（BSD-2-Clause）
- 其余依赖见 package.json

如您认为任何依赖未按其许可证使用，请通过上线前补充的联系方式反馈。`;return}try{const a=await fetch("/legal/"+o.value+".md");s.value=await a.text()}catch(a){s.value="加载失败："+a.message}}return p(c),v(o,c),(a,t)=>(l(),n("div",q,[e("header",g,[e("button",{class:"qk-btn--ghost qk-btn",style:{width:"auto","min-height":"40px"},onClick:t[0]||(t[0]=M=>a.$router.back())},"‹ 返回"),e("div",f,i(d[o.value]||"法律条款"),1),t[1]||(t[1]=e("div",{style:{width:"60px"}},null,-1))]),e("div",y,[s.value?(l(),n("pre",x,i(s.value),1)):(l(),n("div",b,"加载中…")),t[2]||(t[2]=e("div",{class:"qk-divider qk-mt-12"},null,-1)),t[3]||(t[3]=e("div",{class:"qk-caption qk-mt-8"},[r(" 联系方式：待上线前补充（侵权投诉 / 数据删除请求 / 商务合作）。"),e("br"),r(" 本页由产品运营方发布；如条款更新会在本页公示。 ")],-1))])]))}},j=h(w,[["__scopeId","data-v-1a84e590"]]);export{j as default};
