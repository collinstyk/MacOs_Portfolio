import dayjs from "dayjs";
import { Battery, Signal, Wifi } from "lucide-react";
import React from "react";

const STATUSBAR_ICONS = [
  {
    id: 1,
    name: "signal",
    img:  <svg
      xmlns="http://www.w3.org/2000/svg"
      height="24px"
      viewBox="0 -960 960 960"
      width="24px"
      fill="currentColor"
    >
      <path d="M60-160v-320h120v320H60Zm240 0v-420h120v420H300Zm240 0v-520h120v520H540Zm240 0v-640h120v640H780Z" />
    </svg>,
  },
  {
    id: 2,
    name: "wifi",
    img: <svg
      xmlns="http://www.w3.org/2000/svg"
      height="24px"
      viewBox="0 -960 960 960"
      width="24px"
      fill="currentColor"
    >
      <path d="M409-149q-29-29-29-71t29-71q29-29 71-29t71 29q29 29 29 71t-29 71q-29 29-71 29t-71-29ZM254-346l-84-86q59-59 138.5-93.5T480-560q92 0 171.5 35T790-430l-84 84q-44-44-102-69t-124-25q-66 0-124 25t-102 69ZM84-516 0-600q92-94 215-147t265-53q142 0 265 53t215 147l-84 84q-77-77-178.5-120.5T480-680q-116 0-217.5 43.5T84-516Z" />
    </svg>,
  },
  {
    id: 3,
    name: "battery",
    img: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        height="24px"
        viewBox="0 -960 960 960"
        width="24px"
        fill="currentColor"
      >
        <path d="M160-240q-50 0-85-35t-35-85v-240q0-50 35-85t85-35h540q50 0 85 35t35 85v240q0 50-35 85t-85 35H160Zm0-80h540q17 0 28.5-11.5T740-360v-240q0-17-11.5-28.5T700-640H160q-17 0-28.5 11.5T120-600v240q0 17 11.5 28.5T160-320Zm700-60v-200h20q17 0 28.5 11.5T920-540v120q0 17-11.5 28.5T880-380h-20Zm-700 20v-240h480v240H160Z" />
      </svg>
    ),
  },
];

export default function StatusBar() {
  return (
    <header className="status-bar">
      <div>
        <time>{dayjs().format("h:mm A")}</time>
        <time>{dayjs().format("ddd MMM D")}</time>
      </div>

      <ul>
        {STATUSBAR_ICONS.map(({ id, img }) => (
          <li key={id}>{img}</li>
        ))}
      </ul>
    </header>
  );
}
