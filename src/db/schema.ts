import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';

export const users = sqliteTable('users', {
  id: text('id').primaryKey(),
  email: text('email').notNull(),
  role: text('role').default('user'), // 'admin' | 'user'
  createdAt: integer('created_at', { mode: 'timestamp' }),
});

export const profiles = sqliteTable('profiles', {
  id: text('id').primaryKey().references(() => users.id),
  fullName: text('full_name'),
  avatarUrl: text('avatar_url'),
  updatedAt: integer('updated_at', { mode: 'timestamp' }),
});

export const notifications = sqliteTable('notifications', {
  id: text('id').primaryKey(),
  userId: text('user_id').references(() => users.id),
  title: text('title').notNull(),
  body: text('body').notNull(),
  isRead: integer('is_read', { mode: 'boolean' }).default(false),
  createdAt: integer('created_at', { mode: 'timestamp' }),
});

export const settings = sqliteTable('settings', {
  id: text('id').primaryKey(),
  userId: text('user_id').references(() => users.id),
  key: text('key').notNull(),
  value: text('value').notNull(),
});
