import { AdminCounts } from "@/app/lib/definitions";
import { AscendingNumber } from "../list/ascending-number";

export function AdminCountsBar({ counts }: { counts: AdminCounts }) {
  return (
    <div className="flex flex-row divide-x divide-secondary divide-solid">
      <div className="flex flex-col items-center px-2">
        <AscendingNumber number={counts.users} />
        <p className="text-xs">UŻYTKOWNICY</p>
      </div>
      <div className="flex flex-col items-center px-2">
        <AscendingNumber number={counts.productions} />
        <p className="text-xs">TYTUŁY</p>
      </div>
      <div className="flex flex-col items-center px-2">
        <AscendingNumber number={counts.ratings} />
        <p className="text-xs">OCENY</p>
      </div>
    </div>
  );
}
