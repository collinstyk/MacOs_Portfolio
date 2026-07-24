export type Location = {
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
type LocationState = {
    activeLocation: Location | null;
    setActiveLocation: (location: Location) => void;
    resetActiveLocation: () => void;
};
declare const useLocationStore: import("zustand").UseBoundStore<Omit<import("zustand").StoreApi<LocationState>, "setState"> & {
    setState(nextStateOrUpdater: LocationState | Partial<LocationState> | ((state: {
        activeLocation: {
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
                    href?: undefined | undefined;
                    imageUrl?: undefined | undefined;
                } | {
                    id: number;
                    name: string;
                    icon: string;
                    kind: string;
                    fileType: string;
                    href: string;
                    position: string;
                    description?: undefined | undefined;
                    imageUrl?: undefined | undefined;
                } | {
                    id: number;
                    name: string;
                    icon: string;
                    kind: string;
                    fileType: string;
                    position: string;
                    imageUrl: string;
                    description?: undefined | undefined;
                    href?: undefined | undefined;
                })[];
            }[];
        } | null;
        setActiveLocation: (location: Location) => void;
        resetActiveLocation: () => void;
    }) => void), shouldReplace?: false): void;
    setState(nextStateOrUpdater: LocationState | ((state: {
        activeLocation: {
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
                    href?: undefined | undefined;
                    imageUrl?: undefined | undefined;
                } | {
                    id: number;
                    name: string;
                    icon: string;
                    kind: string;
                    fileType: string;
                    href: string;
                    position: string;
                    description?: undefined | undefined;
                    imageUrl?: undefined | undefined;
                } | {
                    id: number;
                    name: string;
                    icon: string;
                    kind: string;
                    fileType: string;
                    position: string;
                    imageUrl: string;
                    description?: undefined | undefined;
                    href?: undefined | undefined;
                })[];
            }[];
        } | null;
        setActiveLocation: (location: Location) => void;
        resetActiveLocation: () => void;
    }) => void), shouldReplace: true): void;
}>;
export default useLocationStore;
