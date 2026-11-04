import ServicePage from "@/components/services/ServicePage";
import { getService } from "@/lib/services";
import { pageMetadata } from "@/lib/seo";
const service = getService("computer-vision")!;
export const metadata = pageMetadata(`${service.name} | NUOVX`, service.description, "/services/computer-vision");
export default function Page() { return <ServicePage slug="computer-vision" />; }
