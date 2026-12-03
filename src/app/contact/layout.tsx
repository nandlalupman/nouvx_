import { pageMetadata, pageGraph } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
export const metadata = pageMetadata("Contact NUOVX | Discuss Your AI Project", "Discuss your robotics, AI automation, or machine learning project with the NUOVX team.", "/contact");
export default function PageLayout({ children }: { children: React.ReactNode }) {
  return <><JsonLd data={pageGraph("/contact", "Contact", "Discuss your robotics, AI automation, or machine learning project with the NUOVX team.")} />{children}</>;
}
