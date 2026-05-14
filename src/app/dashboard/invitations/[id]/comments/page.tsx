import { db, schema } from "@/db";
import { eq, desc } from "drizzle-orm";
import { formatDateID } from "@/lib/utils";
import {
  deleteCommentAction,
  toggleCommentApprovedAction,
} from "../../actions";

export default async function CommentsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const comments = await db.query.comment.findMany({
    where: eq(schema.comment.invitationId, id),
    orderBy: desc(schema.comment.createdAt),
  });

  return (
    <div className="card-soft bg-white p-5 sm:p-6">
      <h2 className="font-display text-xl font-bold">Ucapan & Doa</h2>
      <p className="text-sm text-slate-600">
        Atur ucapan yang muncul di halaman undangan publik.
      </p>

      <div className="mt-5 space-y-3">
        {comments.length === 0 && (
          <p className="py-6 text-center text-slate-500">
            Belum ada ucapan.
          </p>
        )}
        {comments.map((c) => {
          const toggle = toggleCommentApprovedAction.bind(
            null,
            id,
            c.id,
            !c.approved
          );
          const del = deleteCommentAction.bind(null, id, c.id);
          return (
            <div
              key={c.id}
              className="rounded-2xl border border-slate-200 bg-white p-4"
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-semibold">{c.name}</span>
                  <span className="ml-2 text-xs text-slate-500">
                    {formatDateID(c.createdAt)}
                  </span>
                  {c.approved ? (
                    <span className="ml-2 rounded-full bg-mint-100 px-2 py-0.5 text-xs font-semibold text-mint-500">
                      Tampil
                    </span>
                  ) : (
                    <span className="ml-2 rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-500">
                      Disembunyikan
                    </span>
                  )}
                </div>
                <div className="flex gap-2">
                  <form action={toggle}>
                    <button className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold hover:bg-slate-200">
                      {c.approved ? "Sembunyikan" : "Tampilkan"}
                    </button>
                  </form>
                  <form action={del}>
                    <button className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-600 hover:bg-red-100">
                      Hapus
                    </button>
                  </form>
                </div>
              </div>
              <p className="mt-2 text-sm text-slate-700">{c.message}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
