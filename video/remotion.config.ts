import { Config } from "@remotion/cli/config";

// 1920x1080 @ 30fps is set on the compositions (src/Root.tsx).
Config.setVideoImageFormat("jpeg");
Config.setJpegQuality(92);
Config.setCodec("h264");
Config.setCrf(18);
Config.setPixelFormat("yuv420p");
Config.setOverwriteOutput(true);
