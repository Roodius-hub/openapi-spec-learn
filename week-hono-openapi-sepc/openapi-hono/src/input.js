import { z } from "@hono/zod-openapi";
// input from the routes
export const ParamsSchema = z.object({
    id: z.string().min(1).max(10).openapi({
        param: {
            name: "id",
            in: "path",
        },
        example: "12121211",
    })
});
