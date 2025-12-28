import { app, configureAppLayer } from "./app";
import { envirnoment } from "./envirnoments";
import { logger } from "./utils/logger";
import http from "node:http"


const bootstrap = async() => {
    try {
        await configureAppLayer();
        const server = http.createServer(app);
        server.listen(envirnoment.APP.PORT, () => {
            logger.info(
                `[ ${envirnoment.APP.PORT} is listening on port ${envirnoment.APP.PORT}]`
            );
        });

        process.on('SIGINT', () => server.close());// when someone press crtl + c in the terminal it will close the server (gracefully)
    } catch (error) {
        logger.error(`[ Error bootstrapping the server ]`);
        logger.error(`${error}`);
        process.exitCode = 1;
    }
}

bootstrap();