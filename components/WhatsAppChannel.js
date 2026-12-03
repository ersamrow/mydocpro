import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Button } from "./ui.js";
import styles from "./WhatsAppChannel.module.css";
import { useLocale } from "./Locale.js";

const channelUrl = "https://whatsapp.com/channel/0029Vb9UJoV0G0XlFoX2C53h";

export default function WhatsAppChannel({ visible = true }) {
  const { t } = useLocale();
  return (
    <div
      className={`${styles.slot} ${visible ? "" : styles.pending}`}
      aria-hidden={visible ? undefined : true}
    >
      <Button
        as="a"
        className={styles.button}
        href={channelUrl}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={visible ? undefined : -1}
      >
        <MessageCircle width={20} height={20} aria-hidden="true" />
        <span>{t("Join our WhatsApp channel")}</span>
        <ArrowUpRight width={16} height={16} aria-hidden="true" />
      </Button>
    </div>
  );
}
