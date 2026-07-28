import type { TouchAppKey } from "@store/touchApp";

export interface TouchAppDefinition {
  id: TouchAppKey;
  name: string;
  icon: string;
  enabled: boolean;
  dock: boolean;
  showOnMobile: boolean;
}

export const TOUCH_APPS = [
  { id: "files", name: "Portfolio", icon: "files.png", enabled: true, dock: true, showOnMobile: true },
  { id: "safari", name: "Articles", icon: "safari.png", enabled: true, dock: true, showOnMobile: true },
  { id: "photos", name: "Gallery", icon: "photos.png", enabled: true, dock: true, showOnMobile: false },
  { id: "contact", name: "Get in touch", icon: "contact.png", enabled: true, dock: true, showOnMobile: true },
  { id: "terminal", name: "Skills", icon: "terminal.png", enabled: true, dock: true, showOnMobile: false },
  { id: "resume", name: "Resume", icon: "resume.png", enabled: true, dock: false, showOnMobile: true },
  { id: "app-store", name: "My Apps", icon: "app-store.png", enabled: true, dock: false, showOnMobile: true },
] as const satisfies readonly TouchAppDefinition[];

export const TOUCH_GRID_APPS = TOUCH_APPS;
export const TOUCH_DOCK_APPS = TOUCH_APPS.filter((app) => app.dock);
