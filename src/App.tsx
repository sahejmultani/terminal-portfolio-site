import { createContext, useEffect, useState } from "react";
import { DefaultTheme, ThemeProvider } from "styled-components";
import { useTheme } from "./hooks/useTheme";
import GlobalStyle from "./components/styles/GlobalStyle";
import Portfolio, { ModeButton } from "./components/Portfolio";
import Terminal from "./components/Terminal";

export const themeContext = createContext<
  ((switchTheme: DefaultTheme) => void) | null
>(null);

function App() {
  // themes
  const { theme, themeLoaded, setMode } = useTheme();
  const [selectedTheme, setSelectedTheme] = useState(theme);

  const [gui, setGui] = useState(
    () => localStorage.getItem("portfolio-mode") !== "terminal"
  );
  const switchView = (next: boolean) => {
    setGui(next);
    localStorage.setItem("portfolio-mode", next ? "gui" : "terminal");
    if (window.location.hash)
      history.replaceState(null, "", location.pathname + location.search);
  };

  useEffect(() => {
    setSelectedTheme(theme);
  }, [themeLoaded]);

  // Update meta tag colors when switching themes
  useEffect(() => {
    const themeColor = theme.colors?.body;

    const metaThemeColor = document.querySelector("meta[name='theme-color']");
    const maskIcon = document.querySelector("link[rel='mask-icon']");
    const metaMsTileColor = document.querySelector(
      "meta[name='msapplication-TileColor']"
    );

    metaThemeColor && metaThemeColor.setAttribute("content", themeColor);
    metaMsTileColor && metaMsTileColor.setAttribute("content", themeColor);
    maskIcon && maskIcon.setAttribute("color", themeColor);
  }, [selectedTheme]);

  const themeSwitcher = (switchTheme: DefaultTheme) => {
    setSelectedTheme(switchTheme);
    setMode(switchTheme);
  };

  return (
    <>
      {!gui && (
        <h1 className="sr-only" aria-label="Terminal Portfolio">
          Terminal Portfolio
        </h1>
      )}
      {themeLoaded && (
        <ThemeProvider theme={selectedTheme}>
          <GlobalStyle />
          <themeContext.Provider value={themeSwitcher}>
            <div hidden={gui}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  paddingRight: "1.25rem",
                  height: "3rem",
                  alignItems: "end",
                }}
              >
                <ModeButton onClick={() => switchView(true)}>
                  ▦ Switch to GUI
                </ModeButton>
              </div>
              <Terminal active={!gui} openGui={() => switchView(true)} />
            </div>
            {gui && <Portfolio onTerminal={() => switchView(false)} />}
          </themeContext.Provider>
        </ThemeProvider>
      )}
    </>
  );
}

export default App;
