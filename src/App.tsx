import useMediaQuery from "@hooks/useMediaQuery";
import DesktopShell from "./DesktopShell";
import TouchShell from "./TouchShell";

const App = () => {
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  if (isDesktop === undefined) return null;

  return isDesktop ? <DesktopShell /> : <TouchShell />;
};

export default App;
