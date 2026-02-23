import './MyCard.css';

const MyCard = ({ title, children }) => (
  <div className="card">
    <h3>{title}</h3>
    <div className="mutedCard">{children}</div>
  </div>
);

export default MyCard;
