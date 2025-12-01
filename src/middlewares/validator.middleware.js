import { z } from 'zod';
export const validateSchema = (schema) => async (req, res, next) => {
    try {
        if(!req.body) return res.status(400).json({ message: 'There is no date to validate', error: [] });
        // console.log('request body validated:', req.body);
        const result = await schema.parseAsync(req.body);
        // console.log('Validation result:', result);
        req.body = result;
        next();
    } catch (error) {
        // console.error('Validation error:', error);
        if (error instanceof z.ZodError) {
            error.issues;
            // console.log('Zod validation issues:', error.issues);
            return res
                .status(400)
                .json({
                    message: 'Please check the provided data', 
                    error: error.issues
                });
        }
        return res
            .status(500)
            .json({
                message: 'There was an error, please try again later', 
                error: error
            });
    }
};