/** Shared by every spot, so the 3D chunk is requested once. */
export const loadOwnerCharacter = () => import("./OwnerCharacter").then((m) => m.OwnerCharacter);

/** The model is ~2.4 MB: only fetch it unasked on larger screens unless the visitor is saving data. */
export function canAutoLoadOwner() {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  return (
    window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)").matches &&
    !connection?.saveData &&
    !/2g/.test(connection?.effectiveType ?? "")
  );
}
