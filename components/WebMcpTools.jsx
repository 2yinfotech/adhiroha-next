import { CONTACT, PAGE_PATH_SCHEMA, SITE, TOOL_TEXT, courseList } from "@/lib/agent-data";
import { InlineScript } from "@/components/StaticHtml";

/**
 * WebMCP: tools an in-browser AI agent can call instead of scraping the page
 * (navigator.modelContext). Read-only on purpose: an agent can look courses,
 * contact details and page text up, but nothing here books or pays.
 *
 * This is a plain inline script in <head>, not a React effect. It used to
 * register from useEffect, i.e. only after React had hydrated a several-hundred-
 * kilobyte page, and agent-readiness checks that look for tools "on page load"
 * found none. Now the tools exist as soon as the document starts parsing (and
 * again on DOMContentLoaded / load, in case the agent's polyfill arrives late).
 *
 * The site's enquiry forms are also annotated for WebMCP's declarative API
 * (`toolname` / `tooldescription`), which lets an agent fill one in for the
 * visitor. Without `toolautosubmit` the browser asks the visitor before it is
 * sent. Done here rather than in the 121 copies of the form markup.
 */
const SCRIPT = `
(function(){
  var SITE=${JSON.stringify(SITE)};
  function text(v){return{content:[{type:'text',text:typeof v==='string'?v:JSON.stringify(v,null,2)}]};}
  var COURSES=${JSON.stringify(courseList())};
  var CONTACT=${JSON.stringify(CONTACT)};
  var TOOLS=[
    {name:'list_courses',description:${JSON.stringify(TOOL_TEXT.list_courses)},
     inputSchema:{type:'object',properties:{}},annotations:{readOnlyHint:true},
     execute:function(){return Promise.resolve(text(COURSES));}},
    {name:'get_contact_details',description:${JSON.stringify(TOOL_TEXT.get_contact_details)},
     inputSchema:{type:'object',properties:{}},annotations:{readOnlyHint:true},
     execute:function(){return Promise.resolve(text(CONTACT));}},
    {name:'get_page_markdown',description:${JSON.stringify(TOOL_TEXT.get_page_markdown)},
     inputSchema:${JSON.stringify(PAGE_PATH_SCHEMA)},annotations:{readOnlyHint:true},
     execute:function(a){
       var p=(a&&a.path)||location.pathname||'/';
       try{p=new URL(p,SITE).pathname;}catch(e){p='/';}
       return fetch('/api/markdown/?path='+encodeURIComponent(p),{headers:{Accept:'text/markdown'}})
         .then(function(r){return r.text().then(function(t){return r.ok?text(t):text('Error '+r.status+': '+t);});});
     }}
  ];
  var registered=false;
  function register(){
    if(registered)return;
    var mc=navigator.modelContext;
    if(!mc)return;
    try{
      if(typeof mc.registerTool==='function'){TOOLS.forEach(function(t){mc.registerTool(t);});registered=true;}
      else if(typeof mc.provideContext==='function'){mc.provideContext({tools:TOOLS});registered=true;}
    }catch(e){/* draft API: a shape change must never break the page */}
  }
  function annotateForms(){
    var forms=document.querySelectorAll('form');
    for(var i=0;i<forms.length;i++){
      var f=forms[i];
      if(f.hasAttribute('toolname')||!f.querySelector('input[name="email"]')||!f.querySelector('textarea[name="message"]'))continue;
      f.setAttribute('toolname','send_enquiry');
      f.setAttribute('tooldescription','Send an enquiry to Adhiroha Yoga School (Rishikesh, India) on the visitor\\u2019s behalf. The school replies by email.');
      var d={name:'Full name of the person enquiring',email:'Email address the school should reply to',phone:'Phone or WhatsApp number with country code (optional)',message:'The question or message for the school'};
      for(var k in d){var el=f.querySelector('[name="'+k+'"]');if(el&&!el.hasAttribute('toolparamdescription'))el.setAttribute('toolparamdescription',d[k]);}
    }
  }
  register();
  function later(){register();annotateForms();}
  if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',later);}else{later();}
  window.addEventListener('load',register);
})();
`;

export default function WebMcpTools() {
  return <InlineScript code={SCRIPT} />;
}
