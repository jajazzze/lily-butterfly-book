import React, {useEffect, useRef} from 'react';
import detectiveHtml from './butterfly-detective-book-v7.html?raw';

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
 return <iframe ref={frame} className="chapter2-detective-frame" title="Butterfly Detective — Spot the AI Mistakes" sandbox="allow-scripts" srcDoc={embedded}/>;
}
