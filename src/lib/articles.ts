import { cache } from "react";
import { prisma } from "@/lib/prisma";
import { SLUG_REGEX } from "@/lib/slug";
import { MAX_SLUG_LENGTH } from "@/lib/slug";

export const getArticleBySlug = cache(async (slug: string) => { 
    if ( slug.length > MAX_SLUG_LENGTH  || !SLUG_REGEX.test(slug)) return null;

    return prisma.article.findUnique({where: {slug}});
});