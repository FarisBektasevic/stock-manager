import { useState, useEffect } from 'react'

interface PriceEditorProps {
  productName: string
  regularPrice: string
  salePrice: string
  onUpdate: (regularPrice: string, salePrice: string) => void
  updating: boolean
  updateStatus: 'idle' | 'success' | 'error'
  statusMessage?: string
}

export function PriceEditor({
  productName,
  regularPrice,
  salePrice,
  onUpdate,
  updating,
  updateStatus,
  statusMessage,
}: PriceEditorProps) {
  const [newRegular, setNewRegular] = useState('')
  const [newSale, setNewSale] = useState('')

  useEffect(() => {
    if (updateStatus === 'success') {
      setNewRegular('')
      setNewSale('')
    }
  }, [updateStatus])

  const canSubmit = (newRegular !== '' || newSale !== '') && !updating

  function handleSubmit() {
    if (!canSubmit) return
    onUpdate(newRegular, newSale)
  }

  function formatPrice(price: string) {
    return price ? `${price} RSD` : '—'
  }

  return (
    <div className="price-editor">
      <div className="price-editor__titlebar">
        <div className="price-editor__titlebar-dots">
          <span className="price-editor__dot price-editor__dot--r" />
          <span className="price-editor__dot price-editor__dot--y" />
          <span className="price-editor__dot price-editor__dot--g" />
        </div>
        <span className="price-editor__titlebar-label">UPRAVLJANJE CENAMA</span>
      </div>

      <div className="price-editor__header">
        <span className="price-editor__product-name">{productName}</span>
      </div>

      <div className="price-editor__current-prices">
        <div className="price-editor__price-display">
          <span className="price-editor__price-label">REDOVNA CENA</span>
          <span className="price-editor__price-value">{formatPrice(regularPrice)}</span>
        </div>
        <div className="price-editor__price-display">
          <span className="price-editor__price-label">SNIŽENA CENA</span>
          <span className="price-editor__price-value price-editor__price-value--sale">
            {formatPrice(salePrice)}
          </span>
        </div>
      </div>

      <div className="price-editor__divider" />

      <div className="price-editor__inputs">
        <div className="price-editor__field">
          <label className="price-editor__field-label">NOVA REDOVNA CENA</label>
          <div className="price-editor__input-row">
            <input
              className="price-editor__input"
              type="number"
              min="0"
              step="0.01"
              placeholder={regularPrice || '—'}
              value={newRegular}
              onChange={(e) => setNewRegular(e.target.value)}
              disabled={updating}
            />
            <span className="price-editor__currency">RSD</span>
          </div>
        </div>

        <div className="price-editor__field">
          <label className="price-editor__field-label">NOVA SNIŽENA CENA</label>
          <div className="price-editor__input-row">
            <input
              className="price-editor__input"
              type="number"
              min="0"
              step="0.01"
              placeholder={salePrice || '—'}
              value={newSale}
              onChange={(e) => setNewSale(e.target.value)}
              disabled={updating}
            />
            <span className="price-editor__currency">RSD</span>
          </div>
        </div>
      </div>

      <div className="price-editor__footer">
        {updateStatus === 'success' && (
          <span className="price-editor__status price-editor__status--ok">✓ CENA AŽURIRANA</span>
        )}
        {updateStatus === 'error' && (
          <span className="price-editor__status price-editor__status--err">
            ✗ {statusMessage ?? 'Greška pri ažuriranju'}
          </span>
        )}
        <button
          className="btn btn--price-apply"
          onClick={handleSubmit}
          disabled={!canSubmit}
        >
          {updating ? '[ AŽURIRANJE... ]' : '[ PRIMENI CENU ]'}
        </button>
      </div>
    </div>
  )
}
