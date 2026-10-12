import { httpRouter } from "convex/server";
import { auth } from "./auth";

const http = httpRouter();
// Expose les routes internes de Convex Auth (clés publiques, rafraîchissement...).
auth.addHttpRoutes(http);
export default http;
