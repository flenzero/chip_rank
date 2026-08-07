import { recordHomeView } from "../../lib/pageViews";

function toRouteErrorMessage(error: unknown) {
  const message = error instanceof Error ? error.message : "Unexpected error";
  if (message.includes("DB") || message.includes("D1")) {
    return "访问记录数据库不可用。请确认已绑定 D1（.openai/hosting.json 中 d1 为 DB），并完成部署。";
  }
  return message;
}

export async function POST(request: Request) {
  try {
    const result = await recordHomeView(request);
    return Response.json(result);
  } catch (error) {
    return Response.json({ error: toRouteErrorMessage(error) }, { status: 500 });
  }
}
