import { FaCheck } from "react-icons/fa";
import { ORDER_STAGES } from "../services/orderService";

export default function OrderTracker({ stageIndex, cancelled }) {
  if (cancelled) {
    return <div className="rounded-xl2 bg-maroon/20 border border-maroon px-4 py-3 text-maroonLight font-semibold">This order was cancelled.</div>;
  }
  return (
    <div className="flex flex-col gap-0">
      {ORDER_STAGES.map((stage, i) => {
        const done = i <= stageIndex;
        const isLast = i === ORDER_STAGES.length - 1;
        return (
          <div key={stage} className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border-2 transition-colors ${done ? "border-marigold bg-marigold text-ink" : "border-creamMuted/40 text-creamMuted"}`}>
                {done ? <FaCheck size={12} /> : <span className="text-xs">{i + 1}</span>}
              </div>
              {!isLast && <div className={`w-0.5 flex-1 min-h-[28px] ${i < stageIndex ? "bg-marigold" : "bg-creamMuted/30"}`} />}
            </div>
            <div className="pb-7">
              <p className={`font-semibold ${done ? "text-cream" : "text-creamMuted"}`}>{stage}</p>
              {i === stageIndex && !isLast && <p className="text-xs text-marigold">In progress…</p>}
              {i === stageIndex && isLast && <p className="text-xs text-leaf">Completed</p>}
            </div>
          </div>
        );
      })}
    </div>
  );
}
