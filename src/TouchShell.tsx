import { APP_SCREEN_COMPONENTS } from "@appScreens";
import { AppGrid, HomeScreenWidgets, StatusBar, TouchDock } from "@components";
import { useTouchAppStore } from "@store/touchApp";

export default function TouchShell() {
  const activeApp = useTouchAppStore((state) => state.activeApp);
  const ActiveScreen = activeApp ? APP_SCREEN_COMPONENTS[activeApp] : null;

  return (
    <div className="touch-shell">
      <StatusBar />
      {ActiveScreen ? (
        <div className="touch-app-stage" key={activeApp}>
          <ActiveScreen />
        </div>
      ) : (
        <div className="touch-home">
          <HomeScreenWidgets />
          <AppGrid />
          <TouchDock />
        </div>
      )}
    </div>
  );
}
