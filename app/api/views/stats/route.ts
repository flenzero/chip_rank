import { getViewStats, isAdminPassword } from "../../../lib/pageViews";

function toRouteErrorMessage(error: unknown) {
  const message = error instanceof Error ? error.message : "Unexpected error";
  if (message.includes("DB") || message.includes("D1")) {
    return "访问记录数据库不可用。请确认已绑定 D1，并完成部署。";
  }
  return message;
}

export async function GET(request: Request) {
  const password = new URL(request.url).searchParams.get("password");
  if (!isAdminPassword(password)) {
    return Response.json({ error: "密码错误" }, { status: 401 });
  }

  try {
    const stats = await getViewStats();
    return Response.json(stats);
  } catch (error) {
    return Response.json({ error: toRouteErrorMessage(error) }, { status: 500 });
  }
}
