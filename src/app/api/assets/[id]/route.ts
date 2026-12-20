import { connectDB } from "@/lib/db";
import { getSession } from "@/lib/dal";
import { Asset } from "@/lib/models";

export async function GET(_req: Request, ctx: RouteContext<"/api/assets/[id]">) {
  if (!(await getSession())) return new Response("Unauthorized", { status: 401 });
  const { id } = await ctx.params;
  if (!/^[a-f0-9]{24}$/i.test(id)) return new Response("Not found", { status: 404 });
  await connectDB();
  const asset = await Asset.findById(id).lean();
  if (!asset) return new Response("Not found", { status: 404 });
  // lean() can hand back a Node Buffer or a BSON Binary, depending on the driver
  const raw = asset.data as unknown as Uint8Array | { buffer: Uint8Array };
  const bytes = raw instanceof Uint8Array ? raw : raw.buffer;
  const body = new Uint8Array(bytes.buffer as ArrayBuffer, bytes.byteOffset, bytes.byteLength);
  return new Response(body, {
    headers: {
      "Content-Type": asset.contentType,
      "Cache-Control": "private, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
