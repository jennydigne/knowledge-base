import { createFileRoute, Link } from "@tanstack/react-router";
import { BlocksRenderer } from "@strapi/blocks-react-renderer";

export const Route = createFileRoute("/articles_/$slug")({
    loader: async ({ params }) => {
        const res = await fetch(
            `http://127.0.0.1:1337/api/articles?filters[slug][$eq]=${params.slug}&populate=category`
        );
        const data = await res.json();
        const article = data.data[0];
        return { article };

    },
    component: ArticlePage,
});

function ArticlePage() {
    const { article } = Route.useLoaderData();
    if (!article) return <div>Article not found</div>;

    return (
        <div className="bg-gray-100">
            <div className="prose prose-sm prose-headings:my-3 p-6 prose-a:no-underline prose-a:hover:underline">
                <div className="shadow-sm shadow-gray-300 rounded-sm px-8 py-1 mt-4 bg-white">
                    <h1 className="font-bold text-2xl">{article.title}</h1>
                    <span className="px-1 py-0.5 rounded-sm text-sm bg-slate-200">{article.category?.name}</span>
                    <BlocksRenderer content={article.content} />
                </div>
                <p className="mt-2"><Link to="/articles">Back to articles</Link></p>
            </div>
        </div>
    );
}
