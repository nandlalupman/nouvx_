import { pageMetadata, pageGraph } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
export const metadata = pageMetadata("Contact NUOVX | Discuss Your AI Project", "Discuss your enterprise AI, computer vision, machine learning, NLP, robotics, or Cloud MLOps requirements with NUOVX.", "/contact");
export default function PageLayout({ children }: { children: React.ReactNode }) {
  return <><JsonLd data={pageGraph("/contact", "Contact", "Discuss your enterprise AI, computer vision, machine learning, NLP, robotics, or Cloud MLOps requirements with NUOVX.")} />{children}</>;
}
