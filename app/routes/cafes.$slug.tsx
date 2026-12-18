import { Cafe } from "../meja/Meja";
import { cafeLocation, findCafe } from "../meja/shared";
import type { Route } from "./+types/cafes.$slug";

export const meta: Route.MetaFunction = ({ data }) => {
  if (!data) {
    return [{ title: "Kafe tidak ditemukan — Vibe From Cafe" }];
  }
  return [
    { title: `${data.cafe.name} — Vibe From Cafe` },
    {
      name: "description",
      content: `${data.cafe.name}, ${cafeLocation(data.cafe)}. Cek kecepatan Wi-Fi, fasilitas, dan harga minuman.`,
    },
  ];
};

export function clientLoader({ params }: Route.ClientLoaderArgs) {
  const cafe = findCafe(params.slug);
  if (!cafe) throw new Response("Kafe tidak ditemukan", { status: 404 });
  return { cafe };
}

export default function CafeDetail({ loaderData }: Route.ComponentProps) {
  return <Cafe cafe={loaderData.cafe} />;
}
