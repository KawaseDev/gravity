// @ts-nocheck
/*
 * Cross-module mutable runtime state (20 bindings reassigned across ES module boundaries).
 * ES Module named imports are read-only live bindings, so cross-module mutable vars live here.
 */
export const __S: Record<string, any> = {};
