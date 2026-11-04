import ServicePage from "@/components/services/ServicePage";
import { getService } from "@/lib/services";
import { pageMetadata } from "@/lib/seo";
const service = getService("robotics")!;
export const metadata = pageMetadata(`${service.name} | NUOVX`, service.description, "/services/robotics");
export default function Page() { return <ServicePage slug="robotics" />; }
