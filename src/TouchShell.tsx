import { AppGrid, AppScreen, HomeScreenWidgets, StatusBar, TouchDock } from "@components";

export default function TouchShell() {
  return (
    <div>
        <StatusBar/>
        <HomeScreenWidgets/>
        <AppGrid/>
        <TouchDock/>
        {/* <AppScreen/> */}
    </div>
  )
}
