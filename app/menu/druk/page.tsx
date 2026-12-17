import type { Metadata } from "next";
import PrintableMenu from "../../../components/menu/printable-menu";

export const metadata: Metadata = { title: "Menu do druku", alternates: { canonical: "/menu/druk" } };

export default function PrintableMenuRoute() {
  return <PrintableMenu />;
}
