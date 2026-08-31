// import instance from "./auth-api";
import authInstance from "./auth-api";

export const requestFetchCards = async () => {
  const { data } = await authInstance.get('/LinkCards/');
  return data;
};

export const requestAddLinkCard = async body => {
  const { data } = await authInstance.post('/LinkCards/', body);
  return data;
};

export const requestDeleteLinkCard = async id => {
  const { data } = await authInstance.delete(`/LinkCards/${id}`);
  return data;
};
