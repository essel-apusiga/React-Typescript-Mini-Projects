import Badge from "../../atoms/badge/Badge";
import ModeToggler from "../../atoms/toggler/Toggler";

type ExtensionProps = {
  logo?: string;
  name?: string;
  description?: string;
  handleRemove?: () => void;
  handleEnable?: (state: boolean) => void;
  isActive?: boolean;
};

export default function Extension({
  logo,
  description,
  name,
  handleRemove,
  handleEnable,
  isActive
}: Readonly<ExtensionProps>) {
  return (
    <article
      className="bg-gray-800 w-full rounded-[8px] border border-gray-500 py-4 px-4 space-y-6"
      aria-labelledby={`${name}-heading`}
    >
      <header className="flex justify-between items-start gap-4">
        {logo && (
          <img
            src={logo}
            alt={`${name ?? "Extension"} logo`}
            className="object-center w-12 h-12"
          />
        )}
        <section className="flex-1">
          <h2
            id={`${name}-heading`}
            className="text-xl font-NotoSansBold text-white"
          >
            {name}
          </h2>
          <p className="text-gray-400 font-NotoSansRegular">{description}</p>
        </section>
      </header>

      <footer className="flex items-center justify-between">
        <Badge
          variant="default"
          className="!bg-gray-700"
          onClick={handleRemove}
          aria-label={`Remove ${name}`}
        >
          Remove
        </Badge>
        <ModeToggler
          handleEnable={handleEnable}
          aria-label={`Toggle ${name} extension`}
          enabled={isActive}

        />
      </footer>
    </article>
  );
}
