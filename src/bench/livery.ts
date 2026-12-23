/**
 * What each machine is made of. They share one kit of shapes, and this is what stops them looking like six of the same thing.
 * E-Bhapa's colours are off its photograph. The rover arm's green is the green of its detector's boxes; its keys are black because the real ones were.
 * Durbin and the gimbal are illustrations, so theirs are chosen: binoculars, and a motor that has been fired.
 */
import type { Livery } from "./kit";
import type { Name } from "./stage";
const brass = { color: "#c4923c", metalness: 1, roughness: .24 }, copper = { color: "#bd7440", metalness: 1, roughness: .3 };
export const LIVERY: Record<Name, Livery> = {
  "e-bhapa": {
    ivory: { color: "#d85f06", roughness: .1, transparent: true, opacity: .84 }, clear: { color: "#ff8412", opacity: .5, roughness: .06 }, steel: copper, "signal/muscle": { color: "#e08600", roughness: .42 },
    "board/brain": { color: "#0a4c68" }, "board/eye": { color: "#14296a" }, "ivory/brain": { color: "#1a5fc0", roughness: .5 }, "red/brain": { color: "#c21a10", roughness: .5 }, "ivory/eye": { color: "#d9d3c6", roughness: .5, grain: "print" },
  },
  arati: {},
  arm: {
    ivory: { color: "#343a42", roughness: .55 }, graphite: { color: "#191d22", roughness: .5, metalness: .1 }, "ivory/muscle": { color: "#dfe4e9", metalness: .72, roughness: .4, grain: "brush" }, "signal/muscle": { color: "#12993f" }, "signal/brain": { color: "#12993f" },
    "ivory/brain": { color: "#1b2026", roughness: .5 }, "ivory/eye": { color: "#e4e8ec" }, "board/brain": { color: "#0e5a30" },
  },
  durbin: {
    "ivory/eye": { color: "#3a2417", roughness: .72, grain: "hide" }, steel: brass, graphite: { color: "#15110e", roughness: .42, metalness: .25 }, "graphite/eye": { color: "#0e0c0b", roughness: .34, metalness: .3 }, "lens/eye": { color: "#053236", roughness: .03, metalness: .65 },
    "signal/muscle": { color: "#0c9686", roughness: .3 }, "ivory/brain": { color: "#e8dcc4" }, "board/brain": { color: "#0c5a3a" },
  },
  gimbal: {
    ivory: { color: "#aeb5bd", roughness: .6, grain: "print" }, "ivory/muscle": { color: "#eceff2", roughness: .5, grain: "print" }, "graphite/muscle": { color: "#9c4a22", metalness: 1, roughness: .32 }, "signal/muscle": { metalness: .55, roughness: .28 },
    "tint/muscle": { color: "#ffb469", opacity: 1, transparent: false, depthWrite: true, emissive: "#ff6a12", emissiveIntensity: 1.4 },
  },
  rupsha: {
    ivory: { color: "#66731f", roughness: .62 }, "ivory/eye": { color: "#e6eae4", roughness: .4 }, "ivory/muscle": { color: "#d3d8dd", metalness: .95, roughness: .24 }, "signal/muscle": { color: "#94aa22", roughness: .4 }, "signal/brain": { color: "#94aa22" }, "board/brain": { color: "#0f5230" }, graphite: { color: "#1c2018", roughness: .5, metalness: .2 },
  },
};
/** The light and the controls take the colour of whatever is on the table. As paint, so it lands on the page's colour after tone mapping. */
export const STAGE: Record<Name, string> = { "e-bhapa": "#e47a00", arati: "#d8240f", arm: "#12993f", durbin: "#0c9686", gimbal: "#0077d8", rupsha: "#94aa22" };
