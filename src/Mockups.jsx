// Device frames around real screens: Mari's live site and Kinlo's splash screen.
export const Laptop = () => (
  <div className="laptop">
    <div className="bar"><i /><i /><i /></div>
    <img src="/images/maris-desktop.jpg" alt="Mari’s Balloon Bar website on a computer" width="1200" height="750" />
  </div>
)

export const MarisPhone = () => (
  <div className="phone">
    <img src="/images/maris-phone.jpg" alt="Mari’s Balloon Bar website on a phone" width="462" height="1000" />
  </div>
)

export const KinloPhone = () => (
  <div className="phone kinlo">
    <img src="/images/kinlo-splash.jpg" alt="Kinlo app opening screen" width="700" height="700" />
  </div>
)

export const Mockup = ({ id }) => (
  <div className={`mockup ${id}`}>
    {id === 'maris' ? <><Laptop /><MarisPhone /></> : <KinloPhone />}
  </div>
)
