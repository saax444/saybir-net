import AppBreadcrumb from "@/components/AppBreadcrumb";
import { createMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import RetroSnakeLegal from "@/components/RetroSnakeLegal";

export default function Page() { return <><AppBreadcrumb slug="retro-snake" name="Retro Snake" section="eula" label="Son Kullanıcı Lisans Sözleşmesi" /><RetroSnakeLegal documentID="eula" /></>; }

export const metadata: Metadata = createMetadata({
  title: "Retro Snake Son Kullanıcı Lisans Sözleşmesi | saybir.net",
  description: "Retro Snake son kullanıcı lisans sözleşmesi ve kullanım hakları.",
  path: "/apps/retro-snake/eula",
  image: "/apps/retro-snake.png",
});
