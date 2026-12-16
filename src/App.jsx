import { useEffect, useState } from 'react';
import ChatBox from './components/ChatBox';
import PdfSummarizer from './components/PdfSummarizer';
import StudyPlanner from './components/StudyPlanner';
import Presentation from './components/Presentation';
export default function App(){
 const [tab,setTab]=useState('notes'),[pages,setPages]=useState([]),[configured,setConfigured]=useState(null);
 useEffect(()=>{fetch('/api/study').then(r=>r.json()).then(d=>setConfigured(d.configured)).catch(()=>setConfigured(false));},[]);
 return <><header><a className="brand" href="#">StudyForge<span>AI</span></a><span className="status">{configured===null?'Checking AI connection…':configured?'Gemini connected':'AI connection pending'}</span></header><main><div className="intro"><p className="eyebrow">YOUR LEARNING WORKSPACE</p><h1>Understand more.<br/><span>Make it stick.</span></h1><p>Turn your notes into clear takeaways, build a realistic study routine, and work through questions with a tutor.</p></div><nav aria-label="Study tools">{[['notes','PDF & notes'],['chat','AI tutor'],['planner','Study planner'],['slides','Presentations']].map(([id,label])=><button key={id} aria-pressed={tab===id} onClick={()=>setTab(id)}>{label}</button>)}</nav><div hidden={tab!=='notes'}><PdfSummarizer pages={pages} setPages={setPages}/></div><div hidden={tab!=='chat'}><ChatBox pages={pages}/></div><div hidden={tab!=='planner'}><StudyPlanner/></div><div hidden={tab!=='slides'}><Presentation pages={pages}/></div><footer>StudyForge AI · Built for learning.<br/>PDF extraction and source highlights run on your device. Text is sent to Google only when you use an AI action. Plans and chat history are saved in this browser.</footer></main></>;
}
