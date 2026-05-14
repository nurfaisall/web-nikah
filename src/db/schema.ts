import {
  pgTable,
  text,
  timestamp,
  boolean,
  integer,
  jsonb,
  uniqueIndex,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

/* =========================================================
 * Better-Auth required tables
 * Field names match better-auth's defaults (camelCase columns).
 * ========================================================= */

export const user = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("emailVerified").notNull().default(false),
  image: text("image"),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
  updatedAt: timestamp("updatedAt").notNull().defaultNow(),
});

export const session = pgTable("session", {
  id: text("id").primaryKey(),
  userId: text("userId")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  token: text("token").notNull().unique(),
  expiresAt: timestamp("expiresAt").notNull(),
  ipAddress: text("ipAddress"),
  userAgent: text("userAgent"),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
  updatedAt: timestamp("updatedAt").notNull().defaultNow(),
});

export const account = pgTable("account", {
  id: text("id").primaryKey(),
  userId: text("userId")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  accountId: text("accountId").notNull(),
  providerId: text("providerId").notNull(),
  accessToken: text("accessToken"),
  refreshToken: text("refreshToken"),
  accessTokenExpiresAt: timestamp("accessTokenExpiresAt"),
  refreshTokenExpiresAt: timestamp("refreshTokenExpiresAt"),
  scope: text("scope"),
  idToken: text("idToken"),
  password: text("password"),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
  updatedAt: timestamp("updatedAt").notNull().defaultNow(),
});

export const verification = pgTable("verification", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: timestamp("expiresAt").notNull(),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
  updatedAt: timestamp("updatedAt").notNull().defaultNow(),
});

/* =========================================================
 * Wedding-invitation domain tables
 * ========================================================= */

export const invitation = pgTable(
  "invitation",
  {
    id: text("id").primaryKey(),
    userId: text("userId")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    slug: text("slug").notNull(),
    template: text("template").notNull().default("blossom"), // blossom | sunset | mint
    brideFullName: text("brideFullName").notNull(),
    brideNickname: text("brideNickname"),
    brideFather: text("brideFather"),
    brideMother: text("brideMother"),
    bridePhotoUrl: text("bridePhotoUrl"),

    groomFullName: text("groomFullName").notNull(),
    groomNickname: text("groomNickname"),
    groomFather: text("groomFather"),
    groomMother: text("groomMother"),
    groomPhotoUrl: text("groomPhotoUrl"),

    akadDate: timestamp("akadDate"),
    akadLocation: text("akadLocation"),
    akadAddress: text("akadAddress"),
    akadMapsUrl: text("akadMapsUrl"),

    receptionDate: timestamp("receptionDate"),
    receptionLocation: text("receptionLocation"),
    receptionAddress: text("receptionAddress"),
    receptionMapsUrl: text("receptionMapsUrl"),

    coverImageUrl: text("coverImageUrl"),
    musicUrl: text("musicUrl"),
    quote: text("quote"),
    quoteSource: text("quoteSource"),

    // Free-form theme overrides per template (colors, fonts, etc.)
    themeOverrides: jsonb("themeOverrides").$type<Record<string, string>>(),

    published: boolean("published").notNull().default(false),
    createdAt: timestamp("createdAt").notNull().defaultNow(),
    updatedAt: timestamp("updatedAt").notNull().defaultNow(),
  },
  (t) => ({
    slugIdx: uniqueIndex("invitation_slug_idx").on(t.slug),
  })
);

export const guest = pgTable("guest", {
  id: text("id").primaryKey(),
  invitationId: text("invitationId")
    .notNull()
    .references(() => invitation.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  phone: text("phone"),
  group: text("group"), // keluarga | teman | rekan-kerja | ...
  invitedCount: integer("invitedCount").notNull().default(1),
  token: text("token").notNull().unique(), // for personal link
  opened: boolean("opened").notNull().default(false),
  openedAt: timestamp("openedAt"),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
});

export const rsvp = pgTable("rsvp", {
  id: text("id").primaryKey(),
  invitationId: text("invitationId")
    .notNull()
    .references(() => invitation.id, { onDelete: "cascade" }),
  guestId: text("guestId").references(() => guest.id, { onDelete: "set null" }),
  name: text("name").notNull(),
  attending: text("attending").notNull(), // yes | no | maybe
  count: integer("count").notNull().default(1),
  message: text("message"),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
});

export const comment = pgTable("comment", {
  id: text("id").primaryKey(),
  invitationId: text("invitationId")
    .notNull()
    .references(() => invitation.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  message: text("message").notNull(),
  approved: boolean("approved").notNull().default(true),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
});

export const galleryItem = pgTable("gallery_item", {
  id: text("id").primaryKey(),
  invitationId: text("invitationId")
    .notNull()
    .references(() => invitation.id, { onDelete: "cascade" }),
  url: text("url").notNull(),
  caption: text("caption"),
  sortOrder: integer("sortOrder").notNull().default(0),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
});

export const storyEvent = pgTable("story_event", {
  id: text("id").primaryKey(),
  invitationId: text("invitationId")
    .notNull()
    .references(() => invitation.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  description: text("description"),
  eventDate: timestamp("eventDate"),
  imageUrl: text("imageUrl"),
  sortOrder: integer("sortOrder").notNull().default(0),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
});

/* Relations */

export const invitationRelations = relations(invitation, ({ many, one }) => ({
  owner: one(user, { fields: [invitation.userId], references: [user.id] }),
  guests: many(guest),
  rsvps: many(rsvp),
  comments: many(comment),
  gallery: many(galleryItem),
  story: many(storyEvent),
}));

export const guestRelations = relations(guest, ({ one, many }) => ({
  invitation: one(invitation, {
    fields: [guest.invitationId],
    references: [invitation.id],
  }),
  rsvps: many(rsvp),
}));

export const rsvpRelations = relations(rsvp, ({ one }) => ({
  invitation: one(invitation, {
    fields: [rsvp.invitationId],
    references: [invitation.id],
  }),
  guest: one(guest, { fields: [rsvp.guestId], references: [guest.id] }),
}));

export const commentRelations = relations(comment, ({ one }) => ({
  invitation: one(invitation, {
    fields: [comment.invitationId],
    references: [invitation.id],
  }),
}));

export const galleryRelations = relations(galleryItem, ({ one }) => ({
  invitation: one(invitation, {
    fields: [galleryItem.invitationId],
    references: [invitation.id],
  }),
}));

export const storyRelations = relations(storyEvent, ({ one }) => ({
  invitation: one(invitation, {
    fields: [storyEvent.invitationId],
    references: [invitation.id],
  }),
}));

/* Inferred types */
export type Invitation = typeof invitation.$inferSelect;
export type NewInvitation = typeof invitation.$inferInsert;
export type Guest = typeof guest.$inferSelect;
export type Rsvp = typeof rsvp.$inferSelect;
export type Comment = typeof comment.$inferSelect;
export type GalleryItem = typeof galleryItem.$inferSelect;
export type StoryEvent = typeof storyEvent.$inferSelect;
