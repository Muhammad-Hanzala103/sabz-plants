// UndoMessage: offers to bring the cart back after it was cleared.
function UndoMessage({ onUndo, onClose }) {
  return (
    <div className="undo">
      <p>Cart cleared</p>
      <button type="button" className="button button-light" onClick={onUndo}>
        Undo
      </button>
      <button type="button" className="button button-ghost" onClick={onClose}>
        Dismiss
      </button>
    </div>
  )
}

export default UndoMessage
