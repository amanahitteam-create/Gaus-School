import { createCrudService } from "./baseService";
import { noticesSeed } from "../data/noticesSeed";

export const noticeService = createCrudService("notices", noticesSeed, "notice");