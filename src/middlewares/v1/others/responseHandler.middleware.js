const responseHandlerMiddleware = (req, res, next) => {
  res.jsonResponse = (statusCode, message, data = null) => {
    const isSuccess = statusCode >= 200 && statusCode <= 300
    const responsePayload = {
      success: isSuccess,
      code: statusCode,
      message: message,
      data: data,
      timestamp: new Date().toISOString(),
    }
    return res.status(statusCode).json(responsePayload)
  }
  next()
}

module.exports = responseHandlerMiddleware
