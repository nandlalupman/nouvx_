import ServicePage from "@/components/services/ServicePage";
import { getService } from "@/lib/services";
import { pageMetadata } from "@/lib/seo";
const service = getService("artificial-intelligence")!;
export const metadata = pageMetadata(`${service.name} | NUOVX`, service.description, "/services/artificial-intelligence");
export default function Page() { return <ServicePage slug="artificial-intelligence" />; }
