import Image from "next/image";
import { Provider, TitleDetails } from "@/app/lib/definitions";

const MAX_PROVIDERS = 4;

function ProviderGroup({ label, list }: { label: string; list: Provider[] }) {
  const shown = list.slice(0, MAX_PROVIDERS);
  const hidden = list.slice(MAX_PROVIDERS);

  return (
    <div className="flex flex-row items-center gap-2">
      <span className="text-[15px] text-muted mr-1">{label}</span>
      {shown.map((provider) => (
        <Image
          key={provider.id}
          src={`https://image.tmdb.org/t/p/w92${provider.logoPath}`}
          alt={provider.name}
          title={provider.name}
          width={36}
          height={36}
          className="size-9 rounded"
        />
      ))}
      {hidden.length > 0 && (
        <span
          className="text-sm font-semibold text-muted"
          title={hidden.map((provider) => provider.name).join(", ")}
        >
          +{hidden.length}
        </span>
      )}
    </div>
  );
}

export default function WatchProviders({
  providers,
}: {
  providers: TitleDetails["providers"];
}) {
  const { streaming, rentOrBuy } = providers;

  if (streaming.length === 0 && rentOrBuy.length === 0) {
    return null;
  }

  return (
    <div>
      <h2 className="mb-3 text-xl font-bold">Gdzie obejrzeć</h2>
      <div className="flex flex-row flex-wrap items-center gap-x-3 gap-y-2">
        {streaming.length > 0 && (
          <ProviderGroup label="Streaming" list={streaming} />
        )}
        {streaming.length > 0 && rentOrBuy.length > 0 && (
          <span className="hidden sm:block w-px h-6 mx-1.5 bg-line/30" />
        )}
        {rentOrBuy.length > 0 && (
          <ProviderGroup label="Wypożycz / kup" list={rentOrBuy} />
        )}
      </div>
      <p className="mt-3 text-xs text-muted">Źródło: JustWatch</p>
    </div>
  );
}
