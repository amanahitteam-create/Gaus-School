import { createCrudService } from "./baseService";
import { gallerySeed } from "../data/gallerySeed";

export const galleryService = createCrudService("gallery", gallerySeed, "gallery");