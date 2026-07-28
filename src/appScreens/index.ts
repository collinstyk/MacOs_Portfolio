import type { ComponentType } from "react";
import type { TouchAppKey } from "@store/touchApp";
import AppStore from "./AppStore";
import Contact from "./Contact";
import Files from "./Files";
import Photos from "./Photos";
import Resume from "./Resume";
import Safari from "./Safari";
import Terminal from "./Terminal";

export const APP_SCREEN_COMPONENTS: Record<TouchAppKey, ComponentType> = {
  files: Files,
  safari: Safari,
  photos: Photos,
  contact: Contact,
  terminal: Terminal,
  resume: Resume,
  "app-store": AppStore,
};

export { AppStore, Contact, Files, Photos, Resume, Safari, Terminal };
