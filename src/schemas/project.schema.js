import { z } from 'zod';

export const createProjectSchema = z.object({
    name: z
    .string("Please type the name of the project.")
    .min(4, "Name must include at leat 4 characters")
    .max(150),
    description: z
    .string("Please enter a brife description of the project."),
    start_date: z 
    .coerce
    .date("Type a valid start date"),
    end_date: z
    .coerce
    .date("Type a valid end date"),
    status: z
    .coerce
    .bigint("Please enter an int number")
    .min(0, "Please type a number bigger o equal to 0")
    .max(1, "Please type a number equal to o lower than 1."),
    leader: z
    .string("Please type a leader"),
    document: z
    .string("Type a valid document name")
});