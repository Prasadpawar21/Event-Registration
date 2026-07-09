import './index.css'

const EventItem = props => {
  const {eventDetails, onSelectingEvent} = props
  const {id, imageUrl, name, location, registrationStatus} = eventDetails

  const onClickingEvent = () => {
    onSelectingEvent(registrationStatus)
  }

  return (
    <li key={id} className="list-item-container">
      <button
        onClick={onClickingEvent}
        type="button"
        className="event-img-button"
      >
        <img src={imageUrl} alt="event" className="event-image" />
      </button>
      <p>{name}</p>
      <p>{location}</p>
    </li>
  )
}

export default EventItem
