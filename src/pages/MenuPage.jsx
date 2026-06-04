import { NavBar } from '../components/Nav';
import { Headline } from '../components/Arrow';
import { Reservation } from './HomePage';

function PageHeader({ title, crumb, img, onOpen, onNav }) {
  return (
    <header
      className="fz-pagehead"
      style={{ backgroundImage: `linear-gradient(rgba(35,48,0,.55),rgba(35,48,0,.55)), url(/assets/${img}.jpg)` }}
    >
      <NavBar dark onOpen={onOpen} onNav={onNav} />
      <div className="fz-pagehead__inner">
        <div className="fz-crumb">Home <span>›</span> {crumb}</div>
        <h1 className="fz-pagehead__title">{title}</h1>
      </div>
    </header>
  );
}

const MENU_GROUPS = [
  {
    cat: 'Starters', items: [
      { price: '$20', name: 'Crispy Garden Spring Rolls' },
      { price: '$18', name: 'Cucumber & Avocado Salad' },
    ]
  },
  {
    cat: 'Mains', items: [
      { price: '$20', name: 'Deep Sea Snow White Cod Fillet' },
      { price: '$22', name: 'Steak With Rosemary Butter' },
      { price: '$20', name: 'Roasted Seasonal Vegetables' },
    ]
  },
  {
    cat: 'Desserts', items: [
      { price: '$15', name: 'Blueberry Almond Tart' },
      { price: '$16', name: 'Crepes with Oranges and Honey' },
    ]
  },
];

function PriceRow({ price, name }) {
  return (
    <div className="fz-price">
      <div className="fz-price__top">
        <span className="fz-price__val">{price}</span>
        <div className="fz-price__rule" />
      </div>
      <h4 className="fz-price__name">{name}</h4>
      <p className="fz-price__desc">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
    </div>
  );
}

export default function MenuPage({ onOpen, onNav }) {
  return (
    <div>
      <PageHeader title="Our Menu" crumb="Menu" img="menu-food-1" onOpen={onOpen} onNav={onNav} />
      {MENU_GROUPS.map(g => (
        <section className="fz-menupage fz-section" key={g.cat}>
          <Headline align="left" title={g.cat} sub="Seasonal selection, prepared fresh each morning." />
          <div className="fz-menu__grid">
            {g.items.map(it => <PriceRow key={it.name} {...it} />)}
          </div>
        </section>
      ))}
      <Reservation />
    </div>
  );
}

export { PageHeader };
