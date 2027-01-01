import api from "./api";
export const submitPracticeAnswer = async(data)=>{
 const response = await api.post(
    "/interview-practice/submit",
    data
  );

  return response.data;
}
export const getMyPracticeHistory = async () => {
  const response = await api.get(
    "/interview-practice"
  );

  return response.data;
};

export const getPracticeById = async (id) => {
  const response = await api.get(
    `/interview-practice/${id}`
  );

  return response.data;
};