import { pgTable, text, serial, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const bookings = pgTable("bookings", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  service: text("service").notNull(),
  date: timestamp("date").notNull(),
  status: text("status").notNull().default("pending"),
});

export const insertBookingSchema = createInsertSchema(bookings).pick({
  name: true,
  email: true,
  service: true,
  date: true,
});

export type InsertBooking = z.infer<typeof insertBookingSchema>;
export type Booking = typeof bookings.$inferSelect;

export const SERVICES = [
  {
    id: "cctv",
    title: "CCTV Installation",
    description: "Professional security camera setup and monitoring configuration.",
    price: "$150+"
  },
  {
    id: "os",
    title: "OS Installation",
    description: "Windows/Linux/Mac OS installation, updates, and driver setup.",
    price: "$50"
  },
  {
    id: "lan",
    title: "LAN Setup",
    description: "Local Area Network configuration, cabling, and switch setup.",
    price: "$100+"
  },
  {
    id: "network",
    title: "Network Architecture",
    description: "Enterprise-grade network design, router configuration, and optimization.",
    price: "$300+"
  }
] as const;
