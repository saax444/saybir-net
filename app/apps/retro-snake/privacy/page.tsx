import { createMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import RetroSnakeLegal from "@/components/RetroSnakeLegal";

export default function Page() { return <RetroSnakeLegal documentID="privacy" />; }

export const metadata: Metadata = createMetadata({
  title: "Retro Snake Gizlilik Politikası | saybir.net",
  description: "Retro Snake oyununun gizlilik politikası.",
  path: "/apps/retro-snake/privacy",
  image: "/apps/retro-snake.png",
});
