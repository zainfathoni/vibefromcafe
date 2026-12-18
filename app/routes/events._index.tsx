import type { MetaFunction } from "react-router";
import { Events } from "../meja/Meja";

export const meta: MetaFunction = () => [
  { title: "Acara — Vibe From Cafe" },
  {
    name: "description",
    content: "Cari jadwal ngopi bareng VFC untuk kenalan dan saling cerita.",
  },
];

export default function Page() {
  return <Events />;
}
