import { useState } from 'react';
import './App.css';

const IMG = {
    steak: `${import.meta.env.BASE_URL}images/steak.jpg`,
    beef: `${import.meta.env.BASE_URL}images/beef.jpg`,
    "beef-cuts": `${import.meta.env.BASE_URL}images/beef-cuts.jpg`,
    "pork-cuts": `${import.meta.env.BASE_URL}images/pork-cuts.jpg`,
    sausages: `${import.meta.env.BASE_URL}images/sausages.jpg`,
    "lamb-chops": `${import.meta.env.BASE_URL}images/lamb-chops.jpg`,
    "chicken-breast": `${import.meta.env.BASE_URL}images/chicken-breast.jpg`,
    "chicken-drumsticks": `${import.meta.env.BASE_URL}images/chicken-drumsticks.jpg`,
    "butcher-shop": `${import.meta.env.BASE_URL}images/butcher-shop.jpg`,
};// Change your shop details here only
const SHOP = {
    name: "Annai Fresh Meats",
    tagline: "Butcher · Chicken · Mutton since 1990",
    address: "12, Gandhi Road, MS Puram, Cumbum - 641002",
    phone: "+91 8967543120",
    hours1: "Monday to Saturday",
    hours2: "6:00 – 13:00 and 16:00 – 20:30",
    hours3: "Sunday 6:00 – 13:00",
};

const dishes = [
    ["Pork roast with herbs", "pork-cuts"],
    ["Grilled sausages", "sausages"],
    ["Lemon chicken breast", "chicken-breast"],
    ["Rack of lamb chops", "lamb-chops"],
    ["Slow-braised beef", "beef-cuts"],
];

const promos = [
    ["Mutton chops", "steak", "850"],
    ["Beef joint", "beef", "420"],
    ["Chicken drumsticks", "chicken-drumsticks", "240"],
];

function App() {
    const [i, setI] = useState(0);
    const [ok, setOk] = useState(false);
    const [mail, setMail] = useState("");

    const shown = [0, 1, 2, 3].map((k) => dishes[(i + k) % dishes.length]);

    return (
        <>
            <header>
                <div className="bar">
                    <a className="logo" href="#top">
                        {SHOP.name}
                        <small>{SHOP.tagline}</small>
                    </a>
                    <nav aria-label="Main">
                        <a href="#dishes">Weekly dishes</a>
                        <a href="#offers">Offers</a>
                        <a href="#story">Our story</a>
                        <a href="#advice">Advice</a>
                        <a href="#visit">Visit</a>
                    </nav>
                </div>
            </header>

            <section className="hero" id="top">
                <img src={IMG.steak} alt="Rib steak on a board" />
                <div className="chalk">
                    <p>New Year special</p>
                    <h2>Mutton curry cut</h2>
                    <b>₹799</b>
                    <p>per kg · until 31 December</p>
                </div>
            </section>

            <section className="sec wrap" id="dishes">
                <div className="title">
                    <h2>Dishes of the week</h2>
                    <p>Cooked in our own kitchen, ready to take home</p>
                </div>
                <div className="row">
                    {shown.map(([n, k]) => (
                        <div className="card" key={n}>
                            <div className="ph">
                                <img src={IMG[k]} alt={n} />
                            </div>
                            <div className="t">{n}</div>
                        </div>
                    ))}
                </div>
                <div className="ctl">
                    <button
                        className="ghost"
                        onClick={() => setI((i + dishes.length - 1) % dishes.length)}
                    >
                        Previous
                    </button>
                    <button onClick={() => setI((i + 1) % dishes.length)}>
                        Next
                    </button>
                </div>
            </section>

            <section className="sec wrap" id="offers" style={{ paddingTop: 0 }}>
                <div className="title">
                    <h2>Our offers</h2>
                    <p>Quality meat at a fair price</p>
                </div>
                <div className="promo">
                    {promos.map(([n, k, p]) => (
                        <div className="pc" key={n}>
                            <img src={IMG[k]} alt={n} />
                            <span>
                                {n}
                                <em>₹{p}/kg</em>
                            </span>
                        </div>
                    ))}
                </div>
            </section>

            <section className="sec dark" id="story">
                <div className="wrap two">
                    <div>
                        <h2>Three generations at the block</h2>
                        <p>
                            Our grandfather opened the shop in 1962 with one cutting table and a simple rule: know the farmer, know the animal. We still buy whole carcasses from farms within 60 km and cut them to order every morning.
                        </p>
                        <button>Read our story</button>
                    </div>
                    <div className="ph">
                        <img src={IMG["butcher-shop"]} alt="Inside the butcher shop" />
                    </div>
                </div>
            </section>

            <section className="sec advice" id="advice">
                <div className="wrap two">
                    <div className="ph">
                        <img
                            src={IMG.steak}
                            style={{ objectPosition: "20% 80%" }}
                            alt="Steak ready to cook"
                        />
                    </div>
                    <div>
                        <h2>Our cooking advice</h2>
                        <p>
                            Take the meat out of the fridge 30 minutes before cooking, salt it just before it hits a hot pan, and rest it for as long as it cooked. Ask at the counter for a cut that suits your recipe.
                        </p>
                        <button>See all tips</button>
                    </div>
                </div>
            </section>

            <section className="sec wrap" id="visit">
                <div className="info">
                    <div>
                        <h3>Opening hours</h3>
                        <p>
                            {SHOP.hours1}
                            <br />
                            {SHOP.hours2}
                            <br />
                            {SHOP.hours3}
                        </p>
                    </div>
                    <div>
                        <h3>Newsletter</h3>
                        {ok ? (
                            <p>Thanks, you are subscribed.</p>
                        ) : (
                            <form
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    if (mail.includes("@")) setOk(true);
                                }}
                            >
                                <input
                                    type="email"
                                    required
                                    placeholder="Your email"
                                    value={mail}
                                    onChange={(e) => setMail(e.target.value)}
                                    aria-label="Email"
                                />
                                <button>Subscribe</button>
                            </form>
                        )}
                    </div>
                    <div>
                        <h3>Follow us</h3>
                        <p>
                            Facebook · Instagram
                            <br />
                            Weekly offers every Monday
                        </p>
                    </div>
                </div>
            </section>

            <footer>
                <div className="wrap">
                    <b>{SHOP.name}</b> · {SHOP.address} ·{" "}
                    <a href={`tel:${SHOP.phone.replace(/\s/g, "")}`}>
                        {SHOP.phone}
                    </a>
                </div>
            </footer>

            <div className="links">
                <div className="wrap">
                    {[
                        ["The shop", ["Our story", "Our farmers", "Jobs"]],
                        ["Butcher", ["Beef", "Pork", "Lamb", "Poultry"]],
                        ["Deli", ["Terrines", "Ready meals", "Platters"]],
                        ["Practical", ["Opening hours", "Order online", "Contact"]],
                    ].map(([h, l]) => (
                        <div key={h}>
                            <h4>{h}</h4>
                            {l.map((x) => (
                                <a href="#top" key={x}>
                                    {x}
                                </a>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}

export default App;