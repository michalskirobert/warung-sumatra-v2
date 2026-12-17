import { getT } from "../../../features/i18n/server";
import type { Metadata } from "next";
import PrintableMenu from "../../../components/menu/printable-menu";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT();
  return { title: t("print.title"), alternates: { canonical: "/menu/druk" } };
}

export default function PrintableMenuRoute() {
  return <PrintableMenu />;
}
