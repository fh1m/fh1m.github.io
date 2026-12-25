import { Config } from "@remotion/cli/config";
import path from "node:path";
Config.setVideoImageFormat("png"); Config.setCodec("h264"); Config.setCrf(15); Config.setPixelFormat("yuv420p");
// "@/..." is the website's own source, so the film can only say what the site says.
Config.overrideWebpackConfig((c) => ({ ...c, resolve: { ...c.resolve, modules: [path.join(process.cwd(), "node_modules"), "node_modules"], alias: { ...(c.resolve?.alias ?? {}), "@": path.join(process.cwd(), "../../src") } } }));
