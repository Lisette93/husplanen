import { notFound } from "next/navigation";
import { getAtgardById } from "@/lib/data";
import { UppgiftsdetaljView } from "./UppgiftsdetaljView";

export default async function UppgiftsdetaljPage({ params }: PageProps<"/plan/[atgardId]">) {
  const { atgardId } = await params;
  const atgard = getAtgardById(atgardId);

  if (!atgard) notFound();

  return <UppgiftsdetaljView atgardId={atgard.id} />;
}
