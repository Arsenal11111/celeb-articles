export interface CelebrityImage {
    url: string;
    caption: string;
}

async function isWorkingImageUrl(url: string): Promise<boolean> {
    if (!url.startsWith("http://") && !url.startsWith("https://")) {
        return false;
    }

    try {
        let response = await fetch(url, {
            method: "HEAD",
            headers: { "User-Agent": "Mozilla/5.0" },
            signal: AbortSignal.timeout(5000),
        });

        if (response.status === 405) {
            response = await fetch(url, {
                method: "GET",
                headers: { "User-Agent": "Mozilla/5.0", Range: "bytes=0-0" },
                signal: AbortSignal.timeout(5000),
            });
            await response.body?.cancel();
        }

        if (!response.ok) {
            return false;
        }

        const contentType = (response.headers.get("content-type") ?? "").toLowerCase();
        return contentType.startsWith("image/") && !contentType.includes("svg");
    } catch {
        return false;
    }
}

export async function pickWorkingImages(
    urls: string[],
    personName: string,
    limit = 4
): Promise<CelebrityImage[]> {
    const uniqueUrls = [...new Set(urls)];
    const result: CelebrityImage[] = [];

    for (const url of uniqueUrls) {
        if (result.length >= limit) break;
        if (await isWorkingImageUrl(url)) {
            result.push({ url, caption: personName });
        }
    }

    return result;
}

export async function pickWorkingImage(
    urls: string[],
    personName: string
): Promise<CelebrityImage | null> {
    const [first] = await pickWorkingImages(urls, personName, 1);
    return first ?? null;
}

export function injectImagesIntoMarkdown(markdown: string, images: CelebrityImage[]): string {
    const filtered = images.filter((img) => !markdown.includes(img.url));
    if (filtered.length === 0) return markdown;

    const sections = markdown.split(/\n(?=## )/);
    if (sections.length <= 1) {
        const blocks = filtered.map((img) => `![${img.caption}](${img.url})`).join("\n\n");
        return `${markdown.trim()}\n\n${blocks}`;
    }

    const result: string[] = [sections[0]];
    const step = Math.max(1, Math.floor((sections.length - 1) / filtered.length));
    let imageIndex = 0;

    for (let i = 1; i < sections.length; i++) {
        result.push(sections[i]);
        const shouldInsert =
            imageIndex < filtered.length &&
            (i % step === 0 || i === sections.length - 1);

        if (shouldInsert) {
            const img = filtered[imageIndex];
            result[result.length - 1] += `\n\n![${img.caption}](${img.url})`;
            imageIndex++;
        }
    }

    while (imageIndex < filtered.length) {
        const img = filtered[imageIndex];
        result[result.length - 1] += `\n\n![${img.caption}](${img.url})`;
        imageIndex++;
    }

    return result.join("\n\n");
}
