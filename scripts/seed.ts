/**
 * Seed demo data. Run with: npm run db:seed
 * Make sure DATABASE_URL is set and `npm run db:push` was run first.
 */
import "dotenv/config";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { nanoid } from "nanoid";
import * as schema from "../src/db/schema";
import { eq } from "drizzle-orm";

async function main() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set");
  const client = postgres(url, { max: 1 });
  const db = drizzle(client, { schema });

  // Need at least one user to own the invitation.
  // Find any existing user or create a placeholder.
  let owner = await db.query.user.findFirst();
  if (!owner) {
    const id = nanoid();
    await db.insert(schema.user).values({
      id,
      name: "Demo Admin",
      email: "demo@webnikah.local",
      emailVerified: false,
    });
    owner = (await db.query.user.findFirst({
      where: eq(schema.user.id, id),
    }))!;
    console.log(
      "Created placeholder user 'demo@webnikah.local'. You can register a real account at /sign-up and we'll continue using that."
    );
  }

  const slug = "rara-bagas";
  const existing = await db.query.invitation.findFirst({
    where: eq(schema.invitation.slug, slug),
  });
  if (existing) {
    console.log("Demo invitation already exists at /" + slug);
    await client.end();
    return;
  }

  const id = nanoid(12);
  const akad = new Date();
  akad.setFullYear(akad.getFullYear() + 1);
  akad.setHours(9, 0, 0, 0);
  const resepsi = new Date(akad);
  resepsi.setHours(11, 0, 0, 0);

  await db.insert(schema.invitation).values({
    id,
    userId: owner.id,
    slug,
    template: "blossom",
    brideFullName: "Rara Ayu Pratiwi",
    brideNickname: "Rara",
    brideFather: "H. Sutrisno",
    brideMother: "Hj. Maryam",
    bridePhotoUrl:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
    groomFullName: "Bagas Arya Wibowo",
    groomNickname: "Bagas",
    groomFather: "H. Hartono",
    groomMother: "Hj. Siti",
    groomPhotoUrl:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
    akadDate: akad,
    akadLocation: "Masjid Agung Al-Falah",
    akadAddress: "Jl. Sudirman No. 123, Jakarta Pusat",
    akadMapsUrl: "https://maps.google.com/?q=Masjid+Agung+Al+Falah",
    receptionDate: resepsi,
    receptionLocation: "Ballroom Hotel Mulia",
    receptionAddress: "Jl. Asia Afrika Senayan, Jakarta",
    receptionMapsUrl: "https://maps.google.com/?q=Hotel+Mulia+Senayan",
    coverImageUrl:
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=1200",
    quote:
      "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya.",
    quoteSource: "Q.S. Ar-Rum: 21",
    published: true,
  });

  await db.insert(schema.galleryItem).values(
    [
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=900",
      "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=900",
      "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=900",
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900",
      "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?w=900",
      "https://images.unsplash.com/photo-1525772764200-be829a350797?w=900",
    ].map((url, i) => ({
      id: nanoid(12),
      invitationId: id,
      url,
      caption: null,
      sortOrder: i,
    }))
  );

  await db.insert(schema.storyEvent).values([
    {
      id: nanoid(12),
      invitationId: id,
      title: "Pertemuan Pertama",
      description: "Bertemu di kampus saat kuliah semester 4.",
      eventDate: new Date(2019, 7, 10),
      sortOrder: 0,
    },
    {
      id: nanoid(12),
      invitationId: id,
      title: "Resmi Berpacaran",
      description: "Setelah lama berteman, kami memutuskan untuk serius.",
      eventDate: new Date(2021, 1, 14),
      sortOrder: 1,
    },
    {
      id: nanoid(12),
      invitationId: id,
      title: "Lamaran",
      description: "Keluarga besar bertemu di kediaman mempelai wanita.",
      eventDate: new Date(2026, 5, 20),
      sortOrder: 2,
    },
  ]);

  await db.insert(schema.guest).values([
    {
      id: nanoid(12),
      invitationId: id,
      name: "Bapak Joko Widodo",
      group: "keluarga",
      invitedCount: 2,
      token: nanoid(10),
    },
    {
      id: nanoid(12),
      invitationId: id,
      name: "Sahabat SMA",
      group: "teman",
      invitedCount: 1,
      token: nanoid(10),
    },
  ]);

  console.log("✓ Seed selesai. Buka: http://localhost:3000/" + slug);
  await client.end();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
