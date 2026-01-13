declare global {
  namespace NodeJS {
    interface ProcessEnv {
      DATABASE_URL: string;
      X_API_KEY: string;
    }
  }
}

export {};
