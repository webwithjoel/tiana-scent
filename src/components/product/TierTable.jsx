import { formatNaira } from '../../utils/format'

export default function TierTable({ tiers, quantity }) {
  return (
    <div className="modal-tier-table">
      {tiers.map((tier) => {
        const active = quantity >= tier.min && (tier.max === null || quantity <= tier.max)
        return <div className={active ? 'active' : ''} key={tier.min}>
          <span>{tier.max ? `${tier.min}–${tier.max} pcs` : `${tier.min}+ pcs`}</span>
          <b>{formatNaira(tier.unit)}</b>
        </div>
      })}
    </div>
  )
}
