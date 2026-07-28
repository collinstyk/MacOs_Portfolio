import type { ComponentProps, ReactNode } from "react";
import clsx from "clsx";
import { ChevronLeft } from "lucide-react";
import { useTouchAppStore } from "@store/touchApp";

interface AppScreenProps {
  children: ReactNode;
}

function AppScreen({ children }: AppScreenProps) {
  return children;
}

type RootProps = ComponentProps<"section">;

function Root({ className, children, ...props }: RootProps) {
  return (
    <section className={clsx("app-screen", className)} {...props}>
      {children}
    </section>
  );
}

interface HeaderProps extends Omit<ComponentProps<"header">, "title"> {
  onBack?: () => void;
  title: string;
  trailingAction?: ReactNode;
}

function Header({ onBack, title, trailingAction, className, ...props }: HeaderProps) {
  const closeApp = useTouchAppStore((state) => state.closeApp);

  return (
    <header className={clsx("app-screen-header", className)} {...props}>
      <button
        type="button"
        className="app-screen-back"
        onClick={onBack ?? closeApp}
        aria-label="Return to home screen"
      >
        <ChevronLeft aria-hidden="true" size={25} />
        <span>Home</span>
      </button>
      <h1>{title}</h1>
      <div className="app-screen-trailing">{trailingAction}</div>
    </header>
  );
}

type ContentProps = ComponentProps<"div">;

function Content({ children, className, ...props }: ContentProps) {
  return (
    <div className={clsx("app-screen-content", className)} {...props}>
      {children}
    </div>
  );
}

type FooterProps = ComponentProps<"footer">;

function Footer({ children, className, ...props }: FooterProps) {
  return (
    <footer className={clsx("app-screen-footer", className)} {...props}>
      {children}
    </footer>
  );
}

AppScreen.Root = Root;
AppScreen.Header = Header;
AppScreen.Content = Content;
AppScreen.Footer = Footer;

export default AppScreen;
