import { tools } from "../src/tools.js";
import { loadAnalyticsWorker } from "./analytics-worker.js";

const measurementId = "G-YZZFKYVDF4";
const toolIds = new Set(tools.map(([id]) => id));

export function isProductionSite() {
  return (
    typeof window !== "undefined" &&
    ["mydocpro.co.in", "www.mydocpro.co.in"].includes(window.location.hostname)
  );
}

export function loadAnalytics() {
  if (document.getElementById("mydocpro-analytics-loader")) return;
  window.dataLayer ??= [];
  window.gtag ??= function () {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", measurementId);

  const tag = document.createElement("script");
  tag.id = "mydocpro-analytics-loader";
  tag.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  tag.async = true;
  if (!window.isSecureContext || !navigator.serviceWorker || !window.Worker) {
    document.head.appendChild(tag);
    return;
  }
  loadAnalyticsWorker(tag);
}

function sendToolEvent(name, toolId) {
  if (!isProductionSite() || !navigator.onLine || !toolIds.has(toolId)) return;
  try {
    // A fast export can finish before the scheduled idle callback.
    loadAnalytics();
    window.gtag("event", name, { tool_id: toolId });
  } catch {
    // A blocked analytics script must never interrupt an export or download.
  }
}

export function trackToolComplete(toolId) {
  sendToolEvent("tool_complete", toolId);
}

export function trackToolDownload(event, toolId) {
  if (event.defaultPrevented || event.currentTarget.protocol !== "blob:") return;
  sendToolEvent("tool_download", toolId);
}
