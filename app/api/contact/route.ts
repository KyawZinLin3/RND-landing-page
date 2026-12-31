// Development only. Production routes POST to the private Railway Function.
import contact from "../../../functions/contact";

export const dynamic = "force-static";
export async function POST(request: Request) {
  return contact.fetch(request);
}
