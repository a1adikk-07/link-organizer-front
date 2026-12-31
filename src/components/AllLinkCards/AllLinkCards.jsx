
import { useSelector, useDispatch } from 'react-redux';

import { selectFilteredCards } from '../../redux/linkCards/cards-selectors';

import LinkCardsList from 'components/MyLinkCards/LinkCardsList/LinkCardsList';

import {
  updateLinkCard,
  deleteLinkCard,
} from '../../redux/linkCards/link-cards-operations';

import styles from './all-link-cards.module.css';



const AllLinkCards = () => {
  const items = useSelector(selectFilteredCards);
  
  const dispatch = useDispatch();
  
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
  deleteCard={onDeleteCard}
  updateCard={onUpdateCard}
/>
    </div>
  );
};

export default AllLinkCards;
