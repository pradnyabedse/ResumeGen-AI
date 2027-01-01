import api from "./api";

export const generateMoreTechnicalQuestions = async (data) => {
  const response = await api.post(
    "/interview-questions/generate-technical",
    data
  );

  return response.data;
};

export const getGeneratedQuestions = async (reportId) => {
  const response = await api.get(
    `/interview-questions/${reportId}`
  );

  return response.data;
};