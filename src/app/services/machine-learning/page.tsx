import ServicePage from "@/components/services/ServicePage";
import { getService } from "@/lib/services";
import { pageMetadata } from "@/lib/seo";
const service = getService("machine-learning")!;
export const metadata = pageMetadata(`${service.name} | NUOVX`, service.description, "/services/machine-learning");
export default function Page() { return <ServicePage slug="machine-learning" />; }
