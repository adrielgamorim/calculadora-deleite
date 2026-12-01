/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_KEY: string;
  readonly VITE_MESSAGING_SENDER_ID: string;
  readonly VITE_APP_ID: string;
  readonly VITE_MEASUREMENT_ID: string;
  /** Comma-separated list of authorized Google accounts */
  readonly VITE_WHITELIST: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
