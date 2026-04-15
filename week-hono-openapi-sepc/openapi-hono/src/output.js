import { z } from "@hono/zod-openapi";
// output schema 
export const userSechema = z.object({
    name: z.string().min(1).max(10).openapi({
        example: "john"
    }),
    age: z.number().int().openapi({
        example: 12
    }),
    id: z.string().min(1).max(10).openapi({
        example: 34
    })
});
