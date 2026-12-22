import { trustForTool } from "../src/trust-claims.js";
import { useLocale } from "./Locale.js";
export default function TrustBadges({ toolId, claims = trustForTool(toolId) }) {
  const { t } = useLocale();
  const badges = [
    toolId === "" && "Offline after setup",
    claims.free !== false && "100% Free",
    claims.noSignup !== false && "No sign-up",
    claims.noWatermark !== false && "No watermark",
    claims.limit || (claims.noDailyLimit !== false && "No daily limit"),
    claims.localFiles !== false && "Files never leave your device",
  ].filter(Boolean);
  return (
    <ul className="trust-badges" aria-label={t("Tool benefits")}>
      {badges.map((badge) => (
        <li
          key={badge}
          title={
            badge === claims.limit && claims.limitDetails
              ? t(claims.limitDetails)
              : undefined
          }
        >
          <span aria-hidden="true">✓</span>
          {t(badge)}
        </li>
      ))}
    </ul>
  );
}
