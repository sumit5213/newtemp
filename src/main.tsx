import { StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router } from "react-router";
import "./index.css";
import "swiper/swiper-bundle.css";
import "flatpickr/dist/flatpickr.css";
import App from "./App.tsx";
import { AppWrapper } from "./components/common/PageMeta.tsx";
import { ThemeProvider } from "./context/ThemeContext.tsx";
import { NavigationProvider } from "./context/NavigationContext.tsx";
import { Provider } from "react-redux";
import { store } from "./redux/store";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Suspense
      fallback={
        <div className="flex h-screen items-center justify-center">
          Loading...
        </div>
      }
    >
      <Provider store={store}>
          <ThemeProvider>
            <NavigationProvider>
              <Router>
                <AppWrapper>
                  <App />
                </AppWrapper>
              </Router>
            </NavigationProvider>
          </ThemeProvider>
      </Provider>
    </Suspense>
  </StrictMode>,
);