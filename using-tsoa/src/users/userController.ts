import {
  Body,
  Controller,
  Get,
  Path,
  Post,
  Query,
  Route,
  SuccessResponse,
} from "tsoa";

import { User } from "./user";
import { UserCreationParams, UserServices } from "./userServices";


@Route("users")
export class UserController extends Controller {
    @Get("{userid}")
    public async getUser(
        @Path() userid: number, 
        @Query() name?: string,
    ) : Promise<User> {
        return new UserServices().get(userid, name);
    }

@SuccessResponse("201", "Created") // Custom success response
@Post()
public async createUser(
    @Body() requestBody: UserCreationParams
  ): Promise<void> {
    this.setStatus(201); // set return status 201
    new UserServices().create(requestBody);
    return;
  }

}

