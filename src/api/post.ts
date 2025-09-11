import { axiosPrivate } from "./index";

export const fetchPosts = async () => {
  const response = await axiosPrivate.get('/posts');
  return response.data;
}

export const createPost = async (postData: { id: string }) => {
  const response = await axiosPrivate.post('/posts', postData);
  return response.data;
}