import AppBreadcrumb from "@/components/AppBreadcrumb";
import { createMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import RetroSnakeLegal from "@/components/RetroSnakeLegal";

export default function Page() { return <><AppBreadcrumb slug="retro-snake" name="Retro Snake" section="terms" label="Kullanım Koşulları" /><RetroSnakeLegal documentID="terms" /></>; }

export const metadata: Metadata = createMetadata({
  title: "Retro Snake Kullanım Koşulları | saybir.net",
  description: "Retro Snake oyununun kullanım koşulları.",
  path: "/apps/retro-snake/terms",
  image: "/apps/retro-snake.png",
});
