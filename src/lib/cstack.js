import Contentstack from "contentstack";
import ContentstackLivePreview from "@contentstack/live-preview-utils";
import {personalizeSDK} from './personalize.context';

function deserializeVariantIds () {
  if(personalizeSDK) {
    return personalizeSDK.getVariantAliases().join(',')
  }
  return ''
}

Contentstack.Utils.addEditableTags();

const Stack = Contentstack.Stack({
  api_key: process.env.CONTENTSTACK_API_KEY,
  delivery_token: process.env.CONTENTSTACK_DELIVERY_TOKEN,
  environment: process.env.CONTENTSTACK_ENVIRONMENT,
  branch: process.env.CONTENTSTACK_BRANCH
    ? process.env.CONTENTSTACK_BRANCH
    : "main",
  live_preview: {
    preview_token: process.env.CONTENTSTACK_PREVIEW_TOKEN,
    enable: true,
    host: process.env.CONTENTSTACK_PREVIEW_HOST,
  },
  // plugins: [new PersonalizePlugin()],
  // region: Contentstack.Region.NA
});

const getLocaleForURL = () => {
  if (typeof window === "undefined") return "en";
  return window.location.pathname?.split("/").filter(Boolean)[0];
};

ContentstackLivePreview.init({
  enable: "true",
  ssr: false,
  mode: "builder",
  stackSdk: Stack,
  clientUrlParams: {
    protocol: "https",
    host: process.env.CONTENTSTACK_APP_HOST,
    port: 443,
  },
  // editInVisualBuilderButton: {
  //   enable: false,
  // },
  stackDetails: {
    apiKey: process.env.CONTENTSTACK_API_KEY,
    environment: process.env.CONTENTSTACK_ENVIRONMENT,
    branch: process.env.CONTENTSTACK_BRANCH
      ? process.env.CONTENTSTACK_BRANCH
      : "main",
    locale: getLocaleForURL(),
  },
});

Stack.setHost(process.env.CONTENTSTACK_CDN_HOST);

export function cslp(content, key, index) {
  if (!content?.$) return {};
  else return content.$[key + index];
}

// eslint-disable-next-line import/no-anonymous-default-export
export default {
  getElement(id, type, locale) {
    return new Promise((resolve, reject) => {
      const Query = Stack.ContentType(type)
        .Entry(id)
        .variants(deserializeVariantIds())
        .addParam("include_applied_variants", "true")
        .language(locale ? locale : "en")
        .toJSON()
        .fetch()
        .then(
          function success(entry) {
            if (window.self !== window.top)
              Contentstack.Utils.addEditableTags(
                entry[0][0],
                type,
                true,
                locale
              );
            resolve(entry);
          },
          function error(err) {
            console.log("error", err);
            reject(err);
          }
        );
    });
  },

  getElementWithRefs(id, type, locale, references) {
    return new Promise((resolve, reject) => {
      const Query = Stack.ContentType(type)
        .Entry(id)
        .variants(deserializeVariantIds())
        .addParam("include_applied_variants", "true")
        .includeReference(...references)
        .language(locale ? locale : "en")
        .toJSON()
        .fetch()
        .then(
          function success(entry) {
            if (window.self !== window.top)
              Contentstack.Utils.addEditableTags(
                entry[0][0],
                type,
                true,
                locale
              );
            resolve(entry);
          },
          function error(err) {
            console.log("error", err);
            reject(err);
          }
        );
    });
  },

  getElementByUrl(type, url, locale) {
    return new Promise((resolve, reject) => {
      const Query = Stack.ContentType(type)
        .Query()
        .variants(deserializeVariantIds())
        .addParam("include_applied_variants", "true")
        .where("url", { $eq: url })
        .addParam("include_applied_variants", "true")
        .language(locale ? locale : "en")
        .toJSON()
        .find()
        .then(
          function success(data) {
            const entry = data[0][0];
            if (window.self !== window.top)
              Contentstack.Utils.addEditableTags(entry, type, true, locale);
            resolve(entry);
          },
          function error(err) {
            reject(err);
          }
        );
    });
  },

  getElementByUrlWithRefs(type, url, locale, references) {
    return new Promise((resolve, reject) => {
      const Query = Stack.ContentType(type)
        .Query()
        .variants(deserializeVariantIds())
        .addParam("include_applied_variants", "true")
        .where("url", { $eq: url })
        .language(locale ? locale : "en")
        .includeReference(...references)
        .toJSON()
        .find()
        .then(
          function success(data) {
            const entry = data[0][0];
            if (window.self !== window.top)
              Contentstack.Utils.addEditableTags(entry, type, true, locale);
            resolve(entry);
          },
          function error(err) {
            reject(err);
          }
        );
    });
  },

  getElementByType(type, locale) {
    return new Promise((resolve, reject) => {
      const Query = Stack.ContentType(type)
        .Query()
        .variants(deserializeVariantIds())
        .addParam("include_applied_variants", "true")
        .language(locale ? locale : "en")
        .toJSON()
        .find()
        .then(
          function success(entry) {
            if (window.self !== window.top)
              Contentstack.Utils.addEditableTags(
                entry[0][0],
                type,
                true,
                locale
              );
            resolve(entry);
          },
          function error(err) {
            console.log("error", err);
            reject(err);
          }
        );
    });
  },

  getElementByTypeWtihRefs(type, locale, references) {
    return new Promise((resolve, reject) => {
      const Query = Stack.ContentType(type)
        .Query()
        .variants(deserializeVariantIds())
        .addParam("include_applied_variants", "true")
        .language(locale ? locale : "en")
        .includeReference(...references)
        .toJSON()
        .find()
        .then(
          function success(entry) {
            if (window.self !== window.top)
              Contentstack.Utils.addEditableTags(
                entry[0][0],
                type,
                true,
                locale
              );
            resolve(entry);
          },
          function error(err) {
            console.log("error", err);
            reject(err);
          }
        );
    });
  },

  getElementsByTaxonomy(locale, term, references) {
    return new Promise((resolve, reject) => {
      const Query = Stack.Taxonomies()
        .equalAndBelow("taxonomies.product", term)
        .includeReference(...references)
        .toJSON()
        .find()
        .then(
          function success(entry) {
            for (let x = 0; x < entry[0].length; x++) {
              if (window.self !== window.top)
                Contentstack.Utils.addEditableTags(
                  entry[0][x],
                  type,
                  true,
                  locale
                );
            }
            resolve(entry);
          },
          function error(err) {
            console.log("error", err);
            reject(err);
          }
        );
    });
  },

  getElementByTypeByTaxonomy(type, locale, term) {
    return new Promise((resolve, reject) => {
      const Query = Stack.ContentType(type)
        .Query()
        .variants(deserializeVariantIds())
        .addParam("include_applied_variants", "true")
        .query({ "taxonomies.article": { $in: term } })
        .language(locale ? locale : "en")
        .toJSON()
        .find()
        .then(
          function success(entry) {
            for (let x = 0; x < entry[0].length; x++) {
              if (window.self !== window.top)
                Contentstack.Utils.addEditableTags(
                  entry[0][x],
                  type,
                  true,
                  locale
                );
            }
            resolve(entry);
          },
          function error(err) {
            console.log("error", err);
            reject(err);
          }
        );
    });
  },

  getPDPbyProduct(type, url, locale) {
    return new Promise((resolve, reject) => {
      const Query = Stack.ContentType(type)
        .Query()
        .addParam("include_applied_variants", "true")
        .where("product.data.url", url)
        .language(locale ? locale : "en")
        .toJSON()
        .find()
        .then(
          function success(entry) {
            if (window.self !== window.top)
              Contentstack.Utils.addEditableTags(
                entry[0][0],
                type,
                true,
                locale
              );
            resolve(entry[0][0]);
          },
          function error(err) {
            console.log("error", err);
            reject(err);
          }
        );
    });
  },

  getPLPbyCategory(type, url, locale) {
    return new Promise((resolve, reject) => {
      const Query = Stack.ContentType(type)
        .Query()
        .addParam("include_applied_variants", "true")
        .where("product_category.data.url", url)
        .language(locale ? locale : "en")
        .toJSON()
        .find()
        .then(
          function success(entry) {
            if (window.self !== window.top)
              Contentstack.Utils.addEditableTags(
                entry[0][0],
                type,
                true,
                locale
              );
            resolve(entry[0][0]);
          },
          function error(err) {
            console.log("error", err);
            reject(err);
          }
        );
    });
  },

  getElementByTypeByTaxonomyLocation(type, locale, term, references) {
    return new Promise((resolve, reject) => {
      const Query = Stack.ContentType(type)
        .Query()
        .variants(deserializeVariantIds())
        .addParam("include_applied_variants", "true")
        .query({ "taxonomies.locations": { $in: term } })
        .language(locale ? locale : "en")
        .includeReference(...references)

        .toJSON()
        .find()
        .then(
          function success(entry) {
            if (window.self !== window.top)
              Contentstack.Utils.addEditableTags(
                entry[0][0],
                type,
                true,
                locale
              );
            resolve(entry);
          },
          function error(err) {
            console.log("error", err);
            reject(err);
          }
        );
    });
  },

  searchFAQ(term, locale) {
    return new Promise((resolve, reject) => {
      const QueryQuestion = Stack.ContentType("faq")
        .Query()
        .variants(deserializeVariantIds())
        .addParam("include_applied_variants", "true")
        .regex("categories.faqs.question", term, "i");

      const QueryAnswer = Stack.ContentType("faq")
        .Query()
        .variants(deserializeVariantIds())
        .addParam("include_applied_variants", "true")
        .regex("categories.faqs.answer", term, "i");

      const Query = Stack.ContentType("faq")
        .Query()
        .variants(deserializeVariantIds())
        .addParam("include_applied_variants", "true")
        .or(QueryQuestion, QueryAnswer)
        .language(locale ? locale : "en")
        .toJSON()
        .find()
        .then(
          function success(entry) {
            resolve(entry);
          },
          function error(err) {
            console.log("error", err);
            reject(err);
          }
        );
    });
  },

  getStack() {
    return Stack;
  },

  getAllBags(locale) {
    return new Promise((resolve, reject) => {
      const Query = Stack.ContentType("bags")
        .Query()
        .variants(deserializeVariantIds())
        .addParam("include_applied_variants", "true")
        .language(locale ? locale : "en")
        .toJSON()
        .find()
        .then(
          function success(entry) {
            for (let x = 0; x < entry[0].length; x++) {
              if (window.self !== window.top)
                Contentstack.Utils.addEditableTags(
                  entry[0][x],
                  "bags",
                  true,
                  locale
                );
            }
            resolve(entry[0]);
          },
          function error(err) {
            console.log("error", err);
            reject(err);
          }
        );
    });
  },

  getBagByUrl(url, locale) {
    return new Promise((resolve, reject) => {
      const Query = Stack.ContentType("bags")
        .Query()
        .variants(deserializeVariantIds())
        .addParam("include_applied_variants", "true")
        .where("url", { $eq: url })
        .language(locale ? locale : "en")
        .toJSON()
        .find()
        .then(
          function success(data) {
            const entry = data[0][0];
            if (window.self !== window.top)
              Contentstack.Utils.addEditableTags(entry, "bags", true, locale);
            resolve(entry);
          },
          function error(err) {
            reject(err);
          }
        );
    });
  },
};

export const onEntryChange = ContentstackLivePreview.onEntryChange;
