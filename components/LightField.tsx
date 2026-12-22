import { memo, useId } from "react";

// Fixed coordinates keep the first frame identical on the server and client.
const threads = Array.from({ length: 42 }, (_, i) => {
  const offset = (i - 20) / 20;
  const spread = offset ** 3;
  return {
    path: `M -150 ${820 + spread * 240} C 420 ${350 + spread * 410} 670 ${1060 - spread * 280} 1370 ${-100 + spread * 450}`,
    opacity: .09 + .5 * (1 - Math.abs(offset)) ** 4,
  };
});

function LightField() {
  const id = useId();
  return <svg className="light-field" viewBox="0 0 1200 1000" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id={id} x1="0%" y1="0%" x2="100%" y2="0%">
        <stop stopColor="currentColor" stopOpacity="0" />
        <stop offset=".34" stopColor="currentColor" />
        <stop offset=".52" stopColor="var(--glint)" />
        <stop offset=".8" stopColor="currentColor" />
        <stop offset="1" stopColor="currentColor" stopOpacity="0" />
      </linearGradient>
    </defs>
    <g className="dust" fill="currentColor">
      {Array.from({ length: 290 }, (_, i) =>
        <circle key={i} cx={(i * 733.19) % 1200} cy={(i * i * 41.73) % 1000}
          r={i % 13 === 0 ? 1.65 : .7} opacity={.15 + (i % 9) * .08} />)}
    </g>
    <g stroke={`url(#${id})`} className="light-stream">
      {threads.map(({path, opacity}, i) =>
        <path key={i} d={path} opacity={opacity} strokeWidth={i % 8 ? .65 : 1.6} />)}
      {[10, 18, 30].map((i, k) =>
        <path key={i} className="light-pulse" d={threads[i].path} strokeWidth={2}
          strokeDasharray="100 1900" style={{animationDelay: k * -2.4 + 's'}} />)}
    </g>
  </svg>;
}

export default memo(LightField);
