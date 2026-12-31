import { useSelector, useDispatch } from 'react-redux';

import { useEffect } from 'react';

import {
  fetchLinkCards,
  updateLinkCard,
  deleteLinkCard,
} from '../../redux/linkCards/link-cards-operations';

import LinkCardsList from 'components/MyLinkCards/LinkCardsList/LinkCardsList';

import { selectFavoriteLinkCards } from '../../redux/linkCards/cards-selectors';

import styles from './favoriteLinkCards.module.css';

const FavoriteLinkCardsElement = () => {
  const items = useSelector(selectFavoriteLinkCards);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchLinkCards());
  }, [dispatch]);

    const onUpdateCard = (id, body) => {
    return dispatch(updateLinkCard({ id, body })).unwrap();
  };

  const onDeleteCard = id => {
    dispatch(deleteLinkCard(id));
  };

  return (
    <div className={styles.cardsListContainer}>
      <LinkCardsList 
      items={items} 
      updateCard={onUpdateCard}
      deleteCard={onDeleteCard} 
      />

      {/* <ul className={styles.cardList}>{elements}</ul> */}
    </div>
  );
};

export default FavoriteLinkCardsElement;
