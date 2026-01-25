import { axiosInstance } from "./axios";

export const signup = async (signupData) => {
  const response = await axiosInstance.post("/auth/signup", signupData);
  return response.data;
};


export const verifyEmail = async (data) => {
  const response = await axiosInstance.post("/auth/verify-email", data);
  return response.data;
};


export const login = async (loginData) => {
  const response = await axiosInstance.post("/auth/login", loginData);
  return response.data;
}

export const logout = async () => {
  const response = await axiosInstance.post("/auth/logout");
  return response.data;
}

export const fetchAuthUser = async () => {
  try{
    const response = await axiosInstance.get("/auth/me");
    return response.data;
  }
  catch(error){
    console.log("Error fetching auth user:", error);
    return null;
  }
}

export const createWhiteboard = async (title) => {
  const response = await axiosInstance.post("/whiteboard/create", { title });
  return response.data;
}

export const fetchWhiteboards = async () =>{
  const respose = await axiosInstance.get("/whiteboard/user-whiteboards");
  return respose.data;
}

export const deleteWhiteboard = async (roomId) => {
  const response = await axiosInstance.delete(`/whiteboard/delete/${roomId}`);
  return response.data;
}