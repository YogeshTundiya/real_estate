import { readStore } from "@/lib/store";
import { PrayagElysiumMotionView } from "@/components/projects/PrayagElysiumMotionView";

export const metadata = {
  title: "Prayag Elysium — Flagship Project in Bhavnagar",
  description:
    "Prayag Elysium by Eternal Realty India Private Limited — 1, 2 & 3 BHK residential apartments and commercial shops beside ISKCON Temple, Bhavnagar–Sidsar Road, near Leela Circle.",
};

export const dynamic = "force-dynamic";

export default async function PrayagElysiumPage() {
  const store = await readStore();
  return <PrayagElysiumMotionView units={store.inventory} />;
}
