import axios from "axios";

const apiClient = axios.create({
  baseURL:
    import.meta.env.VITE_API_BASE_URL || "",

  timeout: 180000,
});

apiClient.interceptors.response.use(
  (response) => response,

  async (error) => {
    if (
      error.code === "ERR_CANCELED" ||
      error.name === "CanceledError"
    ) {
      return Promise.reject(
        new Error("Generation was cancelled.")
      );
    }

    if (error.code === "ECONNABORTED") {
      return Promise.reject(
        new Error(
          "The backend request timed out after three minutes."
        )
      );
    }

    if (!error.response) {
      return Promise.reject(
        new Error(
          "Cannot connect to the backend. " +
            "Confirm that Spring Boot is running on port 8085."
        )
      );
    }

    let message =
      `Request failed with status ` +
      `${error.response.status}.`;

    const responseData =
      error.response.data;

    if (
      typeof responseData === "string" &&
      responseData.trim()
    ) {
      message = responseData.trim();
    } else if (
      responseData &&
      typeof responseData === "object"
    ) {
      message =
        responseData.message ||
        responseData.error ||
        responseData.details ||
        message;
    }

    return Promise.reject(
      new Error(message)
    );
  }
);

export default apiClient;