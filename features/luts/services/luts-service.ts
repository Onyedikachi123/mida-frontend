import { getLuts } from "@/lib/mock/luts";
import { mockDelay } from "@/lib/mock/delay";

export async function fetchLuts() {
  await mockDelay(300);
  return getLuts();
}
