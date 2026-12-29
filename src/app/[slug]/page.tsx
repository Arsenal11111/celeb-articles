import Link from "next/link";
import MarkdownArticle from "@/components/MarkdownArticle";
import { getArticleBySlug } from "@/lib/articles";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

export async function generateMetadata(props: PageProps<"/[slug]">): Promise<Metadata> {
    const { slug } = await props.params;
    const article = await getArticleBySlug(slug);

    if (article === null) {
        return { title: "Статья не найдена", robots: { index: false, follow: false } };
    }

    return {
        title: article.title,
        description: article.description ?? undefined,
        alternates: { canonical: `/${article.slug}` },
        openGraph: {
            title: article.title,
            description: article.description ?? undefined,
            images: article.coverUrl ? [{ url: article.coverUrl, alt: article.title }] : undefined,
            type: "article",
            locale: "ru_RU",
            publishedTime: article.createdAt.toISOString(),
            modifiedTime: article.updatedAt.toISOString(),
        },
    };
}

const ArticlePage = async (props: PageProps<"/[slug]">) => {
    const { slug } = await props.params;
    const article = await getArticleBySlug(slug);
    if (article == null) notFound();

    const readingMinutes = Math.max(
        1,
        Math.ceil(article.contentMd.trim().split(/\s+/).filter(Boolean).length / 180)
    );
    const formattedDate = new Intl.DateTimeFormat("ru-RU", {
        day: "numeric",
        month: "long",
        year: "numeric",
    }).format(article.updatedAt);

    return (
        <main className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
            <nav aria-label="Навигация" className="mb-6 flex items-center justify-between gap-4">
                <Link
                    href="/"
                    className="group inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 shadow-xs transition hover:border-zinc-300 hover:text-zinc-950"
                >
                    <svg
                        aria-hidden="true"
                        className="h-4 w-4 transition-transform group-hover:-translate-x-0.5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M19 12H5" />
                        <path d="m12 19-7-7 7-7" />
                    </svg>
                    На главную
                </Link>
                <Link
                    href="/"
                    className="text-xs font-extrabold tracking-[0.22em] text-zinc-400 uppercase transition hover:text-zinc-900"
                >
                    ФАКТЫ
                </Link>
            </nav>

            <div className="overflow-hidden rounded-3xl border border-zinc-200/80 bg-white shadow-sm">
                <header className="border-b border-zinc-100 bg-gradient-to-b from-white to-zinc-50/70 p-6 sm:p-10">
                    <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200/80 bg-indigo-50 px-3 py-1 text-indigo-700">
                            <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
                            Разбор
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3 py-1 text-zinc-600">
                            <svg
                                aria-hidden="true"
                                className="h-3.5 w-3.5 text-zinc-400"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth={2}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <circle cx="12" cy="12" r="10" />
                                <polyline points="12 6 12 12 16 14" />
                            </svg>
                            {readingMinutes} мин чтения
                        </span>
                    </div>

                    <h1 className="mt-5 text-3xl leading-tight font-extrabold tracking-tight text-zinc-950 sm:text-4xl lg:text-[2.6rem]">
                        {article.title}
                    </h1>

                    {article.description && (
                        <p className="mt-4 max-w-3xl text-base leading-relaxed text-zinc-600 sm:text-lg">
                            {article.description}
                        </p>
                    )}

                    <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-zinc-500">
                        <div className="inline-flex items-center gap-2">
                            <svg
                                aria-hidden="true"
                                className="h-4 w-4 text-zinc-400"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth={2}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <rect width="18" height="18" x="3" y="4" rx="2" />
                                <line x1="16" x2="16" y1="2" y2="6" />
                                <line x1="8" x2="8" y1="2" y2="6" />
                                <line x1="3" x2="21" y1="10" y2="10" />
                            </svg>
                            <span>
                                Обновлено{" "}
                                <time
                                    dateTime={article.updatedAt.toISOString()}
                                    className="font-medium text-zinc-800"
                                >
                                    {formattedDate}
                                </time>
                            </span>
                        </div>
                    </div>
                </header>

                <div className="p-6 sm:p-10">
                    {article.coverUrl && (
                        <figure className="mb-10 overflow-hidden rounded-2xl border border-zinc-200/80 bg-zinc-50 shadow-sm">
                            <img
                                className="max-h-[540px] w-full object-cover object-top"
                                src={article.coverUrl}
                                alt={article.title}
                            />
                            {article.coverCaption && (
                                <figcaption className="border-t border-zinc-200/60 bg-white px-4 py-2 text-right text-xs text-zinc-500">
                                    {article.coverCaption}
                                </figcaption>
                            )}
                        </figure>
                    )}

                    <MarkdownArticle content={article.contentMd} />
                </div>
            </div>
        </main>
    );
};

export default ArticlePage;
