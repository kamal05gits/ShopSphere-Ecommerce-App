import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const WishlistContext = createContext()

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState(() => {
    const storedWishlist = localStorage.getItem('wishlist')
    return storedWishlist ? JSON.parse(storedWishlist) : []
  })

  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist))
  }, [wishlist])

  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.some((item) => item._id === product._id)
      if (exists) {
        return prev.filter((item) => item._id !== product._id)
      }
      return [...prev, product]
    })
  }

  const isInWishlist = (productId) => wishlist.some((item) => item._id === productId)
  const removeFromWishlist = (productId) => {
    setWishlist((prev) => prev.filter((item) => item._id !== productId))
  }

  const value = useMemo(
    () => ({
      wishlist,
      toggleWishlist,
      isInWishlist,
      removeFromWishlist,
      wishlistCount: wishlist.length,
    }),
    [wishlist]
  )

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
}

export const useWishlist = () => useContext(WishlistContext)
