import { TOUCH_DOCK_APPS } from "@constants";

export default function TouchDock() {
  return (
    <div id="dock" className="dock">
      <div className="dock-container">
        {TOUCH_DOCK_APPS.map(
          ({ id, name, icon, showOnMobile }) => (
            <div key={id} className={`relative justify-center ${
              showOnMobile ? "flex" : "hidden sm:flex"
            }`}>
              <button type="button" className="dock-icon !size-20" aria-label={name} 
              onClick={() => {}}
              >
                <img
                  src={`/images/${icon}`}
                  alt={name}
                  loading="lazy"
                />
              </button>
            </div>
          ),
        )}
      </div>
    </div>
  );
}
