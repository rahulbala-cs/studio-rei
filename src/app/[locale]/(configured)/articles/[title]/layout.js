import { getSEODataByUrl } from "@/lib/csgraphql";

export const generateMetadata = async ({ params }) => {
    const graphqlData = await getSEODataByUrl("article_list", "/articles/" + params.title, params.locale);
    const pageData = graphqlData?.data?.all_article_list?.items?.[0];
    const seoData = pageData?.seo;

    if (seoData) {
        return {
            title: seoData.title || params.title,
            description: seoData.description,
            openGraph: {
                title: seoData.og_meta_tags?.title || seoData.title,
                description: seoData.og_meta_tags?.description || seoData.description,
                images: seoData.og_meta_tags?.imageConnection?.edges?.map(edge => ({
                    url: edge.node.url,
                    alt: edge.node.title
                })) || []
            },
            alternates: {
                canonical: seoData.canonical_url
            }
        };
    }

    return {
        title: params.title,
    };
};

const Layout = ({ children }) => {
    return <div>{children}</div>;
};

export default Layout;