import axiosInstance from "../customAxiosConfig/CustomAxiosConfig"; // adjust if needed

const SignUpAdminService = (adminData) => {
  return axiosInstance.post("/register-admin", adminData); // your backend endpoint
};

export default SignUpAdminService;
