import { Check, Flag } from "lucide-react";
import { TECH_STACKS } from "@constants";
import AppScreen from "./AppScreen";

export default function Terminal() {
  return (
    <AppScreen>
      <AppScreen.Root className="terminal-screen">
        <AppScreen.Header title="Skills" />
        <AppScreen.Content>
          <div className="terminal-panel">
            <p><strong>@collins %</strong> show tech stack</p>
            <ul>
              {TECH_STACKS.map(({ category, items }) => (
                <li key={category}><div><Check aria-hidden="true" /><h2>{category}</h2></div><p>{items.join(" · ")}</p></li>
              ))}
            </ul>
            <div className="terminal-success"><p><Check /> {TECH_STACKS.length} of {TECH_STACKS.length} stacks loaded successfully.</p><p><Flag /> Render time: 6ms</p></div>
          </div>
        </AppScreen.Content>
      </AppScreen.Root>
    </AppScreen>
  );
}
