export const successResponse = <T>(data: T, message = "Request completed successfully") => ({
  success: true,
  data,
  message
});

export const errorResponse = (code: string, message: string) => ({
  success: false,
  error: {
    code,
    message
  }
});
