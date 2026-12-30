// import instance from "./auth-api";
import authInstance from "./auth-api";

export const requestFetchCards = async () => {
  const { data } = await authInstance.get('/LinkCards/');
  return data;
};

export const requestAddLinkCard = async body => {
  const cardData = {
    title: body.title,
    firstLinkName: body.firstName,
    firstLink: body.oneLink,
    secondLinkName: body.secondName,
    secondLink: body.twoLink,
    thirdLinkName: body.thirdName,
    thirdLink: body.threeLink,
    fourthLinkName: body.fourthName,
    fourthLink: body.fourLink,
    favorite: body.favorite,
  };

  const { data } = await authInstance.post('/LinkCards/', cardData);

  return data;
};

export const requestUpdateLinkCard = async (id, body) => {
  const { data } = await authInstance.put(`/LinkCards/${id}`, body);
  return data;
};

export const requestDeleteLinkCard = async id => {
  const { data } = await authInstance.delete(`/LinkCards/${id}`);
  return data;
};
