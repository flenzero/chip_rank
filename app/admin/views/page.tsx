import type { Metadata } from "next";
import { ViewsAdmin } from "./ViewsAdmin";

export const metadata: Metadata = {
  title: "访问记录 · ChipRank",
  robots: { index: false, follow: false },
};

export default function AdminViewsPage() {
  return <ViewsAdmin />;
}
