import generated = require("../generated");

async function getUser() {
const res = await  generated.DefaultService.getUser("1");
    console.log(res);
}



getUser();