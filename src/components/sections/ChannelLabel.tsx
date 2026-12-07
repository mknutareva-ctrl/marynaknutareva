const labels = ["Telegram", "Email", "LinkedIn"] as const;

/**
 * Напис на кнопці каналу. Усі три назви лежать одна на одній, видно лише свою: так кожна кнопка
 * має ширину найдовшої, без заданих у пікселях розмірів. Невидимі назви скрінрідер не читає.
 */
export function ChannelLabel({ label }: { label: (typeof labels)[number] }) {
  return (
    <span className="grid justify-items-center">
      {labels.map((item) => (
        <span key={item} className={`col-start-1 row-start-1 ${item === label ? "" : "invisible"}`}>
          {item}
        </span>
      ))}
    </span>
  );
}
