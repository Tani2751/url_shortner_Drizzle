import z, { url } from "zod";



export const shortnerScheme = z.object({
    url: z
        .string("URL is required.")
        .trim()
        .url("please enter valid URL.")
        .max(1024, "URL cannot be longer than 1024 characters."),

    shortcode: z
        .string("shortcode is required.")
        .trim()
        .min(3, 'shortcode must at least 3 characters long.')
        .max(20, 'shortcode must at most 20 characters long.')
})  