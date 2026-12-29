const apiKey = process.env.TAVILY_API_KEY;

if (!apiKey) {
    throw new Error("TAVILY_API_KEY is not defined in environment variables");
}

const TAVILY_API = "https://api.tavily.com/search";

interface SearchResult {
    title: string;
    url: string;
    content: string;
}

interface AllResults {
    results: SearchResult[];
    images?: string[];
}

async function fetchTavily(body: Record<string, unknown>): Promise<AllResults> {
    const response = await fetch(TAVILY_API, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify(body),
    });

    if (!response.ok) {
        throw new Error(`${response.status}: ${await response.text()}`);
    }

    return (await response.json()) as AllResults;
}

export async function searchFacts(query: string): Promise<string> {
    const data = await fetchTavily({
        query,
        search_depth: "basic",
        max_results: 5,
    });

    if (!data.results || data.results.length === 0) {
        return "Свежие источники не найдены";
    }

    return data.results
        .map(
            (item, index) => `${index + 1}: ${item.title}
URL: ${item.url}
${item.content}`
        )
        .join("\n\n---\n\n");
}

export async function searchPersonImages(personName: string, role = "рэпер"): Promise<string[]> {
    const data = await fetchTavily({
        query: `${personName} ${role} фото`,
        search_depth: "basic",
        max_results: 8,
        include_images: true,
    });

    return data.images ?? [];
}
