import React, {useEffect, useRef} from 'react';
import detectiveHtml from './butterfly-detective-book-v7.html?raw';

const fullBleedStyles = "<style>\nhtml,body{width:100%;height:100%;margin:0;overflow:hidden}\nbody{display:block;min-height:0}\nmain{width:100%;height:100%;min-height:0;max-width:none;aspect-ratio:auto;margin:0;padding:0;border:0;border-radius:0;box-shadow:none;display:block;overflow:hidden}\nmain>header,main:before,main:after{display:none}\nmain>.garden{position:absolute;inset:0;width:100%;height:100%;max-height:none;aspect-ratio:auto;border:0;border-radius:0;box-shadow:none}\nmain>.garden img{width:100%;height:100%;object-fit:fill}\nmain>.status{position:absolute;top:8px;left:12px;right:12px;width:auto;margin:0;z-index:2;background:#fffdf0e8;border-radius:12px;padding:5px 10px}\nmain>#hint{position:absolute;bottom:8px;left:50%;transform:translateX(-50%);width:max-content;max-width:75%;z-index:2;text-align:center;pointer-events:none}\n#finish{max-height:90%;overflow:auto;inset:5% 15% auto}\n</style>";

const learningMessageStyles = "<style>\n.learning-line{display:inline-block}\n.learning-key{display:inline-block;font-weight:700;border-radius:6px;padding:0 .15em}\n.mistake-key{color:#8b4819;background:#ffe5ba}\n.science-key{color:#205b38;background:#dcebc8}\n#finish:not([hidden]) .learning-line{animation:learningReveal .65s ease-out both}\n#finish:not([hidden]) .learning-line-two{animation-delay:.85s}\n#finish:not([hidden]) .mistake-key{animation:learningBounce .6s ease-out .5s both}\n#finish:not([hidden]) .science-key{animation:learningPulse .65s ease-out 1.35s both}\n@keyframes learningReveal{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}\n@keyframes learningBounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}\n@keyframes learningPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}\n@media(prefers-reduced-motion:reduce){#finish:not([hidden]) .learning-line,#finish:not([hidden]) .learning-key{animation:none}}\n</style>";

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
 return <iframe ref={frame} className="chapter2-detective-frame" title="Butterfly Detective — Spot the AI Mistakes" sandbox="allow-scripts" srcDoc={embedded.replace("AI can make pictures that look real but contain mistakes.<br>We can use science knowledge to check them!", "<span class=\"learning-line learning-line-one\">AI can make pictures that look real but <span class=\"learning-key mistake-key\">contain mistakes</span>.</span><br><span class=\"learning-line learning-line-two\">We can use <span class=\"learning-key science-key\">science knowledge</span> to check them!</span>").replace('</style><main>', '</style>'+fullBleedStyles+learningMessageStyles+'<main>')}/>;
}
