import ServicePage from "@/components/services/ServicePage";
import { getService } from "@/lib/services";
import { pageMetadata } from "@/lib/seo";
const service = getService("natural-language-processing")!;
export const metadata = pageMetadata(`${service.name} | NUOVX`, service.description, "/services/natural-language-processing");
export default function Page() { return <ServicePage slug="natural-language-processing" />; }
