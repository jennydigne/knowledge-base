import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/articles")({
    loader: async () => {
        const res = await fetch("http://127.0.0.1:1337/api/articles?populate=category");
        const data = await res.json();
        return { articles: data.data };
    },
    component: Articles,
});

function Articles() {
    const { articles } = Route.useLoaderData();

    return (
        <div className="p-6 min-h-screen bg-gray-100">
            {articles.map((article: any) => (
                <div key={article.id} className="mb-4 shadow-sm shadow-gray-300 p-2 rounded-sm bg-white">
                    <h2 className="font-semibold text-lg mb-0.5">
                        <Link
                            to="/articles/$slug"
                            params={{ slug: String(article.slug) }}
                            className="hover:underline"
                        >
                            {article.title}
                        </Link>
                    </h2>
                    <p className="px-1 py-0.5 rounded-sm text-sm bg-slate-200 inline-flex">{article.category?.name}</p>
                </div>
            ))}
        </div>
    );
}


