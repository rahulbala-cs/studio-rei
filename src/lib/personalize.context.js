"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';

import Personalize from '@contentstack/personalize-edge-sdk';

const PersonalizeContext = createContext(null);
export let personalizeSDK = null;

// Create a hook to use the Personalization context
export const usePersonalize = () => {
  return useContext(PersonalizeContext)
}

// Create a provider component to wrap the application with the Personalization context
export const PersonalizeProvider = ({ children }) => {

    const [isInitialized, setIsInitialized] = useState(false)

    const initializePersonalizeSDK = async () => {
        try {
            // validates whether the CONTENTSTACK_PERSONALIZATION are present in .env.local file
            if (!process.env.CONTENTSTACK_PERSONALIZATION) {
                throw Error('PERSONALIZATION_PROJECT_UID not found')
            }
            
            // validates whether the CONTENTSTACK_PERSONALIZE_EDGE_API_URL are present in .env.local file and sets the edge api url
            // if not present, the default edge api url will be used
            // example: Personalize.setEdgeApiUrl('https://eu-personalize-edge.contentstack.com');
            if (process.env.CONTENTSTACK_PERSONALIZE_EDGE_API_URL) {
                Personalize.setEdgeApiUrl(process.env.CONTENTSTACK_PERSONALIZE_EDGE_API_URL)
            }
            
            // initializes the personalize SDK with the project UID
            const personalize = await Personalize.init(
                process.env.CONTENTSTACK_PERSONALIZATION
            )

            // sets the personalize SDK instance in the state
            personalizeSDK = personalize
        }

        catch(e) {

            console.error({initError: e})

        }

    }

    useEffect(() => {
        initializePersonalizeSDK().then(() => {
            setIsInitialized(true)
        })
    }, [])

    return (
        // Provide the Personalize context with the initialization status, initalized personalize SDK instance
        <PersonalizeContext.Provider
            value={ personalizeSDK }
        >
            {isInitialized && children}
        </PersonalizeContext.Provider>
    )
}