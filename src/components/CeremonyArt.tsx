import type { EventThemeId } from "@/constants/event";

const petals = Array.from({ length: 12 }, (_, i) => i * 30);

function Blossom({ x, y, size = 1 }: { x: number; y: number; size?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <g className="bloom">
        {["#da5914", "#ff9a05", "#ffcf34"].map((fill, layer) => (
          <g key={fill} fill={fill} transform={`rotate(${layer * 15}) scale(${1 - layer * .24})`}>
            {petals.map(a => <ellipse key={a} cy="-10" rx="4.5" ry="8" transform={`rotate(${a})`} stroke="#b65010" strokeWidth=".5" />)}
          </g>
        ))}
        <circle r="4" fill="#c6510a" />
      </g>
    </g>
  );
}

function Turmeric() {
  return (
    <>
      {[-1, 1].map(side => (
        <g key={side} transform={`translate(150 154) scale(${side} 1)`}>
          {[0, 24, 48].map(angle => (
            <g key={angle} transform={`rotate(${angle} 55 0)`}>
              <path fill="#42612a" d="M50 0Q51 -53 90 -71Q100 -25 50 0" />
              <path stroke="#b5b361" fill="none" d="M50 0Q80 -44 90 -71" />
            </g>
          ))}
        </g>
      ))}
      <g fill="url(#haldi-metal)" stroke="#955012" strokeWidth="1.4">
        <ellipse cx="150" cy="165" rx="41" ry="6" />
        <path d="M84 110Q92 165 150 164Q208 165 216 110Z" />
        <ellipse cx="150" cy="110" rx="67" ry="15" />
        <ellipse cx="150" cy="111" rx="60" ry="11" fill="#b55708" />
        <path fill="#ffae00" d="M92 113Q109 102 124 90Q138 73 150 70Q160 72 176 88L208 113Q151 130 92 113Z" />
        <path fill="#ffdd43" stroke="none" d="M107 110L148 71L165 83L148 79L136 95L126 94Z" />
        <path d="M91 128Q150 150 209 128M100 143Q150 162 200 143" fill="none" />
        {petals.map((a,i) => <circle key={a} cx={106+i*8} cy={144-Math.pow(i-5.5,2)*.23} r="2" fill="#ffe8a1" />)}
      </g>
      <Blossom x={78} y={152} size={1.2} />
      <Blossom x={99} y={164} size={.72} />
      <Blossom x={221} y={158} />
      {[95,125,163,196,215].map((x,i) => (
        <g key={x} transform={`translate(${x} ${50+i%3*12})`}>
          <path className="petal" style={{animationDelay: i*.21+"s"}} fill={i%2 ? "#c44623" : "#f59204"} d="M0 0Q-10 -4 -5 -10Q4 -11 0 0" />
        </g>
      ))}
    </>
  );
}

function Henna() {
  return (
    <g stroke="#71361f" strokeLinecap="round" strokeLinejoin="round" fill="none">
      <g className="henna-ink" strokeWidth="2.6">
        <path d="M162 148C92 201 45 116 109 85Q149 66 129 41C185 67 181 105 145 99C126 96 141 74 148 88" />
        <path d="M161 140C191 96 97 74 92 129Q92 156 120 159M140 58Q151 72 121 88" />
        {petals.map(a => <path key={a} transform={`rotate(${a} 127 130)`} d="M123 116Q127 91 131 116L127 120Z" />)}
        <circle cx="127" cy="130" r="11" />
        <circle cx="127" cy="130" r="4" fill="#803e23" />
        <path d="M91 156Q55 150 64 114Q70 95 80 108Q85 119 73 118M161 149Q185 155 196 136M153 156Q185 172 211 145" />
        <path strokeDasharray="1 5" strokeWidth="3" d="M110 171C55 155 76 91 112 78Q141 68 120 39M139 41Q201 80 158 108" />
      </g>
      <g className="cone">
        <path fill="#145c45" d="M158 148L198 43L237 69Z" />
        <path fill="url(#mehendi-metal)" d="M158 148L198 43L209 51ZM186 74L192 60L224 81L214 92ZM177 98L181 89L203 103L196 110Z" />
        <path fill="#a02e34" d="M192 50L199 35L245 63L235 76Z" />
        <path stroke="#ffdc87" strokeWidth="3" strokeDasharray="2 5" d="M199 46L237 69" />
      </g>
    </g>
  );
}

function Banquet() {
  return (
    <g stroke="#ad742e" strokeWidth="1.3" fill="url(#dinner-metal)">
      {[65,235].map(x => (
        <g key={x} transform={`translate(${x} 0)`}>
          <g className="lantern">
            <path d="M0 0V62" />
            <circle cy="88" r="39" fill="url(#lamp-light)" stroke="none" />
            <path d="M0 58L15 75H-15ZM-13 76H13V104H-13ZM-14 105H14L0 117Z" />
            <path fill="#fff4b2" d="M-9 90Q-9 82 0 78Q9 82 9 90V102H-9Z" />
            <path d="M0 116V125M-15 81H15M0 79V104" />
          </g>
        </g>
      ))}
      <path d="M112 169L125 158H175L188 169Z" />
      <g className="cloche">
        <circle cx="150" cy="82" r="8" />
        <path d="M85 147Q90 91 150 89Q210 91 215 147Z" />
        <path d="M98 142Q107 103 141 97Q118 111 116 142Z" fill="#fff4c4" stroke="none" />
        <path d="M81 142H219V149H81Z" />
        {petals.map((a,i) => <path key={a} d={`M${98+i*9.5} 138l4 -6 4 6`} fill="none" />)}
      </g>
      <path d="M62 149H238Q219 163 192 163H108Q81 163 62 149Z" />
    </g>
  );
}

const scenes = { haldi: Turmeric, mehendi: Henna, dinner: Banquet };

export function CeremonyArt({ id }: { id: EventThemeId }) {
  const Scene = scenes[id];
  return (
    <svg className="ceremony-art" viewBox="0 0 300 192" aria-hidden="true">
      <defs>
        <linearGradient id={id+"-metal"}>
          {["#995513","#f5b951","#fff0a8","#bb7620","#fadc81","#8f5117"].map((color,i) =>
            <stop key={color} offset={i/5} stopColor={color} />)}
        </linearGradient>
        {id === "dinner" && <radialGradient id="lamp-light">
          <stop stopColor="#ffe477" /><stop offset="1" stopColor="#ffb72b" stopOpacity="0" />
        </radialGradient>}
      </defs>
      <g stroke="#c19243" fill="none">
        <path d="M49 124a101 101 0 0 1 202 0" strokeDasharray="1 5" strokeWidth="2" />
        <path d="M55 124a95 95 0 0 1 190 0" opacity=".65" />
        <path d="M150 13l5 10 -5 10 -5 -10Z" fill="#e5b354" />
      </g>
      <ellipse cx="150" cy="168" rx="96" ry="8" fill="#562805" opacity=".12" />
      <Scene />
      {[[93,70],[183,47],[231,119],[62,132]].map(([x,y],i) =>
        <g key={x} transform={`translate(${x} ${y})`}>
          <path className="art-star" style={{animationDelay: .4*i+"s"}} fill="#e3ac3e" d="M0 -9Q1 -1 7 0Q1 1 0 9Q-1 1 -7 0Q-1 -1 0 -9" />
        </g>)}
    </svg>
  );
}

