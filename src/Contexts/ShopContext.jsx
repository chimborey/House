import { createContext, useMemo, useState } from "react";
import { productData } from "../Data/data";
import { toast } from 'react-toastify'
export const ShopContext = createContext()


export default function ShopContextProvider({ children }) {
      // products
      const [products, setPorducts] = useState(productData)
      // cart
      const [cart, setCart] = useState([])
      // total
      const total = useMemo(() => {
            return cart.reduce((acc, item) => acc + parseFloat(item.price) * item.amount, 0)
      }, [cart])
      // quantity
      const quantity = useMemo(() => {
            return cart.reduce((acc, item) => acc + item.amount, 0)
      }, [cart])
      // addToCart
      const addToCart = (products) => {
            toast.success('Added to Products');
            setCart((prev) => {
                  const exist = prev.find((item) => item.id === products.id)
                  if (exist) {
                        return prev.map((item) => item.id === products.id ? { ...item, amount: item.amount + 1 } : item)
                  }
                  return [...prev, { ...products, amount: 1 }]
            })
      }
      // removeFormCart
      const removeFormCart = (id) => {
            setCart((prev) => prev.filter((item) => item.id !== id))
            toast.success('Removed to Products')
      }
      // clearCart
      const clearCart = () => {
            setCart([])
            toast.success('Cleared to Products')
      }
      // increaseQuantity
      const increaseQuantity = (id) => {
            setCart((prev) => prev.map((item) => item.id === id ? { ...item, amount: item.amount + 1 } : item))
      }
      // decreaseQuantity
      const decreaseQuantity = (id) => {
            const cartItem = cart.find((item) => item.id === id)
            if (cartItem.amount < 2) {
                  removeFormCart(id)
            } else {
                  setCart((prev) => prev.map((item) => item.id === id ? { ...item, amount: item.amount - 1 } : item))
            }
      }
      // category and search
      const [search, setSearch] = useState('')
      const [category, setCategory] = useState(false)
      const filterProducts = products.filter((item) => category ? item.category === category : true).filter((item) => item.name.toLowerCase().includes(search.toLowerCase()))
      // like
      const [likeCart, setLikeCart] = useState([])
      const likeQuantity = useMemo(() => {
            return likeCart.length
      }, [likeCart])
      const toggleLike = (product) => {
            const exist = likeCart.find((item) => item.id === product.id);
            if (exist) {
                  toast.success('Remove Like 💔')
            } else {
                  toast.success('Add to Like ❤️')
            }
            setLikeCart((prev) => {
                  const found = prev.find((item) => item.id === product.id);
                  if (found) {
                        return prev.filter((item) => item.id !== product.id)
                  }
                  return [...prev, product]
            })
      }
      // ✅ FIX: remove from likeCart (not cart), and accept id as parameter
      const removeLike = (id) => {
            setLikeCart((prev) => prev.filter((item) => item.id !== id))
            toast.success('Removed from Likes 💔')
      }
      return (
            <ShopContext.Provider value={{
                  products, setPorducts,
                  cart, setCart,
                  search, setSearch,
                  category, setCategory,
                  filterProducts,
                  total,
                  quantity,
                  addToCart,
                  removeFormCart,
                  clearCart,
                  increaseQuantity,
                  decreaseQuantity,
                  likeCart, setLikeCart,
                  likeQuantity,
                  toggleLike,
                  removeLike,
            }}>
                  {children}
            </ShopContext.Provider>
      )
}