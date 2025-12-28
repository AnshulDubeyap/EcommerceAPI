import mongoose, {connect} from "mongoose";
import { envirnoment } from "../envirnoments/index";
import { logger } from "../utils/logger";


export const connectMongo = async() : Promise<void>=>{
    try {
        await mongoose.connect(envirnoment.DB.MONGODB_URI);
        logger.info("[Connected to the database]")
    } catch (error) {
        logger.error("[failed to connect to database]");
        logger.error(`${error}`)
    }
}