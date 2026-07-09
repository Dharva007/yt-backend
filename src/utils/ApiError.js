class ApiError extends Error {
  constructor (
    SatusCode,
    message = 'Something went wrong',
    errors = [],
    statck = ''
  ){
    super(message)
    this.SatusCode = SatusCode
    this.data = null
    this.message = message
    this.success = false;
    this.errors = errors
    
    
    if (statck) {
      this.stack = statck
    } else {
      Error.captureStackTrace(this, this.constructor)
    }
  }}

  export { ApiError }