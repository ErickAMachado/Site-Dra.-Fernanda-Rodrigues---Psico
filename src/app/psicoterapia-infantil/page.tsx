import type { Metadata } from "next";
import CampaignLanding from "@/components/CampaignLanding";
import { childCampaign } from "@/lib/campaignContent";

const title = "Psicoterapia infantil em Hortolândia | Fernanda Rodrigues";
const description = "Atendimento infantil presencial em Hortolândia com Fernanda Rodrigues, CRP 06/210733. Autismo, TDAH, emoções e rotina, com participação dos responsáveis.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, locale: "pt_BR", type: "website" },
};

export default function ChildCampaignPage() {
  return <CampaignLanding content={childCampaign} />;
}
