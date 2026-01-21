import express from "express"
import { TokenCallbackFn } from "morgan";

declare module 'morgan' {
  interface TokenIndexer {
    method: TokenCallbackFn
    url: TokenCallbackFn
    status: TokenCallbackFn
    res: TokenCallbackFn
    'response-time': TokenCallbackFn
  }
}

declare module 'express-session' {
  interface Session {
    user?: User
    jwt?: string
  }
}

declare module 'express' {
  interface Response {
    jsonResponse(): Response
  }
}

declare global {
  namespace NodeJS {
    interface ProcessEnv {
      DATABASE_URL: string
      JWT_SECRET: string
      SESSION_SECRET: string
      X_API_KEY: string
    }
  }
  namespace Express {
    interface Response {
      /**
       * Send a standard JSON response.
       * @param statusCode The HTTP code (ex: 200, 404, 500)
       * @param message A descriptive message for the client
       * @param data (Optional) Other data to send back.
       */
      jsonResponse(statusCode: number, message: string, data?: any): this;
    }
  }
}

interface User {
  id?: string
  email?: string
  password_hash?: string
  xApiKey?: string
}

export {}
