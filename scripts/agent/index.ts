import "dotenv/config";
import { generateArticle } from "./llm";
import { saveArticle } from "./save";
import { injectImagesIntoMarkdown, pickWorkingImages } from "./images";
import { prisma } from "@/lib/prisma";
import { searchFacts, searchPersonImages } from "./search";

const person = "Villian";
const role = "рэпер";
const topic = `Сколько зарабатывает ${role} ${person}`;

async function main() {
    const [facts, imageUrls] = await Promise.all([
        searchFacts(topic),
        searchPersonImages(person, role),
    ]);
    const images = await pickWorkingImages(imageUrls, person, 4);
    const [coverImage, ...inlineImages] = images;

    console.log(`Найдено фото: ${images.length}`);

    const article = await generateArticle(topic, facts);
    const contentMd = injectImagesIntoMarkdown(article.contentMd, inlineImages);

    await saveArticle({ ...article, contentMd }, coverImage ?? null);
    console.log(`http://localhost:3000/${article.slug}`);
}

main()
    .catch((error) => {
        process.exitCode = 1;
        console.error(error);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
