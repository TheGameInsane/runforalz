import "reflect-metadata"
import { DataSource } from "typeorm"
import { User } from "./entity/User"
import { TempUser } from "./entity/TempUser"
import { Admin } from "./entity/Admin"

export const AppDataSource = new DataSource({
    type: "postgres",
    host: "localhost",
    port: 5432,
    username: "postgres",
    password: "Vinay@928",
    database: "runforalzheimer",
    synchronize: true,
    logging: false,
    entities: [User, TempUser, Admin],
    migrations: [],
    subscribers: [],
})
