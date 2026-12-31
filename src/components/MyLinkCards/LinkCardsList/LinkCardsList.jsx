import { useState, useRef } from 'react';
import styles from './link-cards-list.module.css';

const LINK_FIELDS = [
  { name: 'firstLinkName', url: 'firstLink' },
  { name: 'secondLinkName', url: 'secondLink' },
  { name: 'thirdLinkName', url: 'thirdLink' },
  { name: 'fourthLinkName', url: 'fourthLink' },
];

const LinkCardItem = ({ card, deleteCard, updateCard }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedCard, setEditedCard] = useState(card);
  const [isSaving, setIsSaving] = useState(false);

  const startEditing = () => {
    setEditedCard({ ...card });
    setIsEditing(true);
  };

  const cancelEditing = () => {
    setEditedCard({ ...card });
    setIsEditing(false);
  };

  const handleChange = (field, value) => {
    setEditedCard(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const favoriteLock = useRef(false);
const [isFavoriteLoading, setIsFavoriteLoading] = useState(false);

const toggleFavorite = async () => {
  if (favoriteLock.current || isEditing) return;

  favoriteLock.current = true;
  setIsFavoriteLoading(true);

  try {
    await updateCard(card._id, {
      favorite: !card.favorite,
    });
  } catch (error) {
    alert(error?.message || 'Failed to update favorite');
  } finally {
    setTimeout(() => {
      favoriteLock.current = false;
      setIsFavoriteLoading(false);
    }, 800);
  }
};

  const saveChanges = async () => {
    setIsSaving(true);

    try {
      await updateCard(card._id, {
        firstLinkName: editedCard.firstLinkName,
        firstLink: editedCard.firstLink,
        secondLinkName: editedCard.secondLinkName,
        secondLink: editedCard.secondLink,
        thirdLinkName: editedCard.thirdLinkName,
        thirdLink: editedCard.thirdLink,
        fourthLinkName: editedCard.fourthLinkName,
        fourthLink: editedCard.fourthLink,
      });

      setIsEditing(false);
    } catch (error) {
      alert(error || 'Failed to update card');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <li className={styles.card}>
      <div className={styles.cardsTitleDiv}>
        <h3 className={styles.cardsTitle}>{card.title}</h3>
      </div>

      <ul className={styles.cardsList}>
        {LINK_FIELDS.map(({ name, url }, index) => {
          const linkName = isEditing
            ? editedCard[name] || ''
            : card[name] || '';

          const linkUrl = isEditing
            ? editedCard[url] || ''
            : card[url] || '';

          if (!isEditing && (!linkName.trim() || !linkUrl.trim())) {
            return null;
          }

          return (
            <li key={name} className={styles.linkRow}>
              {isEditing ? (
                <div className={styles.editFields}>
                  <input
                    type="text"
                    value={linkName}
                    placeholder={`Link ${index + 1} name`}
                    onChange={e => handleChange(name, e.target.value)}
                    disabled={isSaving}
                  />

                  <input
                    type="url"
                    value={linkUrl}
                    placeholder={`Link ${index + 1} URL`}
                    onChange={e => handleChange(url, e.target.value)}
                    disabled={isSaving}
                  />
                </div>
              ) : (
                <a
                  href={linkUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className={styles.link}
                >
                  {linkName}
                </a>
              )}
            </li>
          );
        })}
      </ul>

      <div className={styles.cardsDecor}></div>

{!isEditing && (
  <label className={styles.favoriteLabel}>
    <input
      type="checkbox"
      className={styles.favoriteCheckbox}
      checked={Boolean(card.favorite)}
      onChange={toggleFavorite}
      disabled={isFavoriteLoading}
      aria-label="Add to favorites"
    />

    <span className={styles.favoriteStar}>
      {card.favorite ? '★' : '☆'}
    </span>
  </label>
)}
<div className={styles.cardActions}>
  {isEditing ? (
    <>
      <button
        type="button"
        onClick={saveChanges}
        disabled={isSaving}
        className={styles.saveButton}
        title="Save changes"
      >
        ✓
      </button>

      <button
        type="button"
        onClick={cancelEditing}
        disabled={isSaving}
        className={styles.cancelButton}
        title="Cancel changes"
      >
        ✕
      </button>
    </>
  ) : (
    <>
      <button
        type="button"
        onClick={startEditing}
        className={styles.editButton}
      >
        Edit
      </button>

      <button
        type="button"
        onClick={() => deleteCard(card._id)}
        className={styles.deleteButton}
      >
        Delete
      </button>
    </>
  )}
</div>

    </li>
  );
};

const LinkCardsList = ({ items, deleteCard, updateCard }) => {
  return (
    <div className={styles.cardsListContainer}>
      <ul className={styles.cardList}>
        {items.map(card => (
          <LinkCardItem
            key={card._id}
            card={card}
            deleteCard={deleteCard}
            updateCard={updateCard}
          />
        ))}
      </ul>
    </div>
  );
};

export default LinkCardsList;


//=======================DEAULT====================

// import styles from './link-cards-list.module.css';

// const LinkCardsList = ({ items, deleteCard }) => {
//   const elements = items.map(
//     ({
//       _id,
//       title,
//       firstLinkName,
//       firstLink,
//       secondLinkName,
//       secondLink,
//       thirdLinkName,
//       thirdLink,
//       fourthLinkName,
//       fourthLink,
//     }) => {
//       const links = [
//         { name: firstLinkName, url: firstLink },
//         { name: secondLinkName, url: secondLink },
//         { name: thirdLinkName, url: thirdLink },
//         { name: fourthLinkName, url: fourthLink },
//       ];

//       return (
//         <li key={_id} className={styles.card}>
//           <div className={styles.cardsTitleDiv}>
//             <h3 className={styles.cardsTitle}>{title}</h3>
//           </div>

//           <ul className={styles.cardsList}>
//             {links.map(
//               ({ name, url }, index) =>
//                 name?.trim() && url?.trim() ? (
//                   <li key={index}>
//                     <a
//                       href={url}
//                       target="_blank"
//                       rel="noreferrer noopener"
//                       className={styles.link}
//                     >
//                       {name}
//                     </a>
//                   </li>
//                 ) : null
//             )}
//           </ul>

//           <div className={styles.cardsDecor}></div>

//           <button
//             type="button"
//             className={styles.deleteButton}
//             onClick={() => deleteCard(_id)}
//           >
//             Delete
//           </button>
//         </li>
//       );
//     }
//   );

//   return (
//     <div className={styles.cardsListContainer}>
//       <ul className={styles.cardList}>{elements}</ul>
//     </div>
//   );
// };

// export default LinkCardsList;
