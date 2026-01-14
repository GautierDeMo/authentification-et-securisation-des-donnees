declare global {
  namespace NodeJS {
    interface ProcessEnv {
      DATABASE_URL: string;
      X_API_KEY: string;
      SESSION_SECRET: string;
    }
  }
}

export {};
