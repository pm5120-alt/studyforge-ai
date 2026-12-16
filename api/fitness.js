import study from './study.js';
export default async function fitness(req,res) {
  const allowed = new Set(['https://pm5120-alt.github.io','https://studyforge-ai-blush.vercel.app']);
  const origin=req.headers.origin;
  res.setHeader('Vary','Origin');
  if(origin && !allowed.has(origin)) return res.status(403).json({error:'This origin is not allowed.'});
  if(origin)res.setHeader('Access-Control-Allow-Origin',origin);
  res.setHeader('Access-Control-Allow-Methods','GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers','Content-Type');
  if(req.method==='OPTIONS')return res.status(204).end();
  // The dedicated route validates its allowed browser origins above.
  return study({...req,fitforge:true,headers:{...req.headers,origin:undefined},body:{messages:req.body?.messages,task:'chat'}},res);
}
