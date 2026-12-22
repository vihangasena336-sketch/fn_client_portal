declare global {
  namespace Express {
    interface Request {
      auth?: {
        propertyCode: string | null;
        sessionId: string;
        userId: string;
        role: "ids_admin" | "property_user";
      };
    }
  }
}

export {};
