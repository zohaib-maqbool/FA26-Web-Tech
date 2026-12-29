// Log each request after its response has finished.
module.exports = function requestLogger(req, res, next) {
    const startTime = process.hrtime.bigint();

    res.on("finish", () => {
        const endTime = process.hrtime.bigint();
        const responseTime = Number(endTime - startTime) / 1000000;

        console.log(
            `${req.method} ${req.originalUrl} ${res.statusCode} - ${responseTime.toFixed(2)} ms`
        );
    });

    next();
};
