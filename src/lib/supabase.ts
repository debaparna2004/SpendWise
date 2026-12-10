
import "react-native-url-polyfill/auto";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient, type SupportedStorage } from "@supabase/supabase-js";
import { Platform } from "react-native";

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!;

const storage: SupportedStorage = {
    getItem: async (key) => {
        if (Platform.OS === "web") {
            if (typeof window === "undefined") return null;
            try {
                return window.localStorage.getItem(key);
            } catch {
                return null;
            }
        }
        return AsyncStorage.getItem(key);
    },

    setItem: async (key, value) => {
        if (Platform.OS === "web") {
            if (typeof window !== "undefined") {
                try {
                    window.localStorage.setItem(key, value);
                } catch { }
            }
            return;
        }
        await AsyncStorage.setItem(key, value);
    },

    removeItem: async (key) => {
        if (Platform.OS === "web") {
            if (typeof window !== "undefined") {
                try {
                    window.localStorage.removeItem(key);
                } catch { }
            }
            return;
        }
        await AsyncStorage.removeItem(key);
    },
};

export const supabase = createClient(
    supabaseUrl,
    supabaseAnonKey,
    {
        auth: {
            storage,
            autoRefreshToken: true,
            persistSession: true,
            detectSessionInUrl: false,
        },
    }
);
