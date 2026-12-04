import { CartProvider } from './cart/CartContext.jsx'
import CartDrawer from './cart/CartDrawer.jsx'
import Stage from './components/Stage.jsx'
import Collection from './components/Collection.jsx'
import Actives from './components/Actives.jsx'
import Ritual from './components/Ritual.jsx'
import Contact from './components/Contact.jsx'
import ProductPage from './components/ProductPage.jsx'
import CheckoutPage from './components/CheckoutPage.jsx'
import { COLLECTION } from './data.js'

export default function App() {
  const isCheckout = window.location.pathname.replace(/\/$/, '') === '/checkout'
  const productSlug = window.location.pathname.match(/^\/products\/([^/]+)\/?$/)?.[1]
  const product = COLLECTION.find((item) => item.slug === productSlug)

  return (
    <CartProvider>
      {isCheckout ? (
        <CheckoutPage />
      ) : product ? (
        <ProductPage product={product} />
      ) : (
        <main>
          <Stage />
          <Collection />
          <Actives />
          <Ritual />
          <Contact />
        </main>
      )}
      <CartDrawer />
    </CartProvider>
  )
}
