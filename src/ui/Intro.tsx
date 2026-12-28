import { useEffect } from 'react';

export function Intro({ onClose }: { onClose: (start: boolean) => void }) {
  const close = onClose;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <div className="intro-backdrop" onClick={() => close(false)}>
      <section className="intro" role="dialog" aria-modal="true" aria-label="How Material Flux works" onClick={(e) => e.stopPropagation()}>
        <div className="intro-head">
          <h2>Welcome to Material Flux</h2>
          <button className="inspector-close" onClick={() => close(false)} title="Close (Esc)">✕</button>
        </div>

        <p className="intro-lead">
          A living model of the world&apos;s lithium battery chain: <b>mines → refiners → cell makers → markets</b>, with
          recyclers and traders in between. It starts from the real world as it stands at the end of 2026, and every
          starting number comes from published data. After that, nobody scripts what happens: hundreds of firms set
          their own prices, routes and investments, learn, go bankrupt and get replaced.
        </p>

        <div className="intro-grid">
          <div className="intro-step">
            <div className="intro-num">1</div>
            <div>
              <h3>Your role: fate and regulator</h3>
              <p>
                You never steer a firm. You change the world around them, with crises, discoveries, tariffs, subsidies
                and quotas, and then watch how the market reorganises itself.
              </p>
            </div>
          </div>

          <div className="intro-step">
            <div className="intro-num">2</div>
            <div>
              <h3>Start time</h3>
              <p>
                The speed buttons at the top right (<b>▶ 2 wk/s</b> up to <b>▶ 2 yr/s</b>) run the world; <b>⏸ pause</b> stops
                it. One step is one week. The clock beside the title shows the year and week.
              </p>
            </div>
          </div>

          <div className="intro-step">
            <div className="intro-num">3</div>
            <div>
              <h3>Pull the levers</h3>
              <ul>
                <li><span className="intro-tag fate">Shocks · fate</span> crises, export bans and discoveries: close the Malacca strait, cut Sichuan&apos;s power, find a deposit.</li>
                <li><span className="intro-tag policy">Policies · regulator</span> tariffs, an EU deposit scheme, the recycled-content quota, subsidies.</li>
                <li><b>Collection quota</b>: how much of each region&apos;s spent batteries must be collected.</li>
                <li><b>Scheduled (real)</b>: real, dated laws (Zimbabwe&apos;s ore ban, EU quotas). They apply on their date. <b>cancel</b> rewrites history.</li>
              </ul>
              <p>Hover any button to see what it does and where the effect shows. Its label always says what the next click will do.</p>
            </div>
          </div>

          <div className="intro-step">
            <div className="intro-num">4</div>
            <div>
              <h3>Watch what happens</h3>
              <ul>
                <li><b>The numbers row</b>: price, recycled share, demand served, firms alive, each against a year ago.</li>
                <li><b>The map</b>: material moving along trade lanes. Click a dot to see the firms there and how they are doing.</li>
                <li><b>World report</b>: the simulation explains its own price moves and turning points in plain words.</li>
                <li><b>Charts and the event log</b>: dashed vertical lines mark your moves (orange for shocks, purple for policies).</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="intro-try">
          <b>A first experiment:</b> run <b>▶ ½ yr/s</b> for two or three years, then press <b>Close Malacca strait</b> and
          watch the <i>Flows by corridor</i> chart and the map re-route. Then try <b>Sichuan power crisis</b> and follow the
          refined price.
        </div>

        <p className="intro-foot dim2">
          Your run is saved in this browser and resumes where you left it. <b>Download run data</b> in the header gives you
          the whole run as JSON and CSV files, and <b>New run</b> starts again at the end of 2026.{' '}
          <b>Start world — data &amp; sources</b> shows where every starting number comes from. Reopen this guide
          with <b>How to play</b> in the header.
        </p>

        <div className="intro-actions">
          <button className="intro-start" onClick={() => close(true)}>▶ Start the world</button>
          <button onClick={() => close(false)}>Look around first</button>
        </div>
      </section>
    </div>
  );
}
