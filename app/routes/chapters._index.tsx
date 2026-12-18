import type { MetaFunction } from "react-router";
import { Chapters } from "../meja/Meja";

export const meta: MetaFunction = () => [
  { title: "Komunitas — Vibe From Cafe" },
  {
    name: "description",
    content:
      "Cari grup VFC di Jogja, Solo, Bandung, Surabaya–Malang, Jabodetabek, atau Kuala Lumpur.",
  },
];

export default function Page() {
  return <Chapters />;
}
