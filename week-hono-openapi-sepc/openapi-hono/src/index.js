import { createRoute } from "@hono/zod-openapi";
import { ParamsSchema } from "./input";
import { userSechema } from "./output";
import { OpenAPIHono } from "@hono/zod-openapi";
import { swaggerUI } from "@hono/swagger-ui";
const app = new OpenAPIHono();
const getUserroute = createRoute({
    method: 'get',
    path: 'user/{id}',
    request: {
        params: ParamsSchema
    },
    responses: {
        200: {
            content: {
                'application/json': {
                    schema: userSechema
                }
            },
            description: "Get The user Details"
        }
    }
});
const postUserRoute = createRoute({
    method: 'post',
    path: 'user/{id}',
    request: {
        params: ParamsSchema
    },
    responses: {
        200: {
            content: {
                'application/json': {
                    schema: userSechema
                }
            },
            description: "Get The user Details"
        }
    }
});
app.openapi(getUserroute, (c) => {
    const { id } = c.req.valid("param");
    return c.json({
        id,
        age: 20,
        name: 'women'
    });
});
app.openapi(postUserRoute, (c) => {
    const { id } = c.req.valid("param");
    return c.json({
        id,
        age: 20,
        name: 'women'
    });
});
app.doc('/doc', {
    openapi: '3.0.0',
    info: {
        version: '1.0.0',
        title: 'My api'
    },
});
app.get('/ui', swaggerUI({ url: '/doc' }));
export default app;
