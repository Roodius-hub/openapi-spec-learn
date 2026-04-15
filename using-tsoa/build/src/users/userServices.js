"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserServices = void 0;
class UserServices {
    get(id, name) {
        return {
            id,
            email: "osmansai30@gmail.com",
            name: name !== null && name !== void 0 ? name : "osman",
            status: "sad",
            phoneNumber: [],
        };
    }
    ;
    create(UserCreationParams) {
        return Object.assign({ id: Math.floor(Math.random() * 10000), status: "sad" }, UserCreationParams);
    }
}
exports.UserServices = UserServices;
