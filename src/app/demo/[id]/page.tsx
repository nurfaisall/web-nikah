import { notFound } from "next/navigation";
import { getTemplate, TEMPLATES } from "@/templates";
import type { Invitation } from "@/db/schema";

export default async function DemoTemplatePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!TEMPLATES[id]) return notFound();

  const now = new Date();
  const akad = new Date(now.getFullYear() + 1, 9, 12, 9, 0); // 12 Oct next year
  const resepsi = new Date(akad);
  resepsi.setHours(11, 0);

  const demoInvitation: Invitation = {
    id: "demo",
    userId: "demo",
    slug: `demo-${id}`,
    template: id,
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
    musicUrl: null,
    quote:
      "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya.",
    quoteSource: "Q.S. Ar-Rum: 21",
    themeOverrides: null,
    published: true,
    createdAt: now,
    updatedAt: now,
  };

  const demoGallery = [
    "https://images.unsplash.com/photo-1519741497674-611481863552?w=600",
    "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=600",
    "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=600",
    "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=600",
    "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?w=600",
    "https://images.unsplash.com/photo-1525772764200-be829a350797?w=600",
  ].map((url, i) => ({
    id: `g${i}`,
    invitationId: "demo",
    url,
    caption: null,
    sortOrder: i,
    createdAt: now,
  }));

  const demoStory = [
    {
      id: "s1",
      invitationId: "demo",
      title: "Pertemuan Pertama",
      description: "Bertemu di kampus saat kuliah semester 4.",
      eventDate: new Date(2019, 7, 10),
      imageUrl: null,
      sortOrder: 0,
      createdAt: now,
    },
    {
      id: "s2",
      invitationId: "demo",
      title: "Resmi Berpacaran",
      description: "Setelah lama berteman, akhirnya saling memberanikan diri.",
      eventDate: new Date(2021, 1, 14),
      imageUrl: null,
      sortOrder: 1,
      createdAt: now,
    },
    {
      id: "s3",
      invitationId: "demo",
      title: "Lamaran",
      description: "Keluarga besar bertemu di kediaman mempelai wanita.",
      eventDate: new Date(2026, 5, 20),
      imageUrl: null,
      sortOrder: 2,
      createdAt: now,
    },
  ];

  const demoComments = [
    {
      id: "c1",
      invitationId: "demo",
      name: "Dewi",
      message: "Selamat menempuh hidup baru ya kalian! 🎉",
      approved: true,
      createdAt: now,
    },
    {
      id: "c2",
      invitationId: "demo",
      name: "Andika",
      message: "Barakallah, semoga sakinah mawaddah warahmah.",
      approved: true,
      createdAt: now,
    },
  ];

  const { Component } = getTemplate(id);
  return (
    <Component
      invitation={demoInvitation}
      gallery={demoGallery}
      story={demoStory}
      comments={demoComments}
      guestName="Sahabat Tercinta"
    />
  );
}
