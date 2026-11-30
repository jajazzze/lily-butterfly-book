import React, {useEffect, useRef, useState} from 'react';
import detectiveHtml from './butterfly-detective-book-v7.html?raw';
import missingCluesHtml from './butterfly-detective-step2.html?raw';

export default function Game({onComplete}) {
 const frame = useRef(null);
 const [step, setStep] = useState('spot');
 useEffect(() => {
  const receive = event => {
   if (event.source !== frame.current?.contentWindow) return;
   if (event.data === 'butterfly-detective-complete') setStep('ready');
   if (event.data === 'butterfly-detective-step2-complete') onComplete('chapter2');
  };
  window.addEventListener('message', receive);
  return () => window.removeEventListener('message', receive);
 }, [onComplete]);
 const embedded = detectiveHtml.replace('function complete(){wrapup.hidden=true;completed.hidden=false}', "function complete(){wrapup.hidden=true;completed.hidden=false;parent.postMessage('butterfly-detective-complete','*')}");
 return <>
  <iframe ref={frame} className="chapter2-detective-frame" title={step==='clues'?'Butterfly Detective — Find the Missing Clues':'Butterfly Detective — Spot the AI Mistakes'} sandbox="allow-scripts" srcDoc={step==='clues'?missingCluesHtml:embedded}/>
  {step==='ready'&&<div className="chapter2-step-transition" role="dialog" aria-label="Continue to the next investigation">
   <div className="chapter2-step-transition-card">
    <span className="chapter2-step-flower" aria-hidden="true">🌿 🦋 🌿</span>
    <h2>Great detective work!</h2>
    <p>You've spotted the AI mistakes. But could Pip's picture still be missing something important?</p>
    <button type="button" onClick={()=>setStep('clues')}>Step 2 — Find the Missing Clues!</button>
   </div>
  </div>}
 </>;
}
