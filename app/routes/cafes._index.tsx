import type { MetaFunction } from "react-router";
import { Cafes } from "../meja/Meja";

export const meta: MetaFunction = () => [
  { title: "Daftar kafe — Vibe From Cafe" },
  {
    name: "description",
    content:
      "Cari kafe untuk kerja dan ngopi bareng berdasarkan ulasan teman-teman VFC.",
  },
];

export default function Page() {
  return <Cafes />;
}
