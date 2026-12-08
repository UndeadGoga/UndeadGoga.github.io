import { DesktopShell } from "./desktop/DesktopShell";
import { PreferencesProvider } from "./preferences/context";
import "./styles/tokens.css";
import "./styles/globals.css";

export function App() {
  return <PreferencesProvider><DesktopShell /></PreferencesProvider>;
}
