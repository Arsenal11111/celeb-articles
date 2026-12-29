import Link from "next/link";

const NotFound = () => {
  return (
    <main className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-20">
      <div className="mx-auto max-w-md rounded-3xl border border-zinc-200/80 bg-white p-10 text-center shadow-sm">
        <p className="text-xs font-extrabold tracking-[0.2em] text-indigo-600 uppercase">
          Ошибка 404
        </p>

        <h1 className="mt-3 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
          Статья не найдена
        </h1>

        <p className="mt-3 text-base leading-relaxed text-zinc-600">
          Возможно, материал был перемещён, ещё готовится к публикации или в
          адресе ссылки допущена опечатка.
        </p>

        <div className="mt-8">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
          >
            <svg
              aria-hidden="true"
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M19 12H5" />
              <path d="m12 19-7-7 7-7" />
            </svg>
            Перейти на главную
          </Link>
        </div>
      </div>
    </main>
  );
};

export default NotFound;
