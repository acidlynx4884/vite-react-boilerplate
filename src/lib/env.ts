import { z } from "zod";

const envSchema = z.object({
	VITE_APP_TITLE: z.string().default("App"),
	VITE_API_URL: z.string().default(""),
	VITE_APP_ENVIRONMENT: z.enum(["development", "staging", "production"]).default("development"),
});

export const env = envSchema.parse(import.meta.env);
export type Env = z.infer<typeof envSchema>;
