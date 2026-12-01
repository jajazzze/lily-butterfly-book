import React, {useEffect, useRef} from 'react';
import html from './butterfly-detective-step2-step3-v3.html?raw';

const embedded = html.replace('</script>', "const gameMain = document.querySelector('main'); const completionObserver = new MutationObserver(() => { if (gameMain.dataset.stage === '2') parent.postMessage('butterfly-step2-complete', '*'); }); completionObserver.observe(gameMain, {attributes:true, attributeFilter:['data-stage']});</script>")
 .replace('</style>', '.turn-prompt{right:1%;bottom:1%;pointer-events:none} @media(max-width:600px){main[data-stage="1"],main[data-stage="2"]{grid-template-rows:auto auto minmax(0,1fr) auto auto}main[data-stage="1"] #garden,main[data-stage="2"] #garden{grid-column:1/-1;grid-row:3}main[data-stage="1"] #game,main[data-stage="2"] #game{grid-column:1/-1;grid-row:4}main[data-stage="1"] footer,main[data-stage="2"] footer{grid-row:5}.turn-prompt{max-width:90%}} </style>');

export default function Step2Game({onComplete}) {
 const frame=useRef(null);
 useEffect(()=>{
  const receive=e=>{if(e.source===frame.current?.contentWindow && e.data==='butterfly-step2-complete') onComplete?.('chapter2');};
  window.addEventListener('message',receive);
  return ()=>window.removeEventListener('message',receive);
 },[onComplete]);
 return <iframe ref={frame} className="chapter2-detective-frame" title="Butterfly Detective — Find the Missing Clues and Solve the Mystery" sandbox="allow-scripts" srcDoc={embedded}/>;
}
