import type {
  Invitation,
  GalleryItem,
  StoryEvent,
  Comment,
} from "@/db/schema";

export type InvitationData = {
  invitation: Invitation;
  gallery: GalleryItem[];
  story: StoryEvent[];
  comments: Comment[];
  /** Personal-link guest name passed via ?to=  */
  guestName?: string;
};

export type TemplateMeta = {
  id: string;
  name: string;
  description: string;
  /** Tailwind class strings used for live preview swatches in dashboard */
  swatch: { from: string; via: string; to: string };
};

export type TemplateComponent = (props: InvitationData) => React.ReactElement;
