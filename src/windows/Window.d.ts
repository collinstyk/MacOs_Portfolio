import { type ReactElement, type ReactNode } from "react";
import type { WindowKey } from "@store/window";
declare function Window({ children, windowKey, }: {
    children: ReactNode;
    windowKey: WindowKey;
}): import("react/jsx-runtime").JSX.Element;
declare namespace Window {
    var Wrapper: ({ children }: {
        children: ReactNode;
    }) => import("react/jsx-runtime").JSX.Element;
    var Close: ({ children, }: {
        children: ReactElement<{
            onClick?: () => void;
        }>;
    }) => ReactElement<{
        onClick?: () => void;
    }, string | import("react").JSXElementConstructor<any>>;
}
export default Window;
