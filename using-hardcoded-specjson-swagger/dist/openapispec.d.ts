export declare const openapispec: {
    openapi: string;
    info: {
        version: string;
        title: string;
    };
    components: {
        schemas: {
            User: {
                type: string;
                properties: {
                    id: {
                        type: string;
                        example: string;
                    };
                    name: {
                        type: string;
                        example: string;
                    };
                    age: {
                        type: string;
                        example: number;
                    };
                };
                required: string[];
            };
        };
        parameters: {};
    };
    paths: {
        "/users/{id}": {
            get: {
                parameters: {
                    schema: {
                        type: string;
                        minLength: number;
                        example: string;
                    };
                    required: boolean;
                    name: string;
                    in: string;
                }[];
                responses: {
                    "200": {
                        description: string;
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: string;
                                };
                            };
                        };
                    };
                };
            };
        };
    };
};
//# sourceMappingURL=openapispec.d.ts.map