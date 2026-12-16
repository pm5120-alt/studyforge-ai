import * as pdfjs from 'pdfjs-dist';
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
pdfjs.GlobalWorkerOptions.workerSrc=workerUrl;
export async function extractPdf(file) {
 if(file.size>20*1024*1024) throw Error('Choose a PDF smaller than 20 MB.');
 const data=new Uint8Array(await file.arrayBuffer());
 if(new TextDecoder().decode(data.slice(0,5))!=='%PDF-') throw Error('This file is not a valid PDF.');
 const task=pdfjs.getDocument({data,isEvalSupported:false});
 const doc=await task.promise;
 try {
  if(doc.numPages>150)throw Error('Choose a document with 150 pages or fewer.');
  const pages=[];
  for(let n=1;n<=doc.numPages;n++){
   const page=await doc.getPage(n), content=await page.getTextContent();
   let text='';for(const item of content.items)text+=item.str+(item.hasEOL?'\n':' ');
   pages.push({page:n,text:text.trim()});
  }
  if(pages.reduce((n,p)=>n+p.text.length,0)<80)throw Error('This PDF has too little readable text. Scanned image PDFs need OCR; upload a text PDF or paste the text instead.');
  return pages;
 } finally {await task.destroy();}
}
