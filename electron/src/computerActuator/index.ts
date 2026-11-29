/**
 * @fileoverview The computer action layer (Layer 2): register a computer
 * surface as the `computer` actuator. See registerComputerActuator.ts.
 * Hosts get registerComputerActuator and plain types only; the handler class
 * (its mutable state, execute()) stays inside the package.
 */

export { AGENT_COLOR_COUNT, BACKGROUND_CONFINEMENT_VERSION, COMPUTER_ACTUATOR_TYPE, COMPUTER_ACTUATOR_TYPE_VERSION, FOREGROUND_CONFINEMENT_VERSION, HANDLER_CONFINEMENT_VERSION, agentColorIndex } from "./computerOps";
export { registerComputerActuator } from "./registerComputerActuator";
export { ScriptRunner } from "./scriptRunner";
