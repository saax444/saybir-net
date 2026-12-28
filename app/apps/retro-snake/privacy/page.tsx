import AppBreadcrumb from "@/components/AppBreadcrumb";
import { createMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import RetroSnakeLegal from "@/components/RetroSnakeLegal";

export default function Page() { return <><AppBreadcrumb slug="retro-snake" name="Retro Snake" section="privacy" label="Gizlilik Politikası" /><RetroSnakeLegal documentID="privacy" /></>; }

export const metadata: Metadata = createMetadata({
  title: "Retro Snake Gizlilik Politikası | saybir.net",
  description: "Retro Snake oyununun gizlilik politikası.",
  path: "/apps/retro-snake/privacy",
  image: "/apps/retro-snake.png",
});
