const asyncHandler = (fn) => async (req, res, next) => {
    try {
       await fn (req, res, next) 
    } catch (error) {
        res.this.status(error || 500).json({
            success: false,
            Message: error.message
        })
    }
}

// const asyncHandler = (requestHandler) => {
//     return (req, res, next) => {
//         Promise.resolve(
//             requestHandler(req, res, next)
//         ).catch((err) => next(err));
//     };
// };

export { asyncHandler };

export default asyncHandler