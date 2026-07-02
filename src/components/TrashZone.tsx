interface TrashZoneProps {
  /** A dragged note is currently over the zone */
  active: boolean
  ref: React.Ref<HTMLDivElement>
}

function TrashZone({ active, ref }: TrashZoneProps) {
  return (
    <div ref={ref} className={active ? 'trash trash-active' : 'trash'}>
      <span role="img" aria-label="Trash">
        🗑️
      </span>
      Drop here to delete
    </div>
  )
}

export default TrashZone
