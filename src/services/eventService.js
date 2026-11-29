import { createCrudService } from "./baseService";
import { eventsSeed } from "../data/eventsSeed";

export const eventService = createCrudService("events", eventsSeed, "event");