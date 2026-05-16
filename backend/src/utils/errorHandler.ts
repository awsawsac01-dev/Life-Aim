export class AppError extends Error {
  statusCode: number;

  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
    Error.captureStackTrace(this, this.constructor);
  }
}

export const handleAsyncError = (
  fn: (...args: any[]) => Promise<any>
) => {
  return (...args: any[]) => Promise.resolve(fn(...args)).catch(args[2]);
};

export const sendErrorResponse = (error: any) => {
  return {
    success: false,
    statusCode: error.statusCode || 500,
    message: error.message || 'Internal Server Error',
  };
};
