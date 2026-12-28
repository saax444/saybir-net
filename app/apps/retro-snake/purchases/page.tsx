import AppBreadcrumb from "@/components/AppBreadcrumb";
import { createMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import RetroSnakeLegal from "@/components/RetroSnakeLegal";

export default function Page() { return <><AppBreadcrumb slug="retro-snake" name="Retro Snake" section="purchases" label="Satın Alma ve İade" /><RetroSnakeLegal documentID="purchases" /></>; }

export const metadata: Metadata = createMetadata({
  title: "Retro Snake Satın Alma ve İade | saybir.net",
  description: "Retro Snake uygulama içi satın alma ve iade koşulları.",
  path: "/apps/retro-snake/purchases",
  image: "/apps/retro-snake.png",
});
