import { pageMetadata, pageGraph } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
export const metadata = pageMetadata("About NUOVX | Enterprise AI & Deep-Tech Engineering", "Learn how NUOVX develops intelligent systems for robotics, AI automation, and machine learning.", "/about");
export default function PageLayout({ children }: { children: React.ReactNode }) {
  return <><JsonLd data={pageGraph("/about", "About", "Learn how NUOVX develops intelligent systems for robotics, AI automation, and machine learning.")} />{children}</>;
}
