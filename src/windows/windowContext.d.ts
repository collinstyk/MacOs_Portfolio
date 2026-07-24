import type { WindowKey, WindowState } from "@store/window";
declare const WindowContext: import("react").Context<{
    state: WindowState;
    windowKey: WindowKey;
} | null>;
export default WindowContext;
