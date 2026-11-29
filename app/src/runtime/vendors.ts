// @ts-nocheck
/*
 * Un-bundled third-party npm dependencies (replaced 2.0 MB of inlined Closure IIFEs)
 */
import React from "react";
import * as ReactDOMCompat from "react-dom";
import { createRoot, hydrateRoot } from "react-dom/client";
import lodash from "lodash";
import katex from "katex";
import ELK from "elkjs/lib/elk.bundled.js";

const ReactDOM = {
  ...ReactDOMCompat,
  createRoot,
  hydrateRoot,
};

// Expose on globalThis for compatibility with any shims/embedded scripts
if (typeof globalThis !== "undefined") {
  (globalThis as any).React = React;
  (globalThis as any).ReactDOM = ReactDOM;
  (globalThis as any)._ = lodash;
  (globalThis as any).katex = katex;
  (globalThis as any).ELK = ELK;
}

export { React, ReactDOM, lodash, katex, ELK };
