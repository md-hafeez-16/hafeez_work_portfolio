import { API_VIEWS, type ApiView } from "@/lib/profile"

export const dynamic = "force-static"

export function generateStaticParams() {
  return Object.keys(API_VIEWS).map((view) => ({ view }))
}

export async function GET(_req: Request, { params }: { params: Promise<{ view: string }> }) {
  const { view } = await params
  if (!(view in API_VIEWS)) return Response.json({ error: "not_found", views: Object.keys(API_VIEWS) }, { status: 404 })
  return Response.json(API_VIEWS[view as ApiView])
}
