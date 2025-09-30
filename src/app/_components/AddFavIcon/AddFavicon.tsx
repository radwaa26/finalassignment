
// 'use client'
// import AddToWishlist from '@/WishlistAction/addToWishlist.action'
// import GetloggedUserWishList from '@/WishlistAction/getLoggedUserWishlist'
// import { Button } from '@/components/ui/button'
// import React, { useEffect, useState } from 'react'
// import { toast } from 'sonner'
// import { WishlistProduct } from '@/types/wishlist.type'

// export default function AddFavIcon({ id }: { id: string }) {
//   const [isFav, setIsFav] = useState(false)

//   async function checkIfInWishlist() {
//     const res = await GetloggedUserWishList()
//     if (res.status === 'success') {
//       const exists = res.data.some((item: WishlistProduct) => item.id === id)
//       setIsFav(exists)
//     }
//   }

//   async function toggleWishlist(productId: string) {
//     const res = await AddToWishlist(productId)

//     if (res.status === 'success') {
//       setIsFav(!isFav)
//       toast.success( res.message, {
//         position: 'top-center',
//         duration: 3000,
//       })
//     } else {
//       toast.error(res.message, {
//         position: 'top-center',
//         duration: 3000,
//       })
//     }
//   }

//   useEffect(() => {
//     checkIfInWishlist()
//   }, [])

//   return (
//     <Button
//       onClick={() => toggleWishlist(id)}
//       className="absolute top-4 right-4 rounded-2xl cursor-pointer"
//       variant="ghost"
//     >
//       <i
//         className={`fa-solid fa-heart text-xl ${
//           isFav ? 'text-red-500' : 'text-gray-500'
//         }`}
//       ></i>
//     </Button>
//   )
// }

'use client'
import AddToWishlist from '@/WishlistAction/addToWishlist.action'
import GetloggedUserWishList from '@/WishlistAction/getLoggedUserWishlist'
import { Button } from '@/components/ui/button'
import React, { useCallback, useEffect, useState } from 'react'
import { toast } from 'sonner'
import { WishlistProduct } from '@/types/wishlist.type'

export default function AddFavIcon({ id }: { id: string }) {
  const [isFav, setIsFav] = useState(false)

  const checkIfInWishlist = useCallback(async () => {
    const res = await GetloggedUserWishList()
    if (res.status === 'success') {
      const exists = res.data.some((item: WishlistProduct) => item.id === id)
      setIsFav(exists)
    }
  }, [id])   // خليها تبص بس على id

  async function toggleWishlist(productId: string) {
    const res = await AddToWishlist(productId)
    if (res.status === 'success') {
      setIsFav(!isFav)
      toast.success(res.message, { position: 'top-center', duration: 3000 })
    } else {
      toast.error(res.message, { position: 'top-center', duration: 3000 })
    }
  }

  useEffect(() => {
    checkIfInWishlist()
  }, [checkIfInWishlist]) // دلوقتي ESLint مش هيزعق 😊

  return (
    <Button
      onClick={() => toggleWishlist(id)}
      className="absolute top-4 right-4 rounded-2xl cursor-pointer"
      variant="ghost"
    >
      <i
        className={`fa-solid fa-heart text-xl ${
          isFav ? 'text-red-500' : 'text-gray-500'
        }`}
      ></i>
    </Button>
  )
}
