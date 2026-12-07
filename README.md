# RIDEFORM

An iPhone-friendly, local-first video-to-point-cloud studio for experimental KILN material. No API keys, accounts, dependencies, uploads, or paid processing.

**This constructs artistic geometry from video color and time. It does not measure depth, perform photogrammetry, or access iPhone LiDAR.**

## Use

1. Open the GitHub Pages site in Safari. Import a video from Photos/Files, or use Record clip (the device's capture chooser; availability varies by browser).
2. Select a start and up to 30 seconds. Begin with a 5–15 second clip.
3. Build, then choose Street ribbon, Memory tunnel, or Time terrain. Orbit with one finger, pinch to zoom. Adjust travel span, brightness-derived relief, fragmentation, point size, and palette.
4. Export **PLY** for colored point geometry or **XYZ** for plain geometry, then import into KILN. OBJ exports vertex records without faces; use only if the receiving app supports vertex-only OBJ. KILN compatibility has not been verified against its current importer.
5. Save study to keep source samples and geometry settings in a JSON file. Open study restores them without the original video. Exported point size and camera settings are not part of the geometry.

Save exports to Files using your browser's download controls. On iPhone, use Share → Add to Home Screen for a standalone window. The app shell works offline after an initial successful online load. Imported video is held only for the current session; save your study before closing. No footage or point data is sent to a server. GitHub serves app files and receives normal site requests.

## Capture suggestions

Record as a passenger, keep the phone inside the vehicle, and favor short side-facing clips. Daylight gives cleaner source frames. A longer clip creates a different temporal sculpture rather than an accurate reconstruction. Some HEVC/HDR clips may be unsupported or render differently; try an H.264 MP4 if decoding fails. High detail samples 115,200 points; preview is capped at about 30,000 points, while exports retain all generated points.

## Local development

Run `npm start` then visit http://localhost:8080. No build step. Run `npm test` for geometry and export checks.

## GitHub Pages

In repository Settings → Pages, choose **Deploy from a branch**, **main**, **/ (root)**, then Save. All paths are relative and support a project subdirectory. GitHub Pages hosts only the static app; video processing runs in the browser.

## Geometry

Each sampled pixel stores normalized image coordinates, normalized time, and RGB. Ribbon maps time to horizontal travel, image height to vertical position, and luminance to relief. Tunnel wraps image width around a cylinder and maps time along its length. Terrain maps width/time to a plane and luminance to height. Fragmentation uses deterministic point removal. Units are arbitrary. PLY is an ordinary ASCII vertex-color point cloud, not a Gaussian splat.
