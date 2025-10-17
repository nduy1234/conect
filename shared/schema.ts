import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, boolean, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Users table with extended profile information
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  password: text("password"),
  name: text("name").notNull(),
  firstName: text("first_name").notNull(),
  authProvider: text("auth_provider").default('email'), // 'email', 'google', 'apple'
  profileImage: text("profile_image"),
  profileVideo: text("profile_video"),
  startupStory: text("startup_story"),
  companyName: text("company_name"),
  location: text("location"),
  industry: text("industry"),
  goals: text("goals"),
  favoriteStartup: text("favorite_startup"),
  profileVisibility: text("profile_visibility").default('public'), // 'public' or 'private'
  messagingPrivacy: text("messaging_privacy").default('anyone'), // 'anyone' or 'favorites'
  messageNotifications: boolean("message_notifications").default(true),
  favoritesNotifications: boolean("favorites_notifications").default(true),
  welcomePreferences: text("welcome_preferences").array().default([]), // ['network', 'collaborate', 'explore']
  createdAt: timestamp("created_at").defaultNow(),
});

// Startups table for discovery
export const startups = pgTable("startups", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  industry: text("industry").notNull(),
  stage: text("stage").notNull(), // 'idea', 'mvp', 'growth', 'scaling'
  location: text("location"),
  website: text("website"),
  logoUrl: text("logo_url"),
  coverImage: text("cover_image"),
  teamSize: integer("team_size"),
  fundingStage: text("funding_stage"), // 'bootstrapped', 'seed', 'series-a', etc.
  lookingFor: text("looking_for").array().default([]), // ['co-founder', 'investors', 'advisors', 'talent']
  createdAt: timestamp("created_at").defaultNow(),
});

// Conversations table
export const conversations = pgTable("conversations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  participant1Id: varchar("participant1_id").references(() => users.id).notNull(),
  participant2Id: varchar("participant2_id").references(() => users.id).notNull(),
  lastMessageId: varchar("last_message_id"),
  lastMessageTime: timestamp("last_message_time").defaultNow(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Messages table
export const messages = pgTable("messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  conversationId: varchar("conversation_id").references(() => conversations.id).notNull(),
  senderId: varchar("sender_id").references(() => users.id).notNull(),
  content: text("content").notNull(),
  type: text("type").default('text'), // 'text', 'image', 'file'
  attachmentUrl: text("attachment_url"),
  read: boolean("read").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// Resources table
export const resources = pgTable("resources", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(), // 'guides', 'articles', 'tools', 'videos'
  thumbnailUrl: text("thumbnail_url"),
  url: text("url").notNull(),
  author: text("author"),
  readTime: integer("read_time"), // in minutes
  featured: boolean("featured").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// Notifications table
export const notifications = pgTable("notifications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  type: text("type").notNull(), // 'message', 'connection', 'favorite', 'system'
  title: text("title").notNull(),
  message: text("message").notNull(),
  read: boolean("read").default(false),
  actionUrl: text("action_url"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Favorites/Connections table
export const favorites = pgTable("favorites", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  favoriteUserId: varchar("favorite_user_id").references(() => users.id).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Insert schemas with validation
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
}).extend({
  email: z.string().email(),
  password: z.string().min(6).optional(),
  name: z.string().min(2),
  firstName: z.string().min(1),
});

export const insertStartupSchema = createInsertSchema(startups).omit({
  id: true,
  createdAt: true,
});

export const insertConversationSchema = createInsertSchema(conversations).omit({
  id: true,
  createdAt: true,
  lastMessageTime: true,
});

export const insertMessageSchema = createInsertSchema(messages).omit({
  id: true,
  createdAt: true,
  read: true,
});

export const insertResourceSchema = createInsertSchema(resources).omit({
  id: true,
  createdAt: true,
});

export const insertNotificationSchema = createInsertSchema(notifications).omit({
  id: true,
  createdAt: true,
  read: true,
});

export const insertFavoriteSchema = createInsertSchema(favorites).omit({
  id: true,
  createdAt: true,
});

// Type exports
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type Startup = typeof startups.$inferSelect;
export type InsertStartup = z.infer<typeof insertStartupSchema>;

export type Conversation = typeof conversations.$inferSelect;
export type InsertConversation = z.infer<typeof insertConversationSchema>;

export type Message = typeof messages.$inferSelect;
export type InsertMessage = z.infer<typeof insertMessageSchema>;

export type Resource = typeof resources.$inferSelect;
export type InsertResource = z.infer<typeof insertResourceSchema>;

export type Notification = typeof notifications.$inferSelect;
export type InsertNotification = z.infer<typeof insertNotificationSchema>;

export type Favorite = typeof favorites.$inferSelect;
export type InsertFavorite = z.infer<typeof insertFavoriteSchema>;

// Additional types for frontend use
export type ConversationWithUser = Conversation & {
  otherUser: User;
  lastMessage?: Message;
};

export type MessageWithSender = Message & {
  sender: User;
};

export type StartupWithOwner = Startup & {
  owner: User;
};
