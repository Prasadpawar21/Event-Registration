import {Component} from 'react'
import './index.css'

const registrationStatus = {
  initial: 'INITIAL',
  registered: 'REGISTERED',
  ytr: 'YET_TO_REGISTER',
  closed: 'REGISTRATIONS_CLOSED',
}

class ActiveEventRegistrationDetails extends Component {
  registratedComponent = () => (
    <div className="notify-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/events-regestered-img.png"
        alt="registered"
        className="registratedComponent"
      />
      <h1 className="text-item">You have already registered for the event</h1>
    </div>
  )

  yetToRegisterComponent = () => (
    <div className="notify-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/events-register-img.png"
        alt="yet to register"
        className="yetToRegisterComponent"
      />
      <p className="text-item">
        A live performance brings so much to your relationship with dance .
        Seeing dance live can often make you fall in love with the beautiful art
        form.
      </p>
      <button type="button" className="registration-button">
        Register Here
      </button>
    </div>
  )

  registrationClosedComponent = () => (
    <div className="notify-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/events-registrations-closed-img.png"
        alt="registrations closed"
        className="registrationClosedComponent"
      />
      <h1 className="text-item-2">Registrations Are Closed Now!</h1>
      <p className="text-item">Stay tuned. We will reopen soon !</p>
    </div>
  )

  defaultComponent = () => (
    <p>Click on an event, to view its registration details</p>
  )

  render() {
    const {currActiveEventStatus} = this.props

    switch (currActiveEventStatus) {
      case registrationStatus.registered:
        return this.registratedComponent()

      case registrationStatus.ytr:
        return this.yetToRegisterComponent()

      case registrationStatus.closed:
        return this.registrationClosedComponent()

      default:
        return this.defaultComponent()
    }
  }
}

export default ActiveEventRegistrationDetails
