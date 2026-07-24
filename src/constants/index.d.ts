declare const NAV_LINKS: {
    id: number;
    name: string;
    type: string;
}[];
declare const NAV_ICONS: {
    id: number;
    img: string;
}[];
declare const TOUCH_DOCK_APPS: {
    id: string;
    name: string;
    icon: string;
    canOpen: boolean;
    showOnMobile: boolean;
}[];
declare const DOCK_APPS: {
    id: string;
    name: string;
    icon: string;
    canOpen: boolean;
}[];
declare const GRID_APPS: {
    id: string;
    name: string;
    icon: string;
    canOpen: boolean;
}[];
declare const INITIAL_Z_INDEX = 1000;
declare const WINDOWS_CONFIG: {
    finder: {
        isOpen: boolean;
        zIndex: number;
        data: null;
    };
    contact: {
        isOpen: boolean;
        zIndex: number;
        data: null;
    };
    resume: {
        isOpen: boolean;
        zIndex: number;
        data: null;
    };
    safari: {
        isOpen: boolean;
        zIndex: number;
        data: null;
    };
    photos: {
        isOpen: boolean;
        zIndex: number;
        data: null;
    };
    terminal: {
        isOpen: boolean;
        zIndex: number;
        data: null;
    };
    txtfile: {
        isOpen: boolean;
        zIndex: number;
        data: null;
    };
    imgfile: {
        isOpen: boolean;
        zIndex: number;
        data: null;
    };
};
declare const TECH_STACKS: {
    category: string;
    items: string[];
}[];
declare const BLOG_POSTS: {
    id: number;
    date: string;
    title: string;
    image: string;
    link: string;
}[];
declare const SOCIALS: {
    id: number;
    text: string;
    icon: string;
    bg: string;
    link: string;
}[];
export { NAV_LINKS, NAV_ICONS, TOUCH_DOCK_APPS, DOCK_APPS, GRID_APPS, INITIAL_Z_INDEX, WINDOWS_CONFIG, TECH_STACKS, BLOG_POSTS, SOCIALS, };
export declare const locations: {
    work: {
        id: number;
        type: string;
        name: string;
        icon: string;
        kind: string;
        children: {
            id: number;
            name: string;
            icon: string;
            kind: string;
            position: string;
            windowPosition: string;
            children: ({
                id: number;
                name: string;
                icon: string;
                kind: string;
                fileType: string;
                position: string;
                description: string[];
                href?: undefined;
                imageUrl?: undefined;
            } | {
                id: number;
                name: string;
                icon: string;
                kind: string;
                fileType: string;
                href: string;
                position: string;
                description?: undefined;
                imageUrl?: undefined;
            } | {
                id: number;
                name: string;
                icon: string;
                kind: string;
                fileType: string;
                position: string;
                imageUrl: string;
                description?: undefined;
                href?: undefined;
            })[];
        }[];
    };
    about: {
        id: number;
        type: string;
        name: string;
        icon: string;
        kind: string;
        children: ({
            id: number;
            name: string;
            icon: string;
            kind: string;
            fileType: string;
            position: string;
            imageUrl: string;
            subtitle?: undefined;
            image?: undefined;
            description?: undefined;
        } | {
            id: number;
            name: string;
            icon: string;
            kind: string;
            fileType: string;
            position: string;
            subtitle: string;
            image: string;
            description: string[];
            imageUrl?: undefined;
        })[];
    };
    resume: {
        id: number;
        type: string;
        name: string;
        icon: string;
        kind: string;
        children: {
            id: number;
            name: string;
            icon: string;
            kind: string;
            fileType: string;
            href: string;
        }[];
    };
    trash: {
        id: number;
        type: string;
        name: string;
        icon: string;
        kind: string;
        children: {
            id: number;
            name: string;
            icon: string;
            kind: string;
            fileType: string;
            position: string;
            imageUrl: string;
        }[];
    };
};
