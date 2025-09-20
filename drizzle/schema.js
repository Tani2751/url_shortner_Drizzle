import { relations } from "drizzle-orm";
import { text, boolean, mysqlTable, int, varchar, timestamp } from "drizzle-orm/mysql-core";

export const user = mysqlTable('user', {
  id: int('id').autoincrement().primaryKey(),
  username: varchar('username', { length: 255 }).notNull(),
  email: varchar('email', { length: 255 }).unique().notNull(),
  password: varchar('password', { length: 255 }).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().onUpdateNow().notNull()
});

export const shortlinks = mysqlTable('shortlinks', {
  id: int('id').autoincrement().primaryKey(),
  shortCode: varchar('shortCode', { length: 40 }).unique().notNull(),
  url: varchar('url', { length: 255 }).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().onUpdateNow().notNull(),
  visits: int('visits').default(0).notNull(),
  userId: int("user_id").notNull().references(() => user.id)
});

export const sessionTable = mysqlTable('sessions', {
  id: int('id').autoincrement().primaryKey(),
  userId: int("user_id").notNull().references(() => user.id, { onDelete: "cascade" }),
  valid: boolean('valid').default(true).notNull(),
  userAgent: text('user_agent').notNull(),
  ip: varchar('ip', { length: 255 }).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().onUpdateNow().notNull(),
});

export const usersRelations = relations(user, ({ many }) => ({
  links: many(shortlinks),
  sessions: many(sessionTable)
}));

export const shortlinksRelations = relations(shortlinks, ({ one }) => ({
  user: one(user, {
    fields: [shortlinks.userId],
    references: [user.id],
  })
}));

export const sessionsRelations = relations(sessionTable, ({ one }) => ({
  user: one(user, {
    fields: [sessionTable.userId],
    references: [user.id]
  })
}));


