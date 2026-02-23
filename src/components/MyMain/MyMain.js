import './MyMain.css';
import MyCard from '../MyCard/MyCard';

const MyMain = () => (
  <main className="main">
    <h2>Главная область</h2>
    <p>Макет страницы на React + JSX (без состояния).</p>

    <div className="cards">
      <MyCard title="Карточка 1">Простой текст в карточке.</MyCard>
      <MyCard title="Карточка 2">Компонент можно переиспользовать.</MyCard>
      <MyCard title="Карточка 3">JSX упрощает структуру.</MyCard>
      <MyCard title="Карточка 4">Всё без useState.</MyCard>
    </div>
  </main>
);

export default MyMain;
