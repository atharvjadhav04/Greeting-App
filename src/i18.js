import i18next from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";

i18next
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    debug: true,
    lng: "mr",
    resources: {
      en: {
        translation: {
          greeting: "Hello, Welcome"
        }
      },
      fr: {
        translation: {
          greeting: "Bonjour, Bienvenue"
        }
      },
      hi: {
        translation: {
          greeting: "नमस्ते, स्वागत है"
        }
      },
      mr: {
        translation: {
          greeting: "नमस्कार, स्वागत आहे"
        }
      }
    }
  });

export default i18next;