import { ConfigPage } from "@/components/dashboard/config-page";
import { requiredUser } from "@/lib/auth";
export default async function Config() {
  const user = await requiredUser();
  return <ConfigPage user={user} />;
}
