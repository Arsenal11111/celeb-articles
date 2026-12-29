import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface MarkdownArticleProps {
    content: string;
}

const MarkdownArticle = ({ content }: MarkdownArticleProps) => {
    return (
        <article
            className={[
                "prose prose-zinc prose-lg max-w-none",
                "prose-headings:font-bold prose-headings:tracking-tight prose-headings:text-zinc-900",
                "prose-h2:mt-10 prose-h2:mb-4 prose-h2:border-b prose-h2:border-zinc-100 prose-h2:pb-2",
                "prose-p:leading-relaxed prose-p:text-zinc-700",
                "prose-strong:text-zinc-900",
                "prose-a:font-medium prose-a:text-indigo-600 prose-a:no-underline hover:prose-a:underline",
                "prose-blockquote:rounded-r-xl prose-blockquote:border-l-4 prose-blockquote:border-indigo-500 prose-blockquote:bg-indigo-50/60 prose-blockquote:px-5 prose-blockquote:py-3 prose-blockquote:not-italic prose-blockquote:text-zinc-700",
                "prose-table:overflow-hidden prose-table:rounded-xl prose-table:border prose-table:border-zinc-200",
                "prose-thead:bg-zinc-100",
                "prose-th:px-4 prose-th:py-3 prose-th:text-zinc-900",
                "prose-td:border-t prose-td:border-zinc-200 prose-td:px-4 prose-td:py-3",
                "prose-li:text-zinc-700 prose-li:marker:text-indigo-500",
            ].join(" ")}
        >
            <Markdown
                remarkPlugins={[remarkGfm]}
                components={{
                    img: ({ src, alt }) => (
                        <span className="not-prose my-8 block overflow-hidden rounded-2xl border border-zinc-200/80 bg-zinc-50 shadow-sm">
                            <img
                                src={src}
                                alt={alt ?? ""}
                                loading="lazy"
                                className="max-h-[540px] w-full object-cover object-top"
                            />
                            {alt && (
                                <span className="block border-t border-zinc-200/60 bg-white px-4 py-2 text-right text-xs text-zinc-500">
                                    {alt}
                                </span>
                            )}
                        </span>
                    ),
                }}
            >
                {content}
            </Markdown>
        </article>
    );
};

export default MarkdownArticle;
