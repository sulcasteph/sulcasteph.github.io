// The title block every room shares, so it only has to be written once.
export default function RoomHead({ num, title, es, children }) {
  return (
    <header>
      <p className="lbl">ROOM {num}</p>
      <h1 className="disp room-title">
        {title} <span className="es">{es}</span>
      </h1>
      <p className="room-sub">{children}</p>
    </header>
  )
}
