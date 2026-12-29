import { prisma } from "@/lib/prisma";
import type { GeneratedArticle } from "./schema";
import type { CelebrityImage } from "./images";

export function saveArticle(article: GeneratedArticle, image: CelebrityImage | null) {
    return prisma.article.upsert({
        where: { slug: article.slug },
        update: {
            title: article.title,
            description: article.description,
            contentMd: article.contentMd,
            coverUrl: image?.url ?? null,
            coverCaption: image?.caption ?? null,
        },
        create: {
            slug: article.slug,
            title: article.title,
            description: article.description,
            contentMd: article.contentMd,
            coverUrl: image?.url ?? null,
            coverCaption: image?.caption ?? null,
        },
    })
}