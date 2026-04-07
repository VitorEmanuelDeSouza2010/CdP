import { response, Router } from "express";

import perController from "./controllers/personagens";

const routes = Router();

routes.get("/", (request, response) => response.status(200).json({ success: true }));

routes.get("/personagens", perController.list);

routes.get("/personagens/:id", perController.getById);
routes.post("/personagens", perController.create)

routes.put("/personagens/:id", perController.update);
routes.delete("/personagens/:id", perController.delete);

export default routes;