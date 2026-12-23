// hongye logo and its living version. No dependencies, no images, no randomness.
//
//   mount(el)                    finds its own size and its own light or dark
//   mount(el, { theme, mode })   theme: auto, light, dark    mode: auto, scene, mark
//   svg(theme)                   the logo as an SVG string
//
// src/theme.js     the two versions, and which one belongs where
// src/logo.js      the shape
// src/motion.js    timing and movement
// src/mount.js     placing it in a page
// src/renderer.js  drawing, with shaders.js, leaf-map.js and gl.js

export { mount } from "./src/mount.js";
export { svg, SHAPE } from "./src/logo.js";
export { THEMES, MODES, modeAt, resolveTheme, watchTheme } from "./src/theme.js";
export { SCENE, MARK, pose } from "./src/motion.js";
export { renderer } from "./src/renderer.js";
