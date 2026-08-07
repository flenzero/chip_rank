import type { Metadata } from "next";
import { ChipRankApp } from "./ChipRankApp";
import { TrackHomeView } from "./TrackHomeView";

export const metadata: Metadata = {
  title: "ChipRank 芯片性能与能效排行",
  description: "手机与电脑 CPU、GPU 的性能排行、能效排行和功耗曲线。",
};

export default function Home() {
  return (
    <>
      <TrackHomeView />
      <ChipRankApp />
    </>
  );
}
