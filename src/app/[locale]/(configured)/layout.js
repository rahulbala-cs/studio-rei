import { getSEODataByTypeByTaxonomyLocation } from "@/lib/csgraphql";
import ClientLayout from "./client-layout";

export const generateMetadata = async ({ params }) => {
    const graphqlData = await getSEODataByTypeByTaxonomyLocation("homepage", params.locale, [process.env.CONTENTSTACK_TERM]);
    const pageData = graphqlData?.data?.all_homepage?.items?.[0];
    const seoData = pageData?.seo;

    if (seoData) {
        return {
            title: seoData.title || params.title,
            description: seoData.description,
            robots: {
                index: seoData.no_index || false,
                follow: seoData.no_follow || false,
            },
            show_in_site_search: seoData.show_in_site_search || false,
            show_in_sitemap: seoData.show_in_sitemap || false,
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

const Layout = ({ children, params }) => {
    return <ClientLayout params={{ locale: params.locale }}>{children}</ClientLayout>;
};

export default Layout;