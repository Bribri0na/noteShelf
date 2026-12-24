import { z } from "zod";

export const MAX_IMAGE_SIZE = 4 * 1024 * 1024; 

export const imageSchema = z
  .any()
  .optional()
  .refine(
    (files) => !files?.[0] || files[0].type.startsWith("image/"),
    "Please choose an image file",
  )
  .refine(
    (files) => !files?.[0] || files[0].size <= MAX_IMAGE_SIZE,
    "The image must be smaller than 4 MB",
  );
