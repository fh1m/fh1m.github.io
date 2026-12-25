import { Composition } from "remotion";
import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";
import { Sure } from "./Sure";
import beats from "../beats.json";
void loadFont({ family: "Archivo", url: staticFile("archivo.woff2"), weight: "100 900" });
const FPS = 60, length = Math.round((beats.beats * 60 * FPS) / beats.bpm);
export const Root = () => <>
  <Composition id="wide" component={Sure} width={1920} height={1080} fps={FPS} durationInFrames={length} />
  <Composition id="tall" component={Sure} width={1080} height={1920} fps={FPS} durationInFrames={length} />
</>;
