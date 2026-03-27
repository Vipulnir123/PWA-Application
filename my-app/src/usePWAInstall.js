import { useEffect, useState, useRef } from "react";

export default function usePWAInstall() {
  const deferredPromptRef = useRef(null); // 🔥 IMPORTANT
  const [isInstalled, setIsInstalled] = useState(false);
  const [isInstallable, setIsInstallable] = useState(false);

  useEffect(() => {
    // ✅ Detect installed mode
    if (window.matchMedia("(display-mode: standalone)").matches) {
      setIsInstalled(true);
    }

    // ✅ BEFORE INSTALL PROMPT
    const handler = (e) => {
      console.log("🔥 beforeinstallprompt fired");

      e.preventDefault();

      deferredPromptRef.current = e; // store safely
      setIsInstallable(true);
    };

    // ✅ APP INSTALLED
    const installedHandler = () => {
      setIsInstalled(true);
      setIsInstallable(false);
      deferredPromptRef.current = null;
    };

    window.addEventListener("beforeinstallprompt", handler);
    window.addEventListener("appinstalled", installedHandler);

    return () => {
      window.removeEventListener("beforeinstallprompt", handler);
      window.removeEventListener("appinstalled", installedHandler);
    };
  }, []);

  // ✅ INSTALL FUNCTION (SAFE)
  const installApp = () => {
    const promptEvent = deferredPromptRef.current;

    if (!promptEvent) {
      console.log("❌ No install prompt available");
      return;
    }

    promptEvent.prompt();

    promptEvent.userChoice.then((choice) => {
      if (choice.outcome === "accepted") {
        console.log("✅ Installed");
      } else {
        console.log("❌ Rejected");
      }

      deferredPromptRef.current = null; // 🔥 VERY IMPORTANT
      setIsInstallable(false);
    });
  };

  return { installApp, isInstalled, isInstallable };
}