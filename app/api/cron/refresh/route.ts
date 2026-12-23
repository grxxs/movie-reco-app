import { refreshProductions } from "@/app/lib/database/refresh-productions";

export const maxDuration = 300;
export const fetchCache = "force-no-store";

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  const authorization = request.headers.get("authorization");

  if (!secret || authorization !== `Bearer ${secret}`) {
    return new Response("Unauthorized", { status: 401 });
  }

  const result = await refreshProductions();
  return Response.json(result);
}
