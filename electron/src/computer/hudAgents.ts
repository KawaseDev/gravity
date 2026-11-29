import { overlayLabel, overlayColorHex, overlayColorIndex, overlayDisplayName, DEFAULT_ACTOR } from "./overlay";
export const MAX_HUD_AGENTS = 6;
function appLabel(raw) {
    return raw && raw.trim() ? overlayLabel(raw) : '';
}
function row(actor, appName, mode, stopped = false, paused = false) {
    const id = actor.id.trim().slice(0, 128);
    const label = overlayLabel(actor.label ?? '');
    const app = appLabel(appName);
    const m = mode === 'foreground' ? 'foreground' : 'background';
    return {
        actorId: id,
        label,
        color: overlayColorHex(overlayColorIndex(id, actor.colorIndex)),
        appName: app,
        mode: m,
        stopped,
        text: `${overlayDisplayName(label)} · ${app || 'starting'} · ${stopped ? 'stopped' : paused ? 'paused' : m}`,
    };
}
/**
 * The rows to show: none while fenced (the HUD offers "Allow again");
 * Layer 2's agents when it reports them (working ones first, then stopped
 * ones; most recent first within each; deduplicated; at most
 * {@link MAX_HUD_AGENTS}); otherwise one row for the single agent while it is
 * active (Phase 2a). Layer 2 drops an agent when its lease ends.
 */
export function hudAgentRows(s) {
    if (s.paused) {
        return [];
    }
    if (s.agents) {
        const seen = new Set();
        return [...s.agents]
            .filter((a) => a && a.actor && typeof a.actor.id === 'string' && a.actor.id.trim())
            .sort((a, b) => Number(a.stopped === true) - Number(b.stopped === true) ||
            (b.lastActivityMs ?? 0) - (a.lastActivityMs ?? 0) ||
            a.actor.id.localeCompare(b.actor.id))
            .filter((a) => {
            const id = a.actor.id.trim();
            if (seen.has(id)) {
                return false;
            }
            seen.add(id);
            return true;
        })
            .slice(0, MAX_HUD_AGENTS)
            .map((a) => row(a.actor, a.appName, a.mode, a.stopped === true, a.paused === true));
    }
    return s.agentActive ? [row(DEFAULT_ACTOR, s.appName, s.mode)] : [];
}
/**
 * The HUD status text, counting only working agents: "n AGY agents working"
 * for several, the normal text for one (plus "(+k stopped)"), and "Agent
 * stopped" / "k agents stopped" when every listed agent is stopped.
 */
export function hudAgentsHeadline(text, rows) {
    const working = rows.filter((r) => !r.stopped).length;
    const stopped = rows.length - working;
    if (working > 1) {
        return `${working} AGY agents working`;
    }
    if (working === 0 && stopped > 0) {
        return stopped === 1 ? 'Agent stopped' : `${stopped} agents stopped`;
    }
    return stopped > 0 ? `${text} (+${stopped} stopped)` : text;
}
/**
 * Stable small integer tokens for the per-agent Stop buttons, so the HUD page
 * never sends an actor id back: a click names a token, and only a token of a
 * row on screen right now resolves (a stale click on a row that is gone does
 * nothing rather than stopping whoever took its place).
 */
export class HudAgentTokens {
    constructor() {
        this.next = 1;
        this.byId = new Map();
    }
    token(actorId) {
        let t = this.byId.get(actorId);
        if (t === undefined) {
            t = this.next++;
            this.byId.set(actorId, t);
        }
        return t;
    }
    /** The actor of `token` among `rows`, if it is still shown and working. */
    actorFor(token, rows) {
        return rows.find((r) => !r.stopped && this.byId.get(r.actorId) === token)
            ?.actorId;
    }
}
const STOP_AGENT = /^agy-hud:stop-agent:(\d{1,9})$/;
/** The token of a per-agent Stop console message, or undefined. */
export function stopAgentToken(message) {
    const m = STOP_AGENT.exec(message);
    return m ? Number(m[1]) : undefined;
}
