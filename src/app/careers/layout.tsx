import { pageMetadata, pageGraph } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
export const metadata = pageMetadata("Engineering Careers | NUOVX", "Explore engineering opportunities at NUOVX in artificial intelligence, computer vision, robotics, and cloud infrastructure.", "/careers");
export default function PageLayout({ children }: { children: React.ReactNode }) {
  return <><JsonLd data={pageGraph("/careers", "Careers", "Explore engineering opportunities at NUOVX in artificial intelligence, computer vision, robotics, and cloud infrastructure.")} />{children}</>;
}
