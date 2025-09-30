import getAllCategories from '@/api/AllCategories'
import React from 'react'
import Image from 'next/image';
import Link from 'next/link';
import { categoryType } from '@/types/category.type';


export default async function page() {
  const data =await getAllCategories()
  
  
 
  return (
    <>
    <div className="container w-[80%] mx-auto my-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 gap-6 p-6">
        {data.map((product: categoryType) => (
          <Link 
            key={product._id} 
            href={`/products/${product._id}`} 
          >
            <div className="border rounded-lg shadow-md p-4 bg-white hover:shadow-lg transition cursor-pointer">
              <Image
                src={product.image}
                alt={product.name}
                width={100}
                height={100}
                className="w-full h-48 object-cover rounded-md mb-4"
              />
              <h3 className="text-lg font-bold text-emerald-700">{product.name}</h3>
            </div>
          </Link>
        ))}
      </div>
    </div>
  </>
  
  )
}
// "use client";
//  import getAllCategories from '@/api/AllCategories'
//  import React from 'react'
//  import Image from 'next/image';
//  import Link from 'next/link';
// import { categoryType } from '@/types/category.type';
// import { useEffect, useState } from "react";

// import getCategories from "@/api/AllCategories"
// import getSubCategories from "@/api/SubCategory";
// import { SubCategoryType } from '@/types/subCategory.type';


// export default function CategoriesPage() {
//   const [categories, setCategories] = useState([]);
//   const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
//   const [subCategories, setSubCategories] = useState<Record<string, SubCategoryType[]>>({});

//   // Fetch all categories on mount
//   useEffect(() => {
//     (async () => {
//       const data = await getCategories();
//       setCategories(data);
//     })();
//   }, []);

//   // Toggle subcategories
//   const handleCategoryClick = async (categoryId: string) => {
//     if (expandedCategory === categoryId) {
//       setExpandedCategory(null); // collapse
//     } else {
//       setExpandedCategory(categoryId);

//       // fetch subcategories if not already fetched
//       if (!subCategories[categoryId]) {
//         const subs = await getSubCategories(categoryId);
//         setSubCategories((prev) => ({
//           ...prev,
//           [categoryId]: subs,
//         }));
//       }
//     }
//   };

//   return (
//     <div className="container w-[80%] mx-auto my-12">
//       <div className="grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 gap-6 p-6">
//         {categories.map((category:categoryType) => (
//           <div key={category._id} className="border rounded-lg shadow-md p-4 bg-white hover:shadow-lg transition">
//             {/* clickable area */}
//             <div
//               className="cursor-pointer"
//               onClick={() => handleCategoryClick(category._id)}
//             >
//               <Image
//                 src={category.image}
//                 alt={category.name}
//                 width={100}
//                 height={100}
//                 className="w-full h-48 object-cover rounded-md mb-4"
//               />
//               <h3 className="text-lg font-bold text-emerald-700">{category.name}</h3>
//             </div>

//             {/* Subcategories (if expanded) */}
//             {expandedCategory === category._id && (
//               <div className="mt-4 pl-4 border-t pt-2">
//                 {subCategories[category._id]?.length ? (
//                   <ul className="space-y-2">
//                     {subCategories[category._id].map((sub) => (
//                       <li key={sub._id} className="text-gray-700 hover:text-emerald-600 cursor-pointer">
//                         {sub.name}
//                       </li>
//                     ))}
//                   </ul>
//                 ) : (
//                   <p className="text-sm text-gray-500">No subcategories available</p>
//                 )}
//               </div>
//             )}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
