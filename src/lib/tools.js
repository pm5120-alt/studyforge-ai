export const stop=new Set('the a an and or of to in is it that this for on as with by be are was were from at we you can have has will into'.split(' '));
export function sentences(pages){return pages.flatMap(p=>p.text.split(/(?<=[.!?])\s+|\n+/).map(text=>({text:text.trim(),page:p.page}))).filter(s=>s.text.length>35);}
export function summarize(pages,count=8){
 const all=sentences(pages);const frequency={};
 for(const s of all)for(const w of s.text.toLowerCase().match(/[a-z]{3,}/g)||[])if(!stop.has(w))frequency[w]=(frequency[w]||0)+1;
 return all.map((s,i)=>({...s,i,score:(s.text.toLowerCase().match(/[a-z]{3,}/g)||[]).reduce((n,w)=>n+(stop.has(w)?0:Math.log(1+(frequency[w]||0))),0)/Math.sqrt(s.text.length)})).sort((a,b)=>b.score-a.score).filter((s,i,a)=>a.findIndex(x=>x.text===s.text)===i).slice(0,count).sort((a,b)=>a.i-b.i);
}
export function contextText(pages){return pages.map(p=>`[Page ${p.page}] ${p.text}`).join('\n\n');}
export function download(name,text,type='text/plain'){const url=URL.createObjectURL(new Blob([text],{type}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
export function buildPlan({topics,start,days,minutes}){
 const list=topics.split(/[,\n]/).map(s=>s.trim()).filter(Boolean);
 if(!list.length||!start||days<1||days>90||minutes<15||minutes>480)throw Error('Enter topics, a start date, 1–90 days and 15–480 minutes per day.');
 if(list.length>days)throw Error('Use at least one day per topic, or group topics together.');
 return Array.from({length:days},(_,i)=>{
 const date=new Date(start+'T12:00:00');date.setDate(date.getDate()+i);
 const topic=list[Math.min(list.length-1,Math.floor(i*list.length/days))];
 return {id:i,date:[date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-'),topic,done:false,tasks:[`Learn and write notes on ${topic} (${Math.round(minutes*.45)} min)`,`Practice ${topic} with exercises or worked examples (${Math.round(minutes*.35)} min)`,`Recall ${i?list[Math.min(list.length-1,Math.floor((i-1)*list.length/days))]:topic} without notes (${minutes-Math.round(minutes*.45)-Math.round(minutes*.35)} min)`]};
 });
}
export async function ask(messages,context='',task='chat'){
 const r=await fetch('/api/study',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages,context,task}),signal:AbortSignal.timeout(55000)});
 const data=await r.json().catch(()=>({error:'The AI endpoint is unavailable.'}));if(!r.ok)throw Error(data.error||'Request failed.');return data.text;
}
