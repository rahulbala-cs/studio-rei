import { getSEODataByUrl } from "@/lib/csgraphql";

export const generateMetadata = async ({ params }) => {
    const graphqlData = await getSEODataByUrl("page", "/pages/" + params.title, params.locale);
    const pageData = graphqlData?.data?.all_page?.items?.[0];
    const seoData = pageData?.seo;


    if (seoData) {
        return {
            title: seoData.title || params.title,
            description: seoData.description || params.title,
            robots: {
                index: seoData.no_index || false,
                follow: seoData.no_follow || false,
            },
            show_in_site_search: seoData.show_in_site_search || false,
            show_in_sitemap: seoData.show_in_sitemap || false,
            openGraph: {
                title: seoData.og_meta_tags?.title || seoData.title || params.title,
                description: seoData.og_meta_tags?.description || seoData.description || params.title,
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