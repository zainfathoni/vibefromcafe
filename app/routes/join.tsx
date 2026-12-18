import type { MetaFunction } from "react-router";
import { Join } from "../meja/Meja";

export const meta: MetaFunction = () => [
  { title: "Gabung — Vibe From Cafe" },
  {
    name: "description",
    content:
      "Baru mau coba AI? Minta undangan grup WhatsApp Vibe From Cafe buat janjian ngopi di kotamu.",
  },
];

export default function Page() {
  return <Join />;
}
