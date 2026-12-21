import { serial, pgTableCreator, varchar, text, uuid, timestamp, integer, jsonb, pgEnum, boolean } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import type { FeedPost, Project, Studio } from "../lib/definitions";

const pgTable = pgTableCreator((name) => `${name}`);

export const prelaunchInfo = pgTable("prelaunch_info", {
  id: serial("id").primaryKey(),
  fname: varchar("fname", { length: 255 }).notNull(),
  lname: varchar("lname", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  primaryRole: varchar("primary_role", { length: 255 }).notNull(),
  tier: varchar("tier", { length: 255 }).notNull(),
  timestamp: text("timestamp").notNull(),
});

export const loginInfo = pgTable("login_info", {
  id: uuid("id").primaryKey().defaultRandom(),
  password: varchar("password", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  createdAt: timestamp("created_at").default(sql`now()`).notNull(),
});

export const userInfo = pgTable("user_info", {
  id: uuid("id").primaryKey().references(() => loginInfo.id),
  fName: varchar("f_name", { length: 255 }).notNull(),
  lName: varchar("l_name", { length: 255 }).notNull(),
  username: varchar("username", { length: 255 }).notNull(),
  bio: text("bio").notNull(),
  primaryRole: varchar("primary_role", { length: 255 }).notNull(),
  skills: jsonb("skills").$type<string[]>().notNull().default(sql`'[]'::jsonb`),
  goals: jsonb("goals").$type<string[]>().notNull().default(sql`'[]'::jsonb`),
  projects: jsonb("projects").$type<string[]>().notNull().default(sql`'[]'::jsonb`),
  studios: jsonb("studios").$type<string[]>().notNull().default(sql`'[]'::jsonb`),
  profilePic: varchar("profile_pic", { length: 255 }).notNull(),
  age: integer("age").notNull(),
  country: varchar("country", { length: 255 }).notNull(),
  state: varchar("state", { length: 255 }).notNull(),
  tier: varchar("tier", { length: 255 }).notNull(),
  followers: jsonb("followers").$type<string[]>().notNull().default(sql`'[]'::jsonb`),
  updatedAt: timestamp("updated_at").default(sql`now()`).notNull(),
});

export const feedPosts = pgTable("feed_posts", {
  postId: varchar("post_id", { length: 255 }).primaryKey(),
  authorPic: varchar("author_pic", { length: 255 }).notNull(),
  authorId: varchar("author_id", { length: 255 }).notNull(),
  content: text("content").notNull(),
  timestamp: timestamp("timestamp", { withTimezone: true, mode: "string" }).notNull(),
  likes: integer("likes").notNull().default(0),
  tags: jsonb("tags").$type<string[]>().notNull().default(sql`'[]'::jsonb`),
  comments: jsonb("comments").$type<FeedPost["comments"]>().notNull().default(sql`'[]'::jsonb`),
  media: jsonb("media").$type<FeedPost["media"]>().notNull().default(sql`'[]'::jsonb`),
});

export const projects = pgTable("projects", {
  projectId: varchar("project_id", { length: 255 }).primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description").notNull(),
  ownerId: varchar("owner_id", { length: 255 }).notNull(),
  members: jsonb("members").$type<Project["members"]>().notNull().default(sql`'[]'::jsonb`),
  media: jsonb("media").$type<Project["media"]>().notNull().default(sql`'[]'::jsonb`),
  openRoles: jsonb("open_roles").$type<Project["openRoles"]>().notNull().default(sql`'[]'::jsonb`),
  helpWanted: boolean("help_wanted").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true, mode: "string" }).notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true, mode: "string" }).notNull(),
  completed: boolean("completed").notNull().default(false),
});

export const studios = pgTable("studios", {
  studioId: varchar("studio_id", { length: 255 }).primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description").notNull(),
  ownerId: varchar("owner_id", { length: 255 }).notNull(),
  members: jsonb("members").$type<Studio["members"]>().notNull().default(sql`'[]'::jsonb`),
  projects: jsonb("projects").$type<string[]>().notNull().default(sql`'[]'::jsonb`),
  openRoles: jsonb("open_roles").$type<Studio["openRoles"]>().notNull().default(sql`'[]'::jsonb`),
  StudioPluse: boolean("studio_pluse").notNull().default(false),
  announcements: jsonb("announcements").$type<Studio["announcements"]>().notNull().default(sql`'[]'::jsonb`),
  createdAt: timestamp("created_at", { withTimezone: true, mode: "string" }).notNull(),
});

export const messageStatus = pgEnum("message_status", ["unread", "read", "archived", "trash"]);

export const messages = pgTable("messages", {
  id: varchar("id", { length: 255 }).primaryKey(),
  sender: varchar("sender", { length: 255 }).notNull(),
  recipient: varchar("recipient", { length: 255 }).notNull(),
  content: text("content").notNull(),
  timestamp: timestamp("timestamp", { withTimezone: true, mode: "string" }).notNull(),
  status: messageStatus("status").notNull(),
});