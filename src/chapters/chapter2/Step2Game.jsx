import React, { useEffect, useRef } from 'react';
import html from './butterfly-detective-step2-step3-v3.html?raw';

// The original HTML retains its own images, styles and game logic. This bridge
// reports completion only when the Step 3 Finish Mission sets stage to 2.
const completionBridge = `<script>
(() => {
  const page = document.querySelector('main');
  if (!page) return;
  let reported = false;
  const check = () => {
    if (!reported && page.dataset.stage === '2') {
      reported = true;
      parent.postMessage('butterfly-step2-step3-complete', '*');
    }
  };
  new MutationObserver(check).observe(page, {
    attributes: true, attributeFilter: ['data-stage']
  });
  check();
})();
</script>`;

const embedded = html
  .replace('</style>', `
    .turn-prompt { right: 1%; bottom: 1%; pointer-events: none; }
    @media (max-width: 600px) {
      main[data-stage="1"], main[data-stage="2"],
      main[data-stage="3"], main[data-stage="4"] {
        grid-template-rows: auto auto minmax(0, 1fr) auto auto;
      }
      main[data-stage="1"] #garden, main[data-stage="2"] #garden,
      main[data-stage="3"] #garden, main[data-stage="4"] #garden {
        grid-column: 1 / -1; grid-row: 3;
      }
      main[data-stage="1"] #game, main[data-stage="2"] #game,
      main[data-stage="3"] #game, main[data-stage="4"] #game {
        grid-column: 1 / -1; grid-row: 4;
      }
      main[data-stage="1"] footer, main[data-stage="2"] footer,
      main[data-stage="3"] footer, main[data-stage="4"] footer { grid-row: 5; }
      .turn-prompt { max-width: 90%; }
    }
  </style>`)
  .replace('</script>', `</script>${completionBridge}`);

export default function Step2Game({ onComplete }) {
  const frame = useRef(null);
  useEffect(() => {
    const receive = (event) => {
      if (event.source === frame.current?.contentWindow &&
          event.data === 'butterfly-step2-step3-complete') {
        onComplete?.('chapter2');
      }
    };
    window.addEventListener('message', receive);
    return () => window.removeEventListener('message', receive);
  }, [onComplete]);
  return <iframe ref={frame} className="chapter2-detective-frame"
    title="Butterfly Detective — Find the Missing Clues and Explain Your Discovery"
    sandbox="allow-scripts" srcDoc={embedded} />;
}
