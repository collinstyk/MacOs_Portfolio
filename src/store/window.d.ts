export type FileData = {
    id: number;
    name: string;
    icon: string;
    kind: string;
    fileType: string;
    href: string;
    position: string;
    subtitle: string;
    image: string;
    imageUrl: string;
    description: string[];
};
export type WindowData = FileData & {
    children: FileData[];
};
type WindowType = {
    isOpen: boolean;
    zIndex: number;
    data: WindowData | null;
};
export type WindowKey = "finder" | "contact" | "resume" | "safari" | "photos" | "terminal" | "txtfile" | "imgfile";
type WindowsType = Record<WindowKey, WindowType>;
export interface WindowState {
    windows: WindowsType;
    nextZIndex: number;
    openWindow: (windowKey: WindowKey, data?: WindowData | null) => void;
    closeWindow: (windowKey: WindowKey) => void;
    focusWindow: (windowKey: WindowKey) => void;
}
declare const useWindowStore: import("zustand").UseBoundStore<Omit<import("zustand").StoreApi<WindowState>, "setState"> & {
    setState(nextStateOrUpdater: WindowState | Partial<WindowState> | ((state: {
        windows: {
            finder: {
                isOpen: boolean;
                zIndex: number;
                data: {
                    id: number;
                    name: string;
                    icon: string;
                    kind: string;
                    fileType: string;
                    href: string;
                    position: string;
                    subtitle: string;
                    image: string;
                    imageUrl: string;
                    description: string[];
                    children: {
                        id: number;
                        name: string;
                        icon: string;
                        kind: string;
                        fileType: string;
                        href: string;
                        position: string;
                        subtitle: string;
                        image: string;
                        imageUrl: string;
                        description: string[];
                    }[];
                } | null;
            };
            contact: {
                isOpen: boolean;
                zIndex: number;
                data: {
                    id: number;
                    name: string;
                    icon: string;
                    kind: string;
                    fileType: string;
                    href: string;
                    position: string;
                    subtitle: string;
                    image: string;
                    imageUrl: string;
                    description: string[];
                    children: {
                        id: number;
                        name: string;
                        icon: string;
                        kind: string;
                        fileType: string;
                        href: string;
                        position: string;
                        subtitle: string;
                        image: string;
                        imageUrl: string;
                        description: string[];
                    }[];
                } | null;
            };
            resume: {
                isOpen: boolean;
                zIndex: number;
                data: {
                    id: number;
                    name: string;
                    icon: string;
                    kind: string;
                    fileType: string;
                    href: string;
                    position: string;
                    subtitle: string;
                    image: string;
                    imageUrl: string;
                    description: string[];
                    children: {
                        id: number;
                        name: string;
                        icon: string;
                        kind: string;
                        fileType: string;
                        href: string;
                        position: string;
                        subtitle: string;
                        image: string;
                        imageUrl: string;
                        description: string[];
                    }[];
                } | null;
            };
            safari: {
                isOpen: boolean;
                zIndex: number;
                data: {
                    id: number;
                    name: string;
                    icon: string;
                    kind: string;
                    fileType: string;
                    href: string;
                    position: string;
                    subtitle: string;
                    image: string;
                    imageUrl: string;
                    description: string[];
                    children: {
                        id: number;
                        name: string;
                        icon: string;
                        kind: string;
                        fileType: string;
                        href: string;
                        position: string;
                        subtitle: string;
                        image: string;
                        imageUrl: string;
                        description: string[];
                    }[];
                } | null;
            };
            photos: {
                isOpen: boolean;
                zIndex: number;
                data: {
                    id: number;
                    name: string;
                    icon: string;
                    kind: string;
                    fileType: string;
                    href: string;
                    position: string;
                    subtitle: string;
                    image: string;
                    imageUrl: string;
                    description: string[];
                    children: {
                        id: number;
                        name: string;
                        icon: string;
                        kind: string;
                        fileType: string;
                        href: string;
                        position: string;
                        subtitle: string;
                        image: string;
                        imageUrl: string;
                        description: string[];
                    }[];
                } | null;
            };
            terminal: {
                isOpen: boolean;
                zIndex: number;
                data: {
                    id: number;
                    name: string;
                    icon: string;
                    kind: string;
                    fileType: string;
                    href: string;
                    position: string;
                    subtitle: string;
                    image: string;
                    imageUrl: string;
                    description: string[];
                    children: {
                        id: number;
                        name: string;
                        icon: string;
                        kind: string;
                        fileType: string;
                        href: string;
                        position: string;
                        subtitle: string;
                        image: string;
                        imageUrl: string;
                        description: string[];
                    }[];
                } | null;
            };
            txtfile: {
                isOpen: boolean;
                zIndex: number;
                data: {
                    id: number;
                    name: string;
                    icon: string;
                    kind: string;
                    fileType: string;
                    href: string;
                    position: string;
                    subtitle: string;
                    image: string;
                    imageUrl: string;
                    description: string[];
                    children: {
                        id: number;
                        name: string;
                        icon: string;
                        kind: string;
                        fileType: string;
                        href: string;
                        position: string;
                        subtitle: string;
                        image: string;
                        imageUrl: string;
                        description: string[];
                    }[];
                } | null;
            };
            imgfile: {
                isOpen: boolean;
                zIndex: number;
                data: {
                    id: number;
                    name: string;
                    icon: string;
                    kind: string;
                    fileType: string;
                    href: string;
                    position: string;
                    subtitle: string;
                    image: string;
                    imageUrl: string;
                    description: string[];
                    children: {
                        id: number;
                        name: string;
                        icon: string;
                        kind: string;
                        fileType: string;
                        href: string;
                        position: string;
                        subtitle: string;
                        image: string;
                        imageUrl: string;
                        description: string[];
                    }[];
                } | null;
            };
        };
        nextZIndex: number;
        openWindow: (windowKey: WindowKey, data?: WindowData | null) => void;
        closeWindow: (windowKey: WindowKey) => void;
        focusWindow: (windowKey: WindowKey) => void;
    }) => void), shouldReplace?: false): void;
    setState(nextStateOrUpdater: WindowState | ((state: {
        windows: {
            finder: {
                isOpen: boolean;
                zIndex: number;
                data: {
                    id: number;
                    name: string;
                    icon: string;
                    kind: string;
                    fileType: string;
                    href: string;
                    position: string;
                    subtitle: string;
                    image: string;
                    imageUrl: string;
                    description: string[];
                    children: {
                        id: number;
                        name: string;
                        icon: string;
                        kind: string;
                        fileType: string;
                        href: string;
                        position: string;
                        subtitle: string;
                        image: string;
                        imageUrl: string;
                        description: string[];
                    }[];
                } | null;
            };
            contact: {
                isOpen: boolean;
                zIndex: number;
                data: {
                    id: number;
                    name: string;
                    icon: string;
                    kind: string;
                    fileType: string;
                    href: string;
                    position: string;
                    subtitle: string;
                    image: string;
                    imageUrl: string;
                    description: string[];
                    children: {
                        id: number;
                        name: string;
                        icon: string;
                        kind: string;
                        fileType: string;
                        href: string;
                        position: string;
                        subtitle: string;
                        image: string;
                        imageUrl: string;
                        description: string[];
                    }[];
                } | null;
            };
            resume: {
                isOpen: boolean;
                zIndex: number;
                data: {
                    id: number;
                    name: string;
                    icon: string;
                    kind: string;
                    fileType: string;
                    href: string;
                    position: string;
                    subtitle: string;
                    image: string;
                    imageUrl: string;
                    description: string[];
                    children: {
                        id: number;
                        name: string;
                        icon: string;
                        kind: string;
                        fileType: string;
                        href: string;
                        position: string;
                        subtitle: string;
                        image: string;
                        imageUrl: string;
                        description: string[];
                    }[];
                } | null;
            };
            safari: {
                isOpen: boolean;
                zIndex: number;
                data: {
                    id: number;
                    name: string;
                    icon: string;
                    kind: string;
                    fileType: string;
                    href: string;
                    position: string;
                    subtitle: string;
                    image: string;
                    imageUrl: string;
                    description: string[];
                    children: {
                        id: number;
                        name: string;
                        icon: string;
                        kind: string;
                        fileType: string;
                        href: string;
                        position: string;
                        subtitle: string;
                        image: string;
                        imageUrl: string;
                        description: string[];
                    }[];
                } | null;
            };
            photos: {
                isOpen: boolean;
                zIndex: number;
                data: {
                    id: number;
                    name: string;
                    icon: string;
                    kind: string;
                    fileType: string;
                    href: string;
                    position: string;
                    subtitle: string;
                    image: string;
                    imageUrl: string;
                    description: string[];
                    children: {
                        id: number;
                        name: string;
                        icon: string;
                        kind: string;
                        fileType: string;
                        href: string;
                        position: string;
                        subtitle: string;
                        image: string;
                        imageUrl: string;
                        description: string[];
                    }[];
                } | null;
            };
            terminal: {
                isOpen: boolean;
                zIndex: number;
                data: {
                    id: number;
                    name: string;
                    icon: string;
                    kind: string;
                    fileType: string;
                    href: string;
                    position: string;
                    subtitle: string;
                    image: string;
                    imageUrl: string;
                    description: string[];
                    children: {
                        id: number;
                        name: string;
                        icon: string;
                        kind: string;
                        fileType: string;
                        href: string;
                        position: string;
                        subtitle: string;
                        image: string;
                        imageUrl: string;
                        description: string[];
                    }[];
                } | null;
            };
            txtfile: {
                isOpen: boolean;
                zIndex: number;
                data: {
                    id: number;
                    name: string;
                    icon: string;
                    kind: string;
                    fileType: string;
                    href: string;
                    position: string;
                    subtitle: string;
                    image: string;
                    imageUrl: string;
                    description: string[];
                    children: {
                        id: number;
                        name: string;
                        icon: string;
                        kind: string;
                        fileType: string;
                        href: string;
                        position: string;
                        subtitle: string;
                        image: string;
                        imageUrl: string;
                        description: string[];
                    }[];
                } | null;
            };
            imgfile: {
                isOpen: boolean;
                zIndex: number;
                data: {
                    id: number;
                    name: string;
                    icon: string;
                    kind: string;
                    fileType: string;
                    href: string;
                    position: string;
                    subtitle: string;
                    image: string;
                    imageUrl: string;
                    description: string[];
                    children: {
                        id: number;
                        name: string;
                        icon: string;
                        kind: string;
                        fileType: string;
                        href: string;
                        position: string;
                        subtitle: string;
                        image: string;
                        imageUrl: string;
                        description: string[];
                    }[];
                } | null;
            };
        };
        nextZIndex: number;
        openWindow: (windowKey: WindowKey, data?: WindowData | null) => void;
        closeWindow: (windowKey: WindowKey) => void;
        focusWindow: (windowKey: WindowKey) => void;
    }) => void), shouldReplace: true): void;
}>;
export default useWindowStore;
