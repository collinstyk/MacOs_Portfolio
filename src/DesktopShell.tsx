/* eslint-disable @typescript-eslint/ban-ts-comment */
import gsap from "gsap";
// @ts-ignore
import { Draggable } from "gsap/Draggable";

import { Navbar, Welcome, DesktopDock } from "@components";
import {
  Contact,
  Finder,
  Image,
  Resume,
  Safari,
  Terminal,
  Text,
} from "@windows";

gsap.registerPlugin(Draggable);

export default function DesktopShell() {
  return (
    <div>
      <Navbar />
      <Welcome />
      <DesktopDock />

      <Terminal />
      <Safari />
      <Finder />
      <Resume />
      <Contact />

      <Text />
      <Image />
    </div>
  );
}
