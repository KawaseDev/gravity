/*
 * Antigravity v2.34.0 — Pre-build Vite + React 18 + Tailwind CSS v4 Entry Point
 */
import "./styles/jetbox.css";
import "./styles/tailwind.css";
import "./runtime/vendors";

import { __initModule as init_01 } from "./modules/01_closure_runtime_and_contexts";
import { __initModule as init_02 } from "./modules/02_protobuf_schemas_a";
import { __initModule as init_03 } from "./modules/03_protobuf_schemas_b";
import { __initModule as init_04 } from "./modules/04_protobuf_xstate_diff";
import { __initModule as init_05 } from "./modules/05_connectrpc_services";
import { __initModule as init_06 } from "./modules/06_redux_settings_zod";
import { __initModule as init_07 } from "./modules/07_icons_and_svg_primitives";
import { __initModule as init_08 } from "./modules/08_ui_primitives_floating_date";
import { __initModule as init_09 } from "./modules/09_agent_state_and_modals";
import { __initModule as init_10 } from "./modules/10_window_render_artifacts";
import { __initModule as init_11 } from "./modules/11_tanstack_dnd_browser_history";
import { __initModule as init_12 } from "./modules/12_comments_find_editor";
import { __initModule as init_13 } from "./modules/13_dev_controls_and_flags";
import { __initModule as init_14 } from "./modules/14_terminal_settings_onboarding";
import { __initModule as init_15 } from "./modules/15_xterm_terminal_engine";
import { __initModule as init_16 } from "./modules/16_customizations_fastpick_sidebar";
import { __initModule as init_17 } from "./modules/17_markdown_unified_remark";
import { __initModule as init_18 } from "./modules/18_mcp_and_tool_cards";
import { __initModule as init_19 } from "./modules/19_onboarding_and_chat_steps_a";
import { __initModule as init_20 } from "./modules/20_chat_steps_and_diff_ui";
import { __initModule as init_21 } from "./modules/21_workflows_and_panels";
import { __initModule as init_22 } from "./modules/22_best_of_n_and_conversation_ui";
import { __initModule as init_23 } from "./modules/23_marketplace_and_plugins_ui";
import { __initModule as init_24 } from "./modules/24_voice_dock_and_hub_chrome";
import { __initModule as init_25 } from "./modules/25_craft_docs_and_artifact_views";
import { __initModule as init_26 } from "./modules/26_hub_app_and_theme_bootstrap";

// Execute module initializers in exact topological dependency order
init_01();
init_02();
init_03();
init_04();
init_05();
init_06();
init_07();
init_08();
init_09();
init_10();
init_11();
init_12();
init_13();
init_14();
init_15();
init_16();
init_17();
init_18();
init_19();
init_20();
init_21();
init_22();
init_23();
init_24();
init_25();
init_26();
