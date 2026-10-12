"use client";

import { ConvexReactClient } from "convex/react";
import { ConvexAuthProvider } from "@convex-dev/auth/react";

const convex = new ConvexReactClient(process.env.NEXT_PUBLIC_CONVEX_URL);

// ConvexAuthProvider gère la session (jeton stocké dans le navigateur) et la
// transmet automatiquement à Convex. Il remplace ClerkProvider + ConvexProviderWithClerk.
export default function ConvexClientProvider({ children }) {
  return <ConvexAuthProvider client={convex}>{children}</ConvexAuthProvider>;
}
