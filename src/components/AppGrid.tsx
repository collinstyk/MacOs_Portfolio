import { TOUCH_GRID_APPS } from "@constants/touchApps";
import { useTouchAppStore } from "@store/touchApp";

export default function AppGrid() {
  const openApp = useTouchAppStore((state) => state.openApp);

  return (
    <div className="app-grid">
      <div className="app-grid_container">
        {TOUCH_GRID_APPS.map(({ id, name, icon, enabled }) => (
          <div key={id} className="relative flex flex-col items-center justify-center">
            <button
              type="button"
              className="app-icon"
              aria-label={`Open ${name}`}
              disabled={!enabled}
              onClick={() => enabled && openApp(id)}
            >
              <img src={`/images/${icon}`} alt="" loading="lazy" />
            </button>
            <p>{name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
