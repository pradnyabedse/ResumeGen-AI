import api from './api'

const interviewService = {
    generateReport:async(formData)=>{
        const response = await api.post( "/interview-reports",
      formData)
         return response.data;
    },
      getMyReports: async () => {
    const response = await api.get("/interview-reports");
    console.log("responsein the service,,,,,,,,,,, ",response.data)
    return response.data;
  },
   getReportById: async (reportId) => {
  const response = await api.get(
    `/interview-reports/${reportId}`
  );
    return response.data;
  },
}


export const getReportById = async (id) => {
  const response = await api.get(`/interview-reports/${id}`);
  console.log("response",response.data)
  return response.data;
};


export default interviewService