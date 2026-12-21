import { useEffect } from "react";
import { isProductionSite, loadAnalytics } from "./analytics.js";

const clarityProjectId = "zk587fqpuf";

function loadAds() {
  if (document.getElementById("mydocpro-ads")) return;
  const script = document.createElement("script");
  script.id = "mydocpro-ads";
  script.async = true;
  script.crossOrigin = "anonymous";
  script.src =
    "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4905030687832208";
  document.head.appendChild(script);
}

function loadClarity() {
  if (document.getElementById("mydocpro-clarity-loader")) return;
  window.clarity ??= function () {
    (window.clarity.q ??= []).push(arguments);
  };
  // No visitor cookie consent is collected yet; keep Clarity in limited mode.
  window.clarity("consentv2", {
    ad_Storage: "denied",
    analytics_Storage: "denied",
  });

  const script = document.createElement("script");
  script.id = "mydocpro-clarity-loader";
  script.async = true;
  script.src = `https://www.clarity.ms/tag/${clarityProjectId}?ref=bwt`;
  document.head.appendChild(script);
}

export default function SiteScripts({ includeClarity }) {
  useEffect(() => {
    if (!isProductionSite()) return;
    const tasks = includeClarity
      ? [loadAds, loadAnalytics, loadClarity]
      : [loadAds, loadAnalytics];
    let pending = [];
    function cancel() {
      for (const id of pending) {
        if (window.requestIdleCallback) window.cancelIdleCallback(id);
        else clearTimeout(id);
      }
      pending = [];
    }
    function schedule() {
      cancel();
      if (!navigator.onLine || document.readyState !== "complete") return;
      for (const task of tasks) {
        pending.push(
          window.requestIdleCallback
            ? window.requestIdleCallback(task, { timeout: 1500 })
            : setTimeout(task, 0),
        );
      }
    }
    window.addEventListener("load", schedule);
    window.addEventListener("online", schedule);
    window.addEventListener("offline", cancel);
    schedule();
    return () => {
      cancel();
      window.removeEventListener("load", schedule);
      window.removeEventListener("online", schedule);
      window.removeEventListener("offline", cancel);
    };
  }, [includeClarity]);
  return null;
}
