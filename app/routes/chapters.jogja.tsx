import type { MetaFunction } from "react-router";
import { Jogja } from "../meja/Meja";

export const meta: MetaFunction = () => [
  { title: "VFC Jogja — Komunitas Yogyakarta" },
  {
    name: "description",
    content:
      "Kenalan dengan komunitas pertama VFC di Jogja dan cari kafe untuk ngopi bareng.",
  },
];

export default function Page() {
  return <Jogja />;
}
