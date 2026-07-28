import { TOUCH_DOCK_APPS } from "@constants/touchApps";
import { useTouchAppStore } from "@store/touchApp";

export default function TouchDock() {
  const openApp = useTouchAppStore((state) => state.openApp);

  return (
    <div id="dock" className="dock">
      <div className="dock-container">
        {TOUCH_DOCK_APPS.map(({ id, name, icon, showOnMobile, enabled }) => (
          <div
            key={id}
            className={`relative justify-center ${showOnMobile ? "flex" : "hidden sm:flex"}`}
          >
            <button
              type="button"
              className="dock-icon"
              aria-label={`Open ${name}`}
              disabled={!enabled}
              onClick={() => enabled && openApp(id)}
            >
              <img src={`/images/${icon}`} alt="" loading="lazy" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
