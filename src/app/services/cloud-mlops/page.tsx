import ServicePage from "@/components/services/ServicePage";
import { getService } from "@/lib/services";
import { pageMetadata } from "@/lib/seo";
const service = getService("cloud-mlops")!;
export const metadata = pageMetadata(`${service.name} | NUOVX`, service.description, "/services/cloud-mlops");
export default function Page() { return <ServicePage slug="cloud-mlops" />; }
