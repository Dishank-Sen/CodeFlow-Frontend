import { useCallback } from "react";
import { toast } from "sonner";

export interface ApiError {
  message?: string;
  code?: string;
  status?: number;
  details?: any;
}

/**
 * Custom hook for centralized error handling
 * Provides utilities to handle errors and display toast notifications
 */
export function useErrorHandler() {
  const handleError = useCallback((error: unknown, defaultMessage = "An error occurred") => {
    let errorMessage = defaultMessage;
    let errorCode: string | undefined;
    let status: number | undefined;

    if (error instanceof Error) {
      errorMessage = error.message;
    } else if (typeof error === "object" && error !== null) {
      const apiError = error as ApiError;
      errorMessage = apiError.message || defaultMessage;
      errorCode = apiError.code;
      status = apiError.status;
    } else if (typeof error === "string") {
      errorMessage = error;
    }

    console.error("Error handled:", {
      message: errorMessage,
      code: errorCode,
      status,
      originalError: error,
    });

    return {
      message: errorMessage,
      code: errorCode,
      status,
    };
  }, []);

  const showErrorToast = useCallback((error: unknown, defaultMessage = "An error occurred") => {
    const { message } = handleError(error, defaultMessage);
    toast.error(message);
    return message;
  }, [handleError]);

  const showSuccessToast = useCallback((message: string) => {
    toast.success(message);
  }, []);

  const showLoadingToast = useCallback((message: string) => {
    toast.loading(message);
  }, []);

  return {
    handleError,
    showErrorToast,
    showSuccessToast,
    showLoadingToast,
  };
}
