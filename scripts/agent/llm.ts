import OpenAI from "openai";
import generatedArticleSchema from "./schema";
import type { GeneratedArticle } from "./schema";

const apiKey = process.env.GROQ_API_KEY;
if (!apiKey) {
    throw new Error("GROQ_API_KEY is not defined in environment variables");
};

const client = new OpenAI({ apiKey, baseURL: "https://api.groq.com/openai/v1" });

const SYSTEM_PROMPT = `Ты — опытный редактор развлекательного и музыкального медиа на русском языке.
Твоя задача — написать качественную, информативную и структурированную статью по заданной пользователем теме.

Верни ответ СТРОГО в виде валидного JSON-объекта без какого-либо лишнего текста вокруг и без обёртки в json.
В JSON должны быть ровно 4 поля:

1. "slug" — URL-идентификатор статьи на латинице (транслит с русского):
   - ТОЛЬКО строчные латинские буквы a-z, цифры 0-9 и одиночные дефисы "-".
   - Без пробелов, без заглавных букв, без кириллицы, без знаков препинания.
   - Пример: "skolko-zarabativaet-morgenshtern".

2. "title" — выразительный заголовок статьи на русском языке (строго от 15 до 120 символов).

3. "description" — краткое SEO-описание статьи на русском языке (строго от 60 до 220 символов), раскрывающее суть материала.

4. "contentMd" — полный текст статьи на русском языке в чистом Markdown (от 1800 до 3500 символов):
   - НЕ добавляй главный заголовок первого уровня (#) — он выводится отдельно из поля title.
   - НЕ используй HTML-теги (<style>, <div>, <span>, <br> и т.д.) — только чистый Markdown.
   - Обязательно используй: вводный абзац, 3–4 подзаголовка ## (и при необходимости ###), маркированный или нумерованный список, одну цитату (>) и одну таблицу в формате GFM (| Колонка | ... |).
   - Пиши живым, понятным языком без воды. Если речь идёт о доходах или гонорарах и точные контракты публично не раскрываются, явно отмечай в цитате (>), что цифры являются ориентировочной оценкой рынка.
нужно СТРОГО опираться на переданные факты из источников, не выдумывать несуществующие альбомы, даты и суммы контрактов.`;

export async function generateArticle(topic: string, facts: string): Promise<GeneratedArticle> {
    const completion = await client.chat.completions.create({
        model: "openai/gpt-oss-120b",
        response_format: { type: "json_object" },
        messages: [{ role: "system", content: SYSTEM_PROMPT }, { role: "user", content: `Напиши подробную статью на тему: ${topic}, опирайся на эти источники: ${facts}` }],
    });

    const res = completion.choices[0]?.message?.content;
    if (!res) throw new Error("Response error");
    const parsedRes = JSON.parse(res);

    return generatedArticleSchema.parse(parsedRes)
};