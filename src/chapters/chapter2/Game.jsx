import React, {useEffect, useRef} from 'react';
import detectiveHtml from './butterfly-detective-book-v7.html?raw';

const fullBleedStyles = "<style>\nhtml,body{width:100%;height:100%;margin:0;overflow:hidden}\nbody{display:block;min-height:0}\nmain{width:100%;height:100%;min-height:0;max-width:none;aspect-ratio:auto;margin:0;padding:0;border:0;border-radius:0;box-shadow:none;display:block;overflow:hidden}\nmain>header,main:before,main:after{display:none}\nmain>.garden{position:absolute;inset:0;width:100%;height:100%;max-height:none;aspect-ratio:auto;border:0;border-radius:0;box-shadow:none}\nmain>.garden img{width:100%;height:100%;object-fit:fill}\nmain>.status{position:absolute;top:8px;left:12px;right:12px;width:auto;margin:0;z-index:2;background:#fffdf0e8;border-radius:12px;padding:5px 10px}\nmain>#hint{position:absolute;bottom:8px;left:50%;transform:translateX(-50%);width:max-content;max-width:75%;z-index:2;text-align:center;pointer-events:none}\n#finish{max-height:90%;overflow:auto;inset:5% 15% auto}\n</style>";

const takeawayStyles = "<style>\n#wrapup .ai-takeaways{display:grid;gap:10px;margin:12px 0}\n#wrapup .ai-takeaway{margin:0;padding:12px 16px;border-radius:18px;font-family:Georgia,serif;font-size:clamp(15px,2.1vw,25px);line-height:1.4}\n#wrapup .ai-caution{background:#fff0d6;color:#794719;border:2px solid #e4bc79;animation:takeaway-pop .65s ease-out both}\n#wrapup .ai-check{background:#e1f1d9;color:#245b3d;border:2px solid #9bbf8a;animation:takeaway-pop .65s .65s ease-out both}\n#wrapup .ai-takeaway b{font-weight:800}\n@keyframes takeaway-pop{0%{opacity:0;transform:scale(.96)}65%{opacity:1;transform:scale(1.015)}100%{opacity:1;transform:scale(1)}}\n@media(prefers-reduced-motion:reduce){#wrapup .ai-takeaway{animation:none}}\n</style>";

export default function Game({onComplete}) {
 const frame = useRef(null);
 useEffect(() => {
  const receive = event => {
   if (event.source === frame.current?.contentWindow && event.data === 'butterfly-detective-complete') onComplete('chapter2');
  };
  window.addEventListener('message', receive);
  return () => window.removeEventListener('message', receive);
 }, [onComplete]);
 const embedded = detectiveHtml.replace('function complete(){wrapup.hidden=true;completed.hidden=false}', "function complete(){wrapup.hidden=true;completed.hidden=false;parent.postMessage('butterfly-detective-complete','*')}");
 return <iframe ref={frame} className="chapter2-detective-frame" title="Butterfly Detective — Spot the AI Mistakes" sandbox="allow-scripts" srcDoc={embedded.replace("<p>AI can make pictures that look real but contain mistakes.<br>We can use science knowledge to check them!</p>", "<div class=\"ai-takeaways\"><p class=\"ai-takeaway ai-caution\">AI can make pictures that <b>look real</b> but contain <b>mistakes.</b></p><p class=\"ai-takeaway ai-check\"><span aria-hidden=\"true\">🔎 </span>We can use <b>science knowledge</b> to <b>check them!</b></p></div>").replace('</style><main>', '</style>'+fullBleedStyles+takeawayStyles+'<main>')}/>;
}
