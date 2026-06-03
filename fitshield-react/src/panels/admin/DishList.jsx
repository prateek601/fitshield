import DishCard from './DishCard'
import styles from './AdminReviewPanel.module.css'

export default function DishList({
  dishes,
  editingDishId,
  savingDishId,
  isSent,
  onEdit,
  onCancelEdit,
  onSave,
  onDelete,
  onAddDish,
  addingDish,
}) {
  return (
    <section className={styles.dishPanel} aria-labelledby="dishes-heading">
      <div className={styles.dishPanelHeader}>
        <h2 id="dishes-heading" className={styles.panelHeading}>
          AI-generated dishes
        </h2>
        {!isSent && (
          <button
            type="button"
            className={styles.btnSecondary}
            onClick={onAddDish}
            disabled={addingDish}
          >
            {addingDish ? 'Adding…' : '+ Add dish'}
          </button>
        )}
      </div>
      <ul className={styles.dishList}>
        {dishes.map((dish) => (
          <li key={dish.dish_id}>
            <DishCard
              dish={dish}
              isEditing={editingDishId === dish.dish_id}
              isSaving={savingDishId === dish.dish_id}
              isSent={isSent}
              onEdit={() => onEdit(dish.dish_id)}
              onCancelEdit={onCancelEdit}
              onSave={(updates) => onSave(dish.dish_id, updates)}
              onDelete={() => onDelete(dish)}
            />
          </li>
        ))}
      </ul>
    </section>
  )
}
