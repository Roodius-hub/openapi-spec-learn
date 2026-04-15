import express from "express";
import swaggerUi from 'swagger-ui-express';
import { openapispec } from './openapispec.js';
let port = 3000;
let app = express();
app.use(express.json());
let users = [
    { id: 1, name: "john doe" },
    { id: 2, name: "Jane doe" }
];
app.get("/user", (req, res) => {
    const { name } = req.query;
    if (name) {
        // @ts-ignore
        const filterUsered = users.filter(user => user.name.toLowerCase().includes(name.toLowerCase()));
        res.json(filterUsered);
    }
    else {
        res.json(users);
    }
});
// documentation 
app.use('/docs', swaggerUi.serve, swaggerUi.setup(openapispec));
app.listen(port);
//# sourceMappingURL=index.js.map