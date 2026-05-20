// src/utils/apiResponse
export interface ApiResponseFormat {
  success: boolean;
  message: string;
  data: any;
  statusCode?: number;
  timestamp?: string;
}


// Standard API Response Format

export const apiResponse = (
  success: boolean,
  message: string,
  data: any = null,
  statusCode: number = 200
): ApiResponseFormat => {
  return {
    success,
    message,
    data,
    statusCode,
    timestamp: new Date().toISOString(),
  };
};