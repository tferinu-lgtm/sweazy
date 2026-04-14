import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const PRODUCTS = [
  { id: 1, name: "Sweazy Hoodie", price: 49 },
  { id: 2, name: "Sweazy T-Shirt", price: 25 },
  { id: 3, name: "Sweazy Cap", price: 19 }
];

export default function Home() {
  const [cart, setCart] = useState([]);

  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);

  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [orderDone, setOrderDone] = useState(false);

  const [popupMessage, setPopupMessage] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  const [address, setAddress] = useState("");

  const addToCart = (p) => setCart([...cart, p]);

  const total = cart.reduce((a, b) => a + b.price, 0);
  const finalTotal = total - discount;

  // REGISTER
  const register = () => {
    if (!email.includes("@")) {
      setPopupMessage("Email non valida ❌");
      setShowPopup(true);
      return;
    }

    if (password.length < 4) {
      setPopupMessage("Password troppo corta ❌");
      setShowPopup(true);
      return;
    }

    const username = email.split("@")[0];

    const newUser = { email, password, username };

    setUsers([...users, newUser]);
    setCurrentUser(newUser);

    setPopupMessage(`🎉 Benvenuto SWEAZY ${username}!`);
    setShowPopup(true);
  };

  // LOGIN
  const login = () => {
    const found = users.find(
      (u) => u.email === email && u.password === password
    );

    if (!found) {
      setPopupMessage("Account non trovato ❌");
      setShowPopup(true);
      return;
    }

    setCurrentUser(found);
    setPopupMessage("Login effettuato ✔");
    setShowPopup(true);
  };

  const logout = () => {
    setCurrentUser(null);
    setCart([]);
    setDiscount(0);
  };

  const applyCoupon = () => {
    if (coupon === "SWEAZY10") setDiscount(total * 0.1);
    else {
      setPopupMessage("Codice non valido ❌");
      setShowPopup(true);
    }
  };

  return (
    <div
      style={{
        background: "#0a0a0a",
        color: "white",
        minHeight: "100vh",
        fontFamily: "sans-serif",
        overflowX: "hidden"
      }}
    >

      {/* NAV */}
      <motion.div
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        style={{
          display: "flex",
          justifyContent: "space-between",
          padding: 20,
          borderBottom: "1px solid #222"
        }}
      >
        <motion.h1 whileHover={{ scale: 1.1 }}>
          SWEAZY
        </motion.h1>

        <motion.div whileHover={{ scale: 1.1 }}>
          Cart: {cart.length}
        </motion.div>
      </motion.div>

      {/* HERO */}
      <div style={{ textAlign: "center", padding: 50 }}>
        <motion.h1
          initial={{ opacity: 0, y: 60, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8 }}
          style={{ fontSize: 55 }}
        >
          SWEAZY
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          style={{ color: "gray" }}
        >
          Choose your dress, define yourself
        </motion.p>
      </div>

      {/* AUTH */}
      {!currentUser ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          style={{ textAlign: "center" }}
        >
          <h3>Login / Register</h3>

          <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
          <br />

          <input
            placeholder="Password"
            type="password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <br />

          <button onClick={login}>Login</button>
          <button onClick={register}>Register</button>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ textAlign: "center" }}
        >
          <h3>Benvenuto {currentUser.username} 👋</h3>
          <button onClick={logout}>Logout</button>
        </motion.div>
      )}

      {/* PRODUCTS */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 20,
          padding: 20
        }}
      >
        {PRODUCTS.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: i * 0.15 }}
            whileHover={{
              scale: 1.07,
              boxShadow: "0px 10px 30px rgba(255,255,255,0.1)"
            }}
            whileTap={{ scale: 0.95 }}
            style={{ background: "#111", padding: 15, borderRadius: 12 }}
          >
            <h3>{p.name}</h3>
            <p>€{p.price}</p>

            <button
              onClick={() => {
                if (!currentUser) {
                  setPopupMessage("Devi registrarti per acquistare 🛑");
                  setShowPopup(true);
                  return;
                }
                addToCart(p);
              }}
            >
              Add
            </button>
          </motion.div>
        ))}
      </div>

      {/* CART */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ padding: 20, borderTop: "1px solid #222" }}
      >
        <h2>Cart</h2>

        {cart.map((c, i) => (
          <div key={i}>
            {c.name} - €{c.price}
          </div>
        ))}

        <h3>Total: €{total}</h3>
        <h3>Final: €{finalTotal}</h3>

        {currentUser && (
          <>
            <input
              placeholder="Codice sconto"
              onChange={(e) => setCoupon(e.target.value)}
            />
            <button onClick={applyCoupon}>Applica</button>

            <br />

            <button onClick={() => setCheckoutOpen(true)}>
              Checkout
            </button>
          </>
        )}
      </motion.div>

      {/* CHECKOUT */}
      <AnimatePresence>
        {checkoutOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,0.85)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center"
            }}
          >
            <motion.div
              initial={{ scale: 0.7 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.7 }}
              transition={{ type: "spring", stiffness: 120 }}
              style={{
                background: "#111",
                padding: 30,
                borderRadius: 12,
                textAlign: "center"
              }}
            >
              <h2>💳 Checkout SWEAZY</h2>

              <p>Totale: €{finalTotal}</p>

              <input placeholder="Nome sulla carta" />
              <br />

              <input placeholder="Numero carta (UI)" />
              <br />

              <input placeholder="MM/YY" />
              <br />

              <input placeholder="CVC" />
              <br />

              <h3>Spedizione</h3>

              <input placeholder="Nome e Cognome" />
              <br />

              <input
                placeholder="Indirizzo"
                onChange={(e) => setAddress(e.target.value)}
              />
              <br />

              <input placeholder="Città" />
              <br />

              <input placeholder="CAP" />
              <br />

              <button
                onClick={() => {
                  if (!address) {
                    setPopupMessage("Inserisci indirizzo ❌");
                    setShowPopup(true);
                    return;
                  }

                  setOrderDone(true);
                  setCheckoutOpen(false);
                  setCart([]);
                }}
              >
                Conferma ordine
              </button>

              <button onClick={() => setCheckoutOpen(false)}>
                Chiudi
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ORDER DONE */}
      <AnimatePresence>
        {orderDone && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,0.9)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center"
            }}
          >
            <motion.div
              initial={{ scale: 0.6 }}
              animate={{ scale: 1 }}
              style={{
                background: "#111",
                padding: 30,
                borderRadius: 12,
                textAlign: "center"
              }}
            >
              <h1>🎉 Ordine completato!</h1>
              <p>Grazie {currentUser?.username}</p>

              <button onClick={() => setOrderDone(false)}>
                Chiudi
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* POPUP SWEAZY */}
      <AnimatePresence>
        {showPopup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,0.85)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center"
            }}
          >
            <motion.div
              initial={{ scale: 0.6, rotate: -5 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ type: "spring", stiffness: 150 }}
              style={{
                background: "#111",
                padding: 30,
                borderRadius: 14,
                textAlign: "center",
                maxWidth: 300
              }}
            >
              <h2>SWEAZY</h2>
              <p>{popupMessage}</p>

              <button onClick={() => setShowPopup(false)}>
                OK
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}