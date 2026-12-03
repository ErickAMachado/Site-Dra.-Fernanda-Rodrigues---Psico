import type { Metadata } from "next";
import CampaignLanding from "@/components/CampaignLanding";
import { adultCampaign } from "@/lib/campaignContent";

const title = "Psicoterapia para adultos em Hortolândia e online | Fernanda Rodrigues";
const description = "Atendimento psicológico para adultos com Fernanda Rodrigues, CRP 06/210733. Ansiedade, estresse, depressão, burnout e relações. Presencial e online.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, locale: "pt_BR", type: "website" },
};

export default function AdultCampaignPage() {
  return <CampaignLanding content={adultCampaign} />;
}
