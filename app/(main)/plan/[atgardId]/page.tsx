import { UppgiftsdetaljView } from "./UppgiftsdetaljView";

/**
 * Åtgärder skapade i appen (t.ex. via dumpflödet) finns bara i klientens
 * RumDataContext, så id:t slås inte upp mot fixturen här — vyn sköter
 * "finns inte längre"-läget själv.
 */
export default async function UppgiftsdetaljPage({ params }: PageProps<"/plan/[atgardId]">) {
  const { atgardId } = await params;

  return <UppgiftsdetaljView atgardId={atgardId} />;
}
