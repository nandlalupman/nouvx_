import { pageMetadata, pageGraph } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
export const metadata = pageMetadata("About NUOVX | Enterprise AI & Deep-Tech Engineering", "Learn about NUOVX, a deep-tech company building enterprise AI, computer vision, machine learning, NLP, robotics, and Cloud MLOps solutions.", "/about");
export default function PageLayout({ children }: { children: React.ReactNode }) {
  return <><JsonLd data={pageGraph("/about", "About", "Learn about NUOVX, a deep-tech company building enterprise AI, computer vision, machine learning, NLP, robotics, and Cloud MLOps solutions.")} />{children}</>;
}
