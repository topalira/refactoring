import './MyLayout.css';
import MyHeader from '../MyHeader/MyHeader';
import MyNav from '../MyNav/MyNav';
import MyMain from '../MyMain/MyMain';
import MySidebar from '../MySidebar/MySidebar';
import MyFooter from '../MyFooter/MyFooter';

const MyLayout = () => {
  const navItems = [
    { label: "Домой", href: "#" },
    { label: "Компоненты", href: "#components" },
    { label: "Контакты", href: "#contacts" }
  ];

  const sidebarLinks = [
    { label: "Документация", href: "#docs" },
    { label: "Быстрый старт", href: "#start" },
    { label: "О проекте", href: "#about" }
  ];

  return (
    <>
      <MyHeader version="v1.0" subtitle="Макет страницы на React (JSX)" />
      <MyNav items={navItems} />
      <div className="layout">
        <MyMain />
        <MySidebar sections={sidebarLinks} />
      </div>
      <MyFooter />
    </>
  );
};

export default MyLayout;
