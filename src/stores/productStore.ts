import { defineStore } from 'pinia'

export interface Category {
  id?: number
  name: string
  productCount: number
  items: number
  image: string
  color: string
  group: string
}

export interface Promotion {
  id?: number
  title: string
  url?: string
  color: string
  buttonColor: string
  image: string
}

export interface Group {
  id?: number
  name: string
}

export interface Product {
  id?: number
  name: string
  rating: number
  size: string
  image: string
  price: number
  promotionAsPercentage: number
  categoryId: number
  instock: number
  countSold: number
  group: string
}

export const useProductStore = defineStore('product', {
  state: () => ({
    groups: [] as Group[],
    promotions: [] as Promotion[],
    categories: [] as Category[],
    products: [] as Product[],
    selectedCategoryGroup: 'All',
    selectedProductGroup: 'All',
  }),

  getters: {
    getCategoriesByGroup: (state) => {
      return (groupName: string) => {
        if (groupName === 'All') {
          return state.categories
        }
        return state.categories.filter((category) => category.group === groupName)
      }
    },

    getProductsByGroup: (state) => {
      return (groupName: string) => {
        if (groupName === 'All') {
          return state.products
        }
        return state.products.filter((product) => product.group === groupName)
      }
    },

    getProductsByCategory: (state) => {
      return (categoryId: number) => {
        return state.products.filter((product) => product.categoryId === categoryId)
      }
    },

    getPopularProducts: (state) => {
      return state.products.filter((product) => product.countSold > 10)
    },
  },

  actions: {
    setCategories(categories: Category[]) {
      this.categories = categories
    },
    setPromotions(promotions: Promotion[]) {
      this.promotions = promotions
    },
    setGroups(groups: Group[]) {
      this.groups = groups
    },
    setProducts(products: Product[]) {
      this.products = products
    },
    setSelectedCategoryGroup(groupName: string) {
      this.selectedCategoryGroup = groupName
    },
    setSelectedProductGroup(groupName: string) {
      this.selectedProductGroup = groupName
    },
  },
})
