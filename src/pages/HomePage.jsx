import { useState } from 'react';
import { NavBar } from '../components/Nav';
import { Arrow, Filled, Outline, ArrowLink, Field, Dropdown, Headline } from '../components/Arrow';

const MENU_ITEMS = [
  { price: '$20', name: 'Deep Sea Snow White Cod Fillet' },
  { price: '$22', name: 'Steak With Rosemary Butter' },
  { price: '$18', name: 'Cucumber Salad' },
  { price: '$90', name: 'Natural Wine Pairing' },
];

function PriceRow({ price, name, dark }) {
  return (
    <div className="fz-price">
      <div className="fz-price__top">
        <span className="fz-price__val" style={{ color: dark ? '#fff' : 'var(--ink)' }}>{price}</span>
        <div className="fz-price__rule" style={{ borderColor: dark ? '#fff' : 'var(--ink)' }} />
      </div>
      <h4 className="fz-price__name" style={{ color: dark ? '#fff' : 'var(--ink)' }}>{name}</h4>
      <p className="fz-price__desc">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
    </div>
  );
}

function Hero({ onOpen, onNav }) {
  return (
    <section className="fz-hero">
      <NavBar dark onOpen={onOpen} onNav={onNav} />
      <div className="fz-hero__top">
        <div className="fz-hero__head">
          <h1 className="fz-hero__title">Healthy Eating<br />is important<br />part of lifestyle</h1>
          <p className="fz-hero__sub">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Neque congue arcu.</p>
        </div>
        <div className="fz-hero__scroll">
          <span>Scroll</span>
          <i />
        </div>
        <div className="fz-hero__img" style={{ backgroundImage: 'url(/assets/food-hero.jpg)' }} />
      </div>
      <div className="fz-hero__row">
        <div className="fz-hero__box">
          <div className="fz-hero__boximg" style={{ backgroundImage: 'url(/assets/food-diet.jpg)' }} />
          <h3>Start to plan your diet today</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Neque congue arcu.</p>
        </div>
        <div className="fz-hero__spices">
          {[0, 1, 2].map(i => (
            <div key={i} style={{ backgroundImage: 'url(/assets/food-spices.jpg)' }} />
          ))}
        </div>
      </div>
    </section>
  );
}

function MenuSection() {
  return (
    <section className="fz-menu fz-section">
      <Headline align="left" title="Our Menu" sub="This is a section of your menu. Give your section a brief description." />
      <div className="fz-menu__grid">
        {MENU_ITEMS.map(m => <PriceRow key={m.name} {...m} />)}
      </div>
    </section>
  );
}

function ChefSection() {
  return (
    <section className="fz-chef">
      <img className="fz-chef__leaf fz-chef__leaf--1" src="/assets/leaf-1.svg" alt="" />
      <img className="fz-chef__leaf fz-chef__leaf--2" src="/assets/leaf-2.svg" alt="" />
      <div className="fz-chef__photo">
        <div className="fz-chef__man" style={{ backgroundImage: 'url(/assets/chef.png)' }} />
        <div className="fz-chef__plate" style={{ backgroundImage: 'url(/assets/chef-plate.png)' }} />
      </div>
      <div className="fz-chef__copy">
        <h2>Excellent cook</h2>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibus
          imperdiet. Turpis egestas ultricies purus auctor tincidunt lacus nunc.
        </p>
      </div>
    </section>
  );
}

const FEATURES = [
  { icon: 'fish', label: 'Premium Quality' },
  { icon: 'carrot', label: 'Seasonal Vegetables' },
  { icon: 'lemon', label: 'Fresh Fruit' },
];

function Features() {
  return (
    <section className="fz-features fz-section">
      {FEATURES.map(f => (
        <div className="fz-iconbox" key={f.icon}>
          <div className="fz-iconbox__well">
            <img src={`/assets/icon-${f.icon}.svg`} alt="" />
          </div>
          <h3>{f.label}</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Neque congue arcu.</p>
        </div>
      ))}
    </section>
  );
}

const POSTS = [
  { cat: 'Nutrition', img: 'blog-1', title: 'Fruit and vegetables and protection against diseases', author: 'Jane Cooper' },
  { cat: 'Recipes', img: 'menu-food-1', title: "Asparagus Spring Salad with Rocket, Goat's Cheese", author: 'Dianne Russell' },
];

export function BlogCard({ post, onNav }) {
  return (
    <article className="fz-blogcard">
      <div className="fz-blogcard__img" style={{ backgroundImage: `url(/assets/${post.img}.jpg)` }}>
        <span className="fz-tag">{post.cat}</span>
      </div>
      <div className="fz-blogcard__meta">
        <img className="fz-blogcard__ava" src="/assets/avatar.png" alt="" />
        <span>{post.author}</span>
        <span className="fz-dot">·</span>
        <span>October 17, 2026</span>
      </div>
      <h3 className="fz-blogcard__title">{post.title}</h3>
      <p className="fz-blogcard__excerpt">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Neque congue arcu.</p>
      <ArrowLink onClick={() => onNav && onNav('blog')}>Read More</ArrowLink>
    </article>
  );
}

function RecentPosts({ onNav }) {
  return (
    <section className="fz-posts fz-section">
      {POSTS.map(p => <BlogCard key={p.title} post={p} onNav={onNav} />)}
    </section>
  );
}

export function Reservation() {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('8:00 pm');
  const [guests, setGuests] = useState('2 People');
  const [done, setDone] = useState(false);
  return (
    <section className="fz-reserve">
      <Headline title="Make a Reservation" sub="Get in touch with restaurant" />
      <div className="fz-reserve__form">
        <Field placeholder="dd/mm/yyyy" value={date} onChange={setDate} />
        <Dropdown value={time} options={['6:00 pm', '7:00 pm', '8:00 pm', '9:00 pm']} onChange={setTime} />
        <Dropdown value={guests} options={['1 Person', '2 People', '4 People', '6 People']} onChange={setGuests} />
      </div>
      <div className="fz-reserve__cta">
        <Filled onClick={() => setDone(true)} style={{ fontSize: 26 }}>
          {done ? 'Booked ✓' : 'Book Now'}
        </Filled>
      </div>
    </section>
  );
}

const CATS = [
  { name: 'Starters', img: 'category-1' },
  { name: 'Mains', img: 'category-2' },
  { name: 'Soups', img: 'menu-food-1' },
];

function CategorySection({ onNav }) {
  return (
    <section className="fz-category fz-section">
      <Headline title="Calories Energy Balance" sub="Lorem ipsum dolor sit amet, consectetur adipiscing elit." />
      <div className="fz-category__grid">
        {CATS.map(c => (
          <button
            key={c.name}
            className="fz-cat"
            onClick={() => onNav('menu')}
            style={{ backgroundImage: `url(/assets/${c.img}.jpg)` }}
          >
            <div className="fz-cat__grad" />
            <span className="fz-cat__name">{c.name}</span>
            <span className="fz-cat__arrow"><Arrow color="#fff" w={40} /></span>
          </button>
        ))}
      </div>
    </section>
  );
}

const QUOTES = [
  { text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibus imperdiet. Turpis egestas ultricies purus Lorem ipsum dolor sit amet.', name: 'John Doe', role: 'Blogger' },
  { text: 'Fresh, seasonal and beautifully plated — Food Zero changed the way our family thinks about eating well every single week.', name: 'Emily Stone', role: 'Nutritionist' },
  { text: 'A calm, considered menu. Every dish feels like it was designed as carefully as the room it is served in.', name: 'Marcus Lee', role: 'Food Critic' },
];

function Testimonials() {
  const [i, setI] = useState(0);
  const q = QUOTES[i];
  return (
    <section className="fz-testi fz-section">
      <div className="fz-testi__mark">"</div>
      <p className="fz-testi__quote">" {q.text}</p>
      <div className="fz-testi__foot">
        <div className="fz-testi__client">
          <img className="fz-testi__ava" src="/assets/avatar.png" alt="" />
          <div>
            <div className="fz-testi__name">{q.name}</div>
            <div className="fz-testi__role">{q.role}</div>
          </div>
        </div>
        <div className="fz-testi__pager">
          <button onClick={() => setI((i + QUOTES.length - 1) % QUOTES.length)}>
            <Arrow dir="left" color="var(--ink)" w={42} />
          </button>
          <span>{i + 1} / {QUOTES.length}</span>
          <button onClick={() => setI((i + 1) % QUOTES.length)}>
            <Arrow color="var(--ink)" w={42} />
          </button>
        </div>
      </div>
    </section>
  );
}

export default function HomePage({ onOpen, onNav }) {
  return (
    <div>
      <Hero onOpen={onOpen} onNav={onNav} />
      <MenuSection />
      <ChefSection />
      <Features />
      <RecentPosts onNav={onNav} />
      <Reservation />
      <CategorySection onNav={onNav} />
      <Testimonials />
    </div>
  );
}
