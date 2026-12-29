import { z } from "zod";
import { SLUG_REGEX, MAX_SLUG_LENGTH } from "@/lib/slug";

const generatedArticleSchema = z.object({ 
    slug: z.string().max(MAX_SLUG_LENGTH, "Слишком длинное название").regex(SLUG_REGEX),
    title: z.string().min(10).max(150),
    description: z.string().min(30).max(300),
    contentMd: z.string().min(300),
});

export type GeneratedArticle = z.infer<typeof generatedArticleSchema>;
export default generatedArticleSchema;