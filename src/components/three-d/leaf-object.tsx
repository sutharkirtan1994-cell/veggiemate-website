import type { ReactNode } from "react";
import { Tilt } from "./tilt";

export type LeafShape = "spoon" | "plate" | "bowl";

const LABEL: Record<LeafShape, string> = {
  spoon: "Drawing of a spoon pressed from an areca palm sheath.",
  plate: "Drawing of a round plate stitched from overlapping sal leaves.",
  bowl: "Drawing of a deep bowl stitched from siali leaves.",
};

/** One sheet of the object, held `z` pixels off the page. */
function Layer({ z, children }: { z: number; children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 400 400"
      className="absolute inset-0 h-full w-full"
      style={{
        transform: `translateZ(${z}px)`,
        // Only the lowest sheet casts a shadow onto the page.
        filter: z === 0 ? "drop-shadow(0 26px 20px rgba(11,31,20,.34))" : undefined,
      }}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

/** A leaf pointing up from the origin, with its midrib and side veins. */
function LeafBlade({ turn, fill, vein, w }: { turn: number; fill: string; vein: string; w: number }) {
  const veins = [30, 54, 78, 102, 126]
    .map((y) => {
      const reach = w * Math.sin((y / 172) * Math.PI) * 0.5;
      return `M0 ${-y}Q${reach * 0.6} ${-y - 8} ${reach} ${-y - 22}M0 ${-y}Q${-reach * 0.6} ${-y - 8} ${-reach} ${-y - 22}`;
    })
    .join("");
  return (
    <g transform={`translate(200 200) rotate(${turn})`}>
      <path
        d={`M0 0C${w} -34 ${w * 1.05} -122 0 -176C${-w * 1.05} -122 ${-w} -34 0 0Z`}
        fill={fill}
        stroke={vein}
        strokeWidth="1"
      />
      <path d={`M0 0V-170${veins}`} fill="none" stroke={vein} strokeWidth="1" opacity="0.75" />
    </g>
  );
}

const ring = (n: number, off = 0) => Array.from({ length: n }, (_, i) => (i * 360) / n + off);

/**
 * The three things the food comes in, drawn rather than photographed, as
 * stacked sheets in real depth that lean toward the pointer. Plainly
 * illustrations: veins, stitches and pressed rims, not a pretend photo.
 */
export function LeafObject({ shape }: { shape: LeafShape }) {
  return (
    <Tilt max={16} className="mx-auto w-[86%] max-w-[30rem]">
      <div
        role="img"
        aria-label={LABEL[shape]}
        className="leaf-turn relative aspect-square [transform-style:preserve-3d]"
        style={{ transform: "rotateX(34deg) rotateZ(-10deg)" }}
      >
        {shape === "spoon" && (
          <>
            <Layer z={0}>
              <g transform="rotate(38 200 200)">
                <path d="M200 26C248 26 268 78 262 124C257 158 228 172 220 194L217 350Q216 376 200 376Q184 376 183 350L180 194C172 172 143 158 138 124C132 78 152 26 200 26Z" fill="#a67f4c" />
              </g>
            </Layer>
            <Layer z={16}>
              <g transform="rotate(38 200 200)">
                <path d="M200 22C247 22 266 76 260 122C255 156 226 170 218 192L215 348Q214 372 200 372Q186 372 185 348L182 192C174 170 145 156 140 122C134 76 153 22 200 22Z" fill="#dcc08f" stroke="#a67f4c" />
                <path d="M200 38C236 38 250 80 245 118C241 144 218 156 200 156C182 156 159 144 155 118C150 80 164 38 200 38Z" fill="#c8a76f" />
                <path d="M176 60Q170 100 180 146M190 46Q186 100 192 152M207 44Q210 100 206 154M222 56Q230 100 219 146M194 176V356M201 170V364M208 178V352" fill="none" stroke="#a67f4c" opacity="0.6" />
              </g>
            </Layer>
            <Layer z={34}>
              <g transform="rotate(38 200 200)">
                <path d="M153 74Q163 36 194 31" fill="none" stroke="#f3e3c1" strokeWidth="3" strokeLinecap="round" />
              </g>
            </Layer>
          </>
        )}

        {shape === "plate" && (
          <>
            <Layer z={0}>
              {ring(8).map((t) => (
                <LeafBlade key={t} turn={t} w={66} fill="#4f7340" vein="#33522a" />
              ))}
            </Layer>
            <Layer z={24}>
              {ring(8, 22.5).map((t) => (
                <g key={t} transform="translate(18 18) scale(0.91)">
                  <LeafBlade turn={t} w={62} fill="#6b8f55" vein="#48693a" />
                </g>
              ))}
            </Layer>
            <Layer z={48}>
              <circle cx="200" cy="200" r="104" fill="#7fa266" stroke="#48693a" />
              {ring(12).map((t) => (
                <path key={t} d="M200 200V100" transform={`rotate(${t} 200 200)`} stroke="#5d8049" opacity="0.65" />
              ))}
              <circle cx="200" cy="200" r="92" fill="none" stroke="#eadfbd" strokeWidth="3" strokeDasharray="11 9" strokeLinecap="round" />
              <circle cx="200" cy="200" r="50" fill="none" stroke="#eadfbd" strokeWidth="2.5" strokeDasharray="9 9" strokeLinecap="round" opacity="0.8" />
            </Layer>
          </>
        )}

        {shape === "bowl" && (
          <>
            {[0, 1, 2, 3, 4].map((i) => (
              <Layer key={i} z={i * 15}>
                <path
                  fillRule="evenodd"
                  d={`M200 ${100 - i * 15}a${100 + i * 15} ${100 + i * 15} 0 1 0 .01 0Z${i ? `M200 ${134 - i * 15}a${66 + i * 15} ${66 + i * 15} 0 1 1 -.01 0Z` : ""}`}
                  fill={["#5c3b22", "#6f4a2a", "#835a34", "#976b40", "#ab7d4d"][i]}
                  stroke="#4a2f1a"
                />
              </Layer>
            ))}
            <Layer z={1}>
              {ring(10).map((t) => (
                <path key={t} d="M200 200Q206 150 200 104" transform={`rotate(${t} 200 200)`} fill="none" stroke="#8b6238" />
              ))}
            </Layer>
            <Layer z={62}>
              <circle cx="200" cy="200" r="152" fill="none" stroke="#f0dfb9" strokeWidth="3" strokeDasharray="12 10" strokeLinecap="round" />
            </Layer>
          </>
        )}
      </div>
    </Tilt>
  );
}
