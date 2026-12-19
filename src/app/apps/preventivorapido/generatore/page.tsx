import { permanentRedirect } from "next/navigation";
import { PREVENTIVO_GENERATOR_PATH } from "@/config/preventivo-generator";

export default function PreventivoRapidoGeneratoreAliasPage() {
  permanentRedirect(PREVENTIVO_GENERATOR_PATH);
}
