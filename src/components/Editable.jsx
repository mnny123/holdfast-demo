import { useEdit } from '../context/EditContext'

/**
 * Editable text. Renders plain text normally. When edit mode is on the
 * element becomes contentEditable with a visible outline: click it, retype
 * and click away to save. Only the text content is stored (no HTML), so
 * saved edits cannot inject markup. Clearing a text restores the default.
 */
export default function E({ k, as: Tag = 'span', className = '', children }) {
  const { text, editMode, save } = useEdit()
  const value = text(k, children)

  if (!editMode) return <Tag className={className}>{value}</Tag>

  return (
    <Tag
      className={`${className} editable-text`}
      contentEditable
      suppressContentEditableWarning
      spellCheck={false}
      role="textbox"
      aria-label="Editable site text"
      onClick={(e) => e.stopPropagation()}
      onKeyDown={(e) => {
        if (e.key === 'Enter') {
          e.preventDefault()
          e.currentTarget.blur() // commit
        }
      }}
      onBlur={(e) => save(k, e.currentTarget.textContent ?? '')}
    >
      {value}
    </Tag>
  )
}
