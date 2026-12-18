import type { MetaFunction } from "react-router";
import { About } from "../meja/Meja";

export const meta: MetaFunction = () => [
  { title: "Tentang — Vibe From Cafe" },
  {
    name: "description",
    content:
      "VFC bermula waktu Zain mencari kafe buat kerja di Jogja dan mengajak orang lain ikut nimbrung.",
  },
];

export default function Page() {
  return <About />;
}
