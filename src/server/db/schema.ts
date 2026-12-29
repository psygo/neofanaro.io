import { relations, sql } from "drizzle-orm"
import {
  boolean,
  date,
  integer,
  json,
  pgEnum,
  pgTable,
  real,
  serial,
  text,
  timestamp,
  uniqueIndex,
} from "drizzle-orm/pg-core"

export const articleStatusEnum = pgEnum("article_status", [
  "published",
  "draft",
  "hidden",
])

export const articlesTable = pgTable(
  "articles",
  {
    id: serial().primaryKey(),
    path: text().notNull().default("/"),
    date: date()
      .notNull()
      .default(sql`CURRENT_DATE`),
    langs: json().notNull().default(["en"]),
    titleEn: text("title_en").notNull().default("Title"),
    titlePt: text("title_pt").notNull().default(""),
    thumbnailSrc: text("thumbnail_src"),
    descriptionEn: text("description_en")
      .notNull()
      .default("Description"),
    descriptionPt: text("description_pt")
      .notNull()
      .default(""),
    views: integer().notNull().default(0),
    tags: json().notNull().default([]),
    status: articleStatusEnum().notNull().default("draft"),
  },
  (table) => [uniqueIndex("path_idx").on(table.path)],
)

export const articlesRelations = relations(
  articlesTable,
  ({ many }) => ({
    comments: many(commentsTable),
    votes: many(articleVotesTable),
    articleSeries: many(articleSeriesArticlesTable),
  }),
)

export const seriesTable = pgTable(
  "article_series",
  {
    id: serial().primaryKey(),
    slug: text().notNull(),
    titleEn: text("title_en").notNull(),
    titlePt: text("title_pt").notNull(),
  },
  (table) => [
    uniqueIndex("series_slug_idx").on(table.slug),
  ],
)

export const seriesRelations = relations(
  seriesTable,
  ({ many }) => ({
    articleSeries: many(articleSeriesArticlesTable),
  }),
)

// An article can belong to more than one series (e.g. a Tesuji
// Encyclopedia transcription that's also a Go Book), hence a join
// table rather than a single series_id FK on articles.
export const articleSeriesArticlesTable = pgTable(
  "article_series_articles",
  {
    id: serial().primaryKey(),
    articleId: integer("article_id").notNull(),
    seriesId: integer("series_id").notNull(),
  },
  (table) => [
    uniqueIndex("article_series_articles_idx").on(
      table.articleId,
      table.seriesId,
    ),
  ],
)

export const articleSeriesArticlesRelations = relations(
  articleSeriesArticlesTable,
  ({ one }) => ({
    article: one(articlesTable, {
      fields: [articleSeriesArticlesTable.articleId],
      references: [articlesTable.id],
    }),
    series: one(seriesTable, {
      fields: [articleSeriesArticlesTable.seriesId],
      references: [seriesTable.id],
    }),
  }),
)

export const players = pgTable("players", {
  id: serial().primaryKey(),
  moderator: boolean().default(false).notNull(),
  name: text().default("").notNull(),
  email: text().unique(),
  nick: text().default("").notNull(),
  ogsLink: text(),
  country: text(),
  description: text(),
  rating: integer().default(0).notNull(),
  passwordHash: text("password_hash"),
  articleFont: text("article_font")
    .default("geist")
    .notNull(),
  articleFontSize: text("article_font_size")
    .default("medium")
    .notNull(),
  theme: text("theme").default("dark").notNull(),
  siteTheme: text("site_theme").default("glass").notNull(),
  articleCard: boolean("article_card")
    .default(true)
    .notNull(),
  goViewerBackground: text("go_viewer_background")
    .default("auto")
    .notNull(),
  goViewerBlackStone: text("go_viewer_black_stone")
    .default("auto")
    .notNull(),
  goViewerWhiteStone: text("go_viewer_white_stone")
    .default("auto")
    .notNull(),
  goViewerFont: text("go_viewer_font")
    .default("auto")
    .notNull(),
})

export const playersRelations = relations(
  players,
  ({ many }) => ({
    games: many(gamesTable),
    sessions: many(sessionsTable),
    leaguePlayers: many(leaguePlayersTable),
    comments: many(commentsTable),
    articleVotes: many(articleVotesTable),
    commentVotes: many(commentVotesTable),
  }),
)

export const sessionsTable = pgTable("sessions", {
  id: serial().primaryKey(),
  token: text().notNull().unique(),
  playerId: integer("player_id").notNull(),
  expiresAt: timestamp("expires_at").notNull(),
})

export const sessionsRelations = relations(
  sessionsTable,
  ({ one }) => ({
    player: one(players, {
      fields: [sessionsTable.playerId],
      references: [players.id],
    }),
  }),
)

export const leaguesTable = pgTable("leagues", {
  id: serial().primaryKey(),
  titleEn: text("title_en").notNull(),
  titlePt: text("title_pt").notNull(),
  startDate: date("start_date"),
})

export const leaguesRelations = relations(
  leaguesTable,
  ({ many }) => ({
    divisions: many(divisionsTable),
  }),
)

export const divisionsTable = pgTable("divisions", {
  id: serial().primaryKey(),
  leagueId: integer("league_id").notNull(),
  title: text().notNull(),
})

export const divisionsRelations = relations(
  divisionsTable,
  ({ one, many }) => ({
    league: one(leaguesTable, {
      fields: [divisionsTable.leagueId],
      references: [leaguesTable.id],
    }),
    games: many(gamesTable),
    leaguePlayers: many(leaguePlayersTable),
  }),
)

export const leaguePlayersTable = pgTable(
  "league_players",
  {
    id: serial().primaryKey(),
    divisionId: integer("division_id").notNull(),
    playerId: integer("player_id").notNull(),
  },
  (table) => [
    uniqueIndex("division_player_idx").on(
      table.divisionId,
      table.playerId,
    ),
  ],
)

export const leaguePlayersRelations = relations(
  leaguePlayersTable,
  ({ one }) => ({
    division: one(divisionsTable, {
      fields: [leaguePlayersTable.divisionId],
      references: [divisionsTable.id],
    }),
    player: one(players, {
      fields: [leaguePlayersTable.playerId],
      references: [players.id],
    }),
  }),
)

export const gamesTable = pgTable("games", {
  // Metadata
  id: serial().primaryKey(),
  date: date()
    .notNull()
    .default(sql`CURRENT_DATE`),
  // Game Data
  ratingBlack: integer().notNull(),
  ratingDiffBlack: integer().notNull(),
  ratingWhite: integer().notNull(),
  ratingDiffWhite: integer().notNull(),
  handicapStones: integer(),
  handicapPoints: real(),
  komi: real(),
  result: text().default("").notNull(),
  ogsLink: text(),
  aiSenseiLink: text(),
  youtubeLink: text(),
  twitchLink: text(),
  reviewed: boolean().default(false),
  // Relationships
  divisionId: integer("division_id").notNull(),
  blackId: integer("black_id").notNull(),
  whiteId: integer("white_id").notNull(),
})

export const gamesRelations = relations(
  gamesTable,
  ({ one }) => ({
    division: one(divisionsTable, {
      fields: [gamesTable.divisionId],
      references: [divisionsTable.id],
    }),
    black: one(players, {
      fields: [gamesTable.blackId],
      references: [players.id],
    }),
    white: one(players, {
      fields: [gamesTable.whiteId],
      references: [players.id],
    }),
  }),
)

export const commentsTable = pgTable("comments", {
  id: serial().primaryKey(),
  articleId: integer("article_id").notNull(),
  playerId: integer("player_id").notNull(),
  parentId: integer("parent_id"),
  content: text().notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  editedAt: timestamp("edited_at"),
})

export const commentsRelations = relations(
  commentsTable,
  ({ one, many }) => ({
    article: one(articlesTable, {
      fields: [commentsTable.articleId],
      references: [articlesTable.id],
    }),
    player: one(players, {
      fields: [commentsTable.playerId],
      references: [players.id],
    }),
    parent: one(commentsTable, {
      fields: [commentsTable.parentId],
      references: [commentsTable.id],
      relationName: "commentReplies",
    }),
    replies: many(commentsTable, {
      relationName: "commentReplies",
    }),
    votes: many(commentVotesTable),
  }),
)

export const articleVotesTable = pgTable(
  "article_votes",
  {
    id: serial().primaryKey(),
    articleId: integer("article_id").notNull(),
    playerId: integer("player_id").notNull(),
    value: integer().notNull(),
  },
  (table) => [
    uniqueIndex("article_vote_idx").on(
      table.articleId,
      table.playerId,
    ),
  ],
)

export const articleVotesRelations = relations(
  articleVotesTable,
  ({ one }) => ({
    article: one(articlesTable, {
      fields: [articleVotesTable.articleId],
      references: [articlesTable.id],
    }),
    player: one(players, {
      fields: [articleVotesTable.playerId],
      references: [players.id],
    }),
  }),
)

export const commentVotesTable = pgTable(
  "comment_votes",
  {
    id: serial().primaryKey(),
    commentId: integer("comment_id").notNull(),
    playerId: integer("player_id").notNull(),
    value: integer().notNull(),
  },
  (table) => [
    uniqueIndex("comment_vote_idx").on(
      table.commentId,
      table.playerId,
    ),
  ],
)

export const dailyViewsTable = pgTable(
  "daily_views",
  {
    id: serial().primaryKey(),
    date: date().notNull(),
    views: integer().notNull().default(0),
  },
  (table) => [
    uniqueIndex("daily_views_date_idx").on(table.date),
  ],
)

// Every page view anywhere on the site, one row per day.
export const dailySiteViewsTable = pgTable(
  "daily_site_views",
  {
    id: serial().primaryKey(),
    date: date().notNull(),
    views: integer().notNull().default(0),
  },
  (table) => [
    uniqueIndex("daily_site_views_date_idx").on(table.date),
  ],
)

// Every page view outside individual article pages, one row per
// day. A path counts here unless it starts with "/articles/"
// (an individual article) — the articles list page itself
// ("/articles") is not an individual article, so it counts as
// non-article here.
export const dailyNonArticleViewsTable = pgTable(
  "daily_non_article_views",
  {
    id: serial().primaryKey(),
    date: date().notNull(),
    views: integer().notNull().default(0),
  },
  (table) => [
    uniqueIndex("daily_non_article_views_date_idx").on(
      table.date,
    ),
  ],
)

export const commentVotesRelations = relations(
  commentVotesTable,
  ({ one }) => ({
    comment: one(commentsTable, {
      fields: [commentVotesTable.commentId],
      references: [commentsTable.id],
    }),
    player: one(players, {
      fields: [commentVotesTable.playerId],
      references: [players.id],
    }),
  }),
)

export const productsTable = pgTable("products", {
  id: serial().primaryKey(),
  slug: text().notNull().unique(),
  titleEn: text("title_en").notNull(),
  titlePt: text("title_pt").notNull(),
  descriptionEn: text("description_en").notNull(),
  descriptionPt: text("description_pt").notNull(),
  priceCents: integer("price_cents").notNull(),
  priceCentsBrl: integer("price_cents_brl"),
  tags: json().notNull().default([]),
  active: boolean().notNull().default(true),
  // Set together: a digital product's deliverable, uploaded to Vercel
  // Blob from the admin UI. Null for products with no file (lessons,
  // anything fulfilled another way) — presence of a file is what
  // triggers the post-purchase download email, not a separate flag.
  fileBlobUrl: text("file_blob_url"),
  fileName: text("file_name"),
  sortOrder: integer("sort_order").notNull().default(0),
})

export const productsRelations = relations(
  productsTable,
  ({ many }) => ({
    cartItems: many(cartItemsTable),
    orderItems: many(orderItemsTable),
    images: many(productImagesTable),
  }),
)

export const productImagesTable = pgTable(
  "product_images",
  {
    id: serial().primaryKey(),
    productId: integer("product_id").notNull(),
    src: text().notNull(),
    alt: text().notNull().default(""),
    // Exactly one image per product should have this set — enforced in
    // code (see setMainProductImage), not a DB constraint, since it's a
    // "this one out of many" rule rather than a per-row invariant.
    isMain: boolean("is_main").notNull().default(false),
    sortOrder: integer("sort_order").notNull().default(0),
  },
  (table) => [
    uniqueIndex("product_images_product_sort_idx").on(
      table.productId,
      table.sortOrder,
    ),
  ],
)

export const productImagesRelations = relations(
  productImagesTable,
  ({ one }) => ({
    product: one(productsTable, {
      fields: [productImagesTable.productId],
      references: [productsTable.id],
    }),
  }),
)

export const cartItemsTable = pgTable(
  "cart_items",
  {
    id: serial().primaryKey(),
    playerId: integer("player_id").notNull(),
    productId: integer("product_id").notNull(),
    quantity: integer().notNull().default(1),
  },
  (table) => [
    uniqueIndex("cart_item_idx").on(
      table.playerId,
      table.productId,
    ),
  ],
)

export const cartItemsRelations = relations(
  cartItemsTable,
  ({ one }) => ({
    player: one(players, {
      fields: [cartItemsTable.playerId],
      references: [players.id],
    }),
    product: one(productsTable, {
      fields: [cartItemsTable.productId],
      references: [productsTable.id],
    }),
  }),
)

export const ordersTable = pgTable("orders", {
  id: serial().primaryKey(),
  playerId: integer("player_id"),
  orderNumber: text("order_number").notNull().unique(),
  totalCents: integer("total_cents").notNull(),
  // "pending" until the Stripe webhook confirms payment, then
  // "paid", or "failed"/"canceled" if it never completes.
  status: text().notNull().default("pending"),
  stripeCheckoutSessionId: text(
    "stripe_checkout_session_id",
  ),
  stripePaymentIntentId: text("stripe_payment_intent_id"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
})

export const ordersRelations = relations(
  ordersTable,
  ({ one, many }) => ({
    player: one(players, {
      fields: [ordersTable.playerId],
      references: [players.id],
    }),
    items: many(orderItemsTable),
  }),
)

export const orderItemsTable = pgTable("order_items", {
  id: serial().primaryKey(),
  orderId: integer("order_id").notNull(),
  productId: integer("product_id").notNull(),
  quantity: integer().notNull(),
  unitPriceCents: integer("unit_price_cents").notNull(),
})

export const orderItemsRelations = relations(
  orderItemsTable,
  ({ one }) => ({
    order: one(ordersTable, {
      fields: [orderItemsTable.orderId],
      references: [ordersTable.id],
    }),
    product: one(productsTable, {
      fields: [orderItemsTable.productId],
      references: [productsTable.id],
    }),
  }),
)

export const newsletterSubscriberStatusEnum = pgEnum(
  "newsletter_subscriber_status",
  ["pending", "confirmed", "unsubscribed"],
)

export const newsletterSubscribersTable = pgTable(
  "newsletter_subscribers",
  {
    id: serial().primaryKey(),
    email: text().notNull(),
    lang: text().notNull().default("en"),
    status: newsletterSubscriberStatusEnum()
      .notNull()
      .default("pending"),
    confirmToken: text("confirm_token").notNull(),
    unsubscribeToken: text("unsubscribe_token").notNull(),
    createdAt: timestamp("created_at")
      .notNull()
      .defaultNow(),
    confirmedAt: timestamp("confirmed_at"),
  },
  (table) => [
    uniqueIndex("newsletter_subscribers_email_idx").on(
      table.email,
    ),
  ],
)

// One row per article that's already gone out as a newsletter issue —
// lets the send script refuse to send the same article twice.
export const newsletterSendsTable = pgTable(
  "newsletter_sends",
  {
    id: serial().primaryKey(),
    articleId: integer("article_id").notNull(),
    recipientCount: integer("recipient_count")
      .notNull()
      .default(0),
    sentAt: timestamp("sent_at").notNull().defaultNow(),
  },
  (table) => [
    uniqueIndex("newsletter_sends_article_idx").on(
      table.articleId,
    ),
  ],
)

export const newsletterSendsRelations = relations(
  newsletterSendsTable,
  ({ one }) => ({
    article: one(articlesTable, {
      fields: [newsletterSendsTable.articleId],
      references: [articlesTable.id],
    }),
  }),
)

// Append-only log of Resend delivery events (sent/delivered/bounced/
// opened/clicked/...) reported via webhook. Delivery is at-least-once
// per Resend, so a duplicate row for the same event is expected and
// harmless here rather than something to constrain against.
export const newsletterEmailEventsTable = pgTable(
  "newsletter_email_events",
  {
    id: serial().primaryKey(),
    resendEmailId: text("resend_email_id").notNull(),
    type: text().notNull(),
    recipient: text(),
    createdAt: timestamp("created_at")
      .notNull()
      .defaultNow(),
  },
)
