"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const generated = require("../generated");
async function getUser() {
    const res = await generated.DefaultService.getUser("1");
    console.log(res);
}
getUser();
//# sourceMappingURL=index.js.map