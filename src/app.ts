interface Entry { id:string; title:string; titleHtml:string; html:string; text:string; status:string }
interface Group { title:string; items:Entry[] }
interface Section { id:string; title:string; label:string; groups:Group[] }
interface Portfolio { intro:string; sections:Section[] }
interface Ref<T> { value:T }
// Narrow typed interface for the bundled Vue 3 global production build.
declare const Vue:{createApp: (options: {setup:()=>Record<string,unknown>})=>{mount:(selector:string)=>unknown};ref:<T>(v:T)=>Ref<T>;computed:<T>(fn:()=>T)=>Readonly<Ref<T>>;watch:<T>(r:Ref<T>,fn:(v:T)=>void)=>void;nextTick:()=>Promise<void>};
declare const PORTFOLIO:Portfolio;
interface Datum { label:string; value:number; tone?:string }
interface Evidence { title:string; subtitle:string; rows:Datum[]; note:string; source:string; foot:string }
const evidence:Record<string,Evidence>={
 selection:{title:'Choosing the next experiment',subtitle:'Synthetic hidden-mechanism identification · BrainEnergy V1',rows:[{label:'Random selection',value:79.57,tone:'muted'},{label:'Reinforcement learning',value:93.60},{label:'Greedy Bayesian',value:94.07,tone:'baseline'}],note:'Reinforcement learning improves over random selection, but the Bayesian baseline performs slightly better.',source:'documents/brain-energy_research-overview.html#ai-training-and-scientific-reasoning-evaluation',foot:'Identification accuracy (%) · not a biological measurement'},
 full:{title:'Discovering unfamiliar laws',subtitle:'Novel higher-order laws · complete observations · BrainEnergy V11',rows:[{label:'Raw Transformer',value:0,tone:'muted'},{label:'Verifier-assisted',value:100},{label:'Symbolic inference',value:100,tone:'baseline'}],note:'Complete observations uniquely determine the law within the specified grammar. The learned model alone misses it; exact inference recovers it.',source:'documents/brain-energy_research-overview.html#ai-training-and-scientific-reasoning-evaluation',foot:'Exact law recovery (%) · controlled synthetic benchmark'},
 partial:{title:'Discovering unfamiliar laws',subtitle:'Novel higher-order laws · incomplete observations · BrainEnergy V11',rows:[{label:'Raw Transformer',value:0,tone:'muted'},{label:'Verifier-assisted',value:3.3},{label:'Symbolic inference',value:2.8,tone:'baseline'}],note:'Under partial observations, multiple mechanisms may be compatible. Verification cannot recover information that was never measured.',source:'documents/brain-energy_research-overview.html#ai-training-and-scientific-reasoning-evaluation',foot:'Exact law recovery (%) · same benchmark with incomplete information'},
 agreement:{title:'How closely do two LLMs agree?',subtitle:'ChatGPT and Gemini · sentiment annotation · 10,000 texts',rows:[{label:'Agreement',value:88.89},{label:'Disagreement',value:11.11,tone:'muted'}],note:'Cohen’s κ = 0.739. Inter-model agreement is not accuracy: there is no independent gold-standard label in this comparison.',source:'#ai-intelligent-inference-and-scientific-discovery',foot:'Share of text samples (%) · graduate coursework evaluation'},
 inference:{title:'Sequential intelligent inference',subtitle:'SAOQW · small controlled benchmark',rows:[{label:'Learned policy',value:73.05},{label:'Exact optimum',value:73.08,tone:'baseline'}],note:'The learned policy nearly matches the exact optimum in this small setting. Larger benchmarks exposed limitations; this is not a general performance guarantee.',source:'#ai-intelligent-inference-and-scientific-discovery',foot:'Success probability (%) · simulated benchmark'}
};
Vue.createApp({setup(){
 const sections=PORTFOLIO.sections;
 const query=Vue.ref(''), filter=Vue.ref('all'), chart=Vue.ref('selection'), details=Vue.ref(true), mobile=Vue.ref(false);
 let initial='light';try{initial=localStorage.getItem('portfolio-theme')||'light'}catch{}
 const theme=Vue.ref(initial==='dark'?'dark':'light'); document.documentElement.dataset.theme=theme.value;
 Vue.watch(theme,v=>{document.documentElement.dataset.theme=v;try{localStorage.setItem('portfolio-theme',v)}catch{}});
 const visible=Vue.computed(()=>{
  const tokens=query.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return sections.filter(s=>filter.value==='all'||s.id===filter.value).map(s=>({...s,groups:s.groups.map(g=>({...g,items:g.items.filter(e=>tokens.every(t=>`${s.title} ${g.title} ${e.title} ${e.text}`.toLowerCase().includes(t)))})).filter(g=>g.items.length)})).filter(s=>s.groups.length);
 });
 const count=Vue.computed(()=>visible.value.reduce((n,s)=>n+s.groups.reduce((m,g)=>m+g.items.length,0),0));
 const active=Vue.computed(()=>evidence[chart.value]);
 const switchTheme=()=>{theme.value=theme.value==='light'?'dark':'light'};
 const go=async(id:string)=>{query.value='';filter.value='all';mobile.value=false;details.value=true;await Vue.nextTick();document.getElementById(id)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});history.replaceState(null,'','#'+id)};
 const select=async(id:string)=>{filter.value=id;query.value='';details.value=true;await Vue.nextTick();document.getElementById('research-index')?.scrollIntoView({behavior:'smooth'})};
 const clear=()=>{query.value='';filter.value='all'};
 return {sections,intro:PORTFOLIO.intro,query,filter,chart,active,visible,count,details,mobile,theme,switchTheme,go,select,clear};
}}).mount('#app');
