import "dotenv/config";
import { readFileSync } from "fs";
import { prisma } from "@/lib/prisma";

const contentMd = readFileSync("prisma/test-article.md", "utf-8")

async function main() {
    await prisma.article.update({ where: { slug: "skolko-zarabativaet-madkid" }, data: { contentMd } });

}

main()
    .catch((error) => {
        console.error(error)
    }).finally(async () => {
        await prisma.$disconnect();
    });
