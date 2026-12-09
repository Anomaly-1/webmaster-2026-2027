import type { LessonContent } from "../lesson-content";

const skyline = [29, 38, 23, 31, 19, 37, 44, 27, 21, 39, 32, 47, 36, 22, 29, 42, 27];

function RooftopCat() {
  return (
    <g transform="translate(49 35)">
      <path fill="#181937" d="M9 44H4V32h3v-5h5v-4H9V10h2V1h4v3h3v3h11V5h3V2h4v20h-3v5h-4v6h2v10h9v-4h4v-6h5v9h-3v4h-5v2H9Z" />
      <path fill="#ff925d" d="M11 22V11h2V5h2v2h3v2h12V7h3V5h1v16h-3v4h-5v7h2v9h3v4H6V33h3v-4h6v-6Z" />
      <path fill="#ffd283" d="M12 18h6v2h10v-2h6v3h-3v3H20v3h6v6h2v8h3v4H18v-5h3v-7h-3v-7h-3v-4h-3ZM6 41h8v4H6Z"/>
      <path fill="#b94a50" d="M19 9h3v5h-3zm6 0h3v4h-3zM8 33h7v3H8zm-2 5h6v2H6z"/>
      <path fill="#161634" d="M16 15h3v4h-3zm13 0h3v4h-3zm-7 4h4v2h-4zm0 17h2v9h-2z"/>
      <path fill="#ff9765" d="M31 43h9v-4h4v-6h3v8h-3v3h-4v2h-9Z"/>
      <path fill="#fff1ba" d="M44 33v-3h4v6h-4z"/>
      <path fill="none" stroke="#fff6d7" strokeWidth="1.2" d="M3 10V0h10m22 0h10v10M3 20v10h10m22 0h10V20"/>
    </g>
  );
}

function Monitor() {
  return (
    <g transform="translate(40 33)">
      <path fill="#181937" d="M0 4h4V0h53v4h4v37h-4v4H37v3h9v3H15v-3h9v-3H4v-4H0Z"/>
      <path fill="#ada4ff" d="M2 5h3V2h51v3h3v34h-3v3H5v-3H2Z"/>
      <path fill="#e1dcff" d="M2 5h3V2h51v3H6v32H2Z"/>
      <path fill="#27285c" d="M8 8h45v26H8z"/>
      <path fill="#595ade" d="M10 10h41v22H10z"/>
      <path fill="#fff6eb" d="M26 14v14h3v-2h3v-2h3v-2h3v-2h-3v-2h-3v-2h-3v-2Z"/>
      <path fill="#ff9ecd" d="M10 30h19v2H10zM48 37h5v2h-5z"/>
      <path fill="#ff96bf" d="M67 8h4V5h5v3h4v7h-3v3h-3v3h-3v-3h-3v-3h-3V8Z"/>
    </g>
  );
}

function Tiles() {
  return [2, 5, 7].map((count, i) => (
    <g key={count} transform={`translate(${24 + i * 32} ${i === 1 ? 35 : 51})`}>
      <rect width="29" height="32" fill="#171835"/>
      <rect x="2" y="2" width="25" height="26" fill={["#ff92bf", "#ffe199", "#88e1ec"][i]}/>
      <path stroke="#222143" strokeWidth="2" d={Array.from({ length: count }, (_, j) => `M${14.5 + (j - (count - 1)/2)*3} 7v16`).join("")}/>
      {i === 1 && <path fill="#fff9dc" d="M10 -11h10v4h-3v3h-4v-3h-3Z"/>}
    </g>
  ));
}

export default function LessonScene({ demo }: { demo: LessonContent["demo"] }) {
  const night = demo === "recommend";
  return (
    <svg className="lesson-scene" aria-hidden="true" viewBox="0 0 144 100" shapeRendering="crispEdges">
      <defs>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor={night ? "#302e83" : "#5361d6"}/>
          <stop offset=".56" stopColor={night ? "#9364db" : "#fa8fa9"}/>
          <stop offset=".82" stopColor="#ffd491"/>
        </linearGradient>
      </defs>
      <rect width="144" height="100" fill="url(#sky)"/>
      <circle cx="32" cy="37" r="14" fill="#fff1b2"/>
      {night && <circle cx="38" cy="32" r="13" fill="#5944a5"/>}
      <path fill="#ffd1bc" opacity=".8" d="M0 28h11v-3h9v3h6v2H0zm14 12h34v2H14zm9 5h29v2H23zm32-24h9v-2h5v-3h10v3h6v2h8v2H55zM0 51h29v2H0z"/>
      <path fill="#fff7df" d="M12 10h1v5h-1zm-2 2h5v1h-5zm37 3h2v2h-2zM97 8h1v5h-1zm-2 2h5v1h-5zm27 15h1v7h-1zm-3 3h7v1h-7zm-12 9h2v2h-2zm28-23h2v2h-2z"/>
      {skyline.map((height, i) => (
        <g key={i} transform={`translate(${i * 9} ${91 - height})`}>
          <rect width="10" height={height} fill={i % 2 ? "#5651a0" : "#8372bc"}/>
          <path fill="#ffc098" d="M2 3h2v2H2zm4 0h2v2H6zm0 5h2v2H6z"/>
        </g>
      ))}
      <path fill="#333064" d="M0 58h15v9h12v-6h9v-3h5v3h5v10h35v-8h20V53h12v13h8v-7h9V47h14v40H0Z"/>
      <path fill="#ffbc89" d="M3 62h3v2H3zm5 0h3v2H8zm0 6h3v2H8zm23-3h3v2h-3zm74-7h4v2h-4zm0 5h4v2h-4zm29-11h3v2h-3zm0 5h3v2h-3zm5 0h3v2h-3z"/>
      <path fill="#202044" d="M111 15h2v65h-2zM104 22h17v2h-17zm2 5h13v2h-13zm1-8h2v4h-2zm9 0h2v4h-2z"/>
      <path fill="none" stroke="#202044" d="M0 21Q58 53 108 23Q128 33 144 29M117 23Q130 37 144 36"/>
      <path fill="#1c1c42" d="M0 81h144v19H0z"/>
      <path fill="#ffae99" d="M0 81h144v2H0z"/>
      <path fill="#504881" d="M0 84h144v3H0zm9 7h24v2H9zm39 5h16v2H48zm48-6h21v2H96zm35 4h13v2h-13z"/>
      {demo === "test" ? <RooftopCat/> : night ? <Monitor/> : <Tiles/>}
    </svg>
  );
}
