import createNextIntlPlugin from 'next-intl/plugin';
 
const withNextIntl = createNextIntlPlugin();
 
/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: false,
    env:{
        API_KEY: process.env.API_KEY,
        DELIVERY_TOKEN: process.env.DELIVERY_TOKEN,
        ENVIRONMENT: process.env.ENVIRONMENT,
        PREVIEW_TOKEN: process.env.PREVIEW_TOKEN,
        CONTENTSTACK_API_KEY: process.env.CONTENTSTACK_API_KEY,
        CONTENTSTACK_DELIVERY_TOKEN: process.env.CONTENTSTACK_DELIVERY_TOKEN,
        CONTENTSTACK_ENVIRONMENT: process.env.CONTENTSTACK_ENVIRONMENT,
        CONTENTSTACK_PREVIEW_TOKEN: process.env.CONTENTSTACK_PREVIEW_TOKEN,
        CONTENTSTACK_REGION: process.env.CONTENTSTACK_REGION,
        CONTENTSTACK_PERSONALIZATION: process.env.CONTENTSTACK_PERSONALIZATION,
        CONTENTSTACK_BRANCH: process.env.CONTENTSTACK_BRANCH,
        CONTENTSTACK_TERM: process.env.CONTENTSTACK_TERM,
        RED_PANDA_COMMERCE_ID: process.env.RED_PANDA_COMMERCE_ID,
        LYTICS_TAG: process.env.LYTICS_TAG,
        CONTENTSTACK_AUTOMATIONS_API_URL: process.env.CONTENTSTACK_AUTOMATIONS_API_URL,
        LYTICS_API_KEY: process.env.LYTICS_API_KEY,
        LYTICS_COLLECTION_ID: process.env.LYTICS_COLLECTION_ID,
        NEXT_PUBLIC_SUPABASE_URL: typeof process.env.NEXT_PUBLIC_SUPABASE_URL === 'string' && !process.env.NEXT_PUBLIC_SUPABASE_URL.includes('https://') ? `https://${process.env.NEXT_PUBLIC_SUPABASE_URL}` : process.env.NEXT_PUBLIC_SUPABASE_URL,
        CONTENTSTACK_APP_HOST: process.env.CONTENTSTACK_APP_HOST || 'app.contentstack.com',
        CONTENTSTACK_CDN_HOST: process.env.CONTENTSTACK_CDN_HOST || 'cdn.contentstack.io',
        CONTENTSTACK_PREVIEW_HOST: process.env.CONTENTSTACK_PREVIEW_HOST || 'rest-preview.contentstack.com',
        CONTENTSTACK_PERSONALIZE_EDGE_API_URL: typeof process.env.CONTENTSTACK_PERSONALIZE_EDGE_API_URL === 'string' ? (!process.env.CONTENTSTACK_PERSONALIZE_EDGE_API_URL.includes('https://') ? `https://${process.env.CONTENTSTACK_PERSONALIZE_EDGE_API_URL}` : process.env.CONTENTSTACK_PERSONALIZE_EDGE_API_URL) : 'https://personalize-edge.contentstack.com',   
    }
};
 
export default withNextIntl(nextConfig);