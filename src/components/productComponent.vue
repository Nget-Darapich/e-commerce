<template>
  <div class="product-card">
    <div class="badges">
      <span v-if="product.promotionAsPercentage > 0" class="sale-badge">-{{ product.promotionAsPercentage }}%</span>
      <span v-if="isHot" class="hot-badge">Hot</span>
    </div>

    <div class="image-wrap">
      <img :src="getBackendImageUrl(product.image)" :alt="product.name" />
    </div>

    <div class="product-info">
      <h3 class="title">{{ product.name }}</h3>
      <p class="brand">Hodo Foods</p>

      <div class="rating">
        <span v-for="i in 5" :key="i" class="star">
          {{ i <= Math.round(product.rating) ? '★' : '☆' }}
        </span>
        <span class="rating-num">({{ product.rating }})</span>
      </div>

      <p class="weight">{{product.size}}</p>

      <div class="price-row">
        <div class="prices">
          <span class="current">${{ finalPrice.toFixed(2) }}</span>
          <span v-if="hasDiscount" class="original">${{ originalPrice.toFixed(2) }}</span>
        </div>

        <div class="controls">
          <div class="qty">
            <button type="button" @click="decrement">−</button>
            <input type="number" v-model.number="quantity" min="1" />
            <button type="button" @click="increment">+</button>
          </div>
          <button class="add-btn" @click="addToCart(product)">Add +</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, computed, ref } from 'vue'
import type { Product } from '@/stores/productStore'

export default defineComponent({
  name: 'ProductComponent',
  props: {
    product: {
      type: Object as () => Product,
      required: true
    }
  },
  emits: ['add-to-cart'],
  setup(props, { emit }) {
    const quantity = ref(1)

    const isHot = computed(() => (props.product?.countSold || 0) > 50)
    const hasDiscount = computed(() => (props.product?.promotionAsPercentage || 0) > 0)

    const finalPrice = computed(() => {
      const p = props.product?.price || 0
      const disc = props.product?.promotionAsPercentage || 0
      return disc > 0 ? +(p * (1 - disc / 100)) : p
    })

    const originalPrice = computed(() => {
      const p = props.product?.price || 0
      return p
    })

    const increment = () => { quantity.value = Math.max(1, quantity.value + 1) }
    const decrement = () => { quantity.value = Math.max(1, quantity.value - 1) }

    const addToCart = (product: Product) => {
      emit('add-to-cart', { product, quantity: quantity.value })
    }

    const getBackendImageUrl = (relativePath?: string | string[]) => {
      if (!relativePath) return ''
      let pathStr = Array.isArray(relativePath) ? relativePath[0] : relativePath   
      if (typeof pathStr === 'string' && pathStr.includes('"')) {
        try {
          const parsed = JSON.parse(pathStr)
          pathStr = Array.isArray(parsed) ? parsed[0] : parsed
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        } catch (e) {
          // If parsing fails, use as-is
        }
      }
      pathStr = String(pathStr).replace(/\\/g, '/').replace(/^\/+/, '')
      
      return `http://localhost:3000/${pathStr}`
    }

    return {
      quantity,
      isHot,
      hasDiscount,
      finalPrice,
      originalPrice,
      increment,
      decrement,
      addToCart,
      getBackendImageUrl
    }
  }
})
</script>

<style scoped>
.product-card {
  width: 282px;
  border: 1px solid #eee;
  border-radius: 12px;
  padding: 22px;
  background: #fff;
  box-shadow: 0 2px 6px rgba(0,0,0,0.03);
  display: flex;
  flex-direction: column;
  gap: 8px;
  transition: transform 0.12s;
}
.product-card:hover { transform: translateY(-4px); }

.badges {
  display: flex;
  justify-content: space-between;
}
.sale-badge {
  background: #18a74a;
  color: #fff;
  font-size: 11px;
  padding: 4px 6px;
  border-radius: 10px;
  align-self: flex-start;
}
.hot-badge {
  background: #ff6b6b;
  color: #fff;
  font-size: 11px;
  padding: 4px 6px;
  border-radius: 10px;
  align-self: flex-start;
}

.image-wrap {
  display:flex;
  justify-content:center;
  align-items:center;
  padding: 8px;
}
.image-wrap img {
  width: 120px;
  height: 120px;
  object-fit: contain;
  border-radius: 8px;
  background: #fff;
}

.product-info {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.title {
  font-size: 16px;
  font-display: 16px;
  margin: 0;
  line-height: 1.2;
  overflow: hidden;
  color: #222;
}

.brand {
  font-size: 11px;
  color: #888;
  margin: 0;
}

.rating {
  font-size: 12px;
  color: #ffd700;
}

.rating .filled { color: #ffd700; }
.weight {
  font-size: 11px;
  color: #999;
  margin: 0;
}

.price-row {
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:8px;
  margin-top:4px;
}

.prices {
  display:flex;
  flex-direction:column;
}

.current {
  color: #18a74a;
  font-weight: 700;
  font-size: 16px;
}
.original {
  font-size: 12px;
  color: #999;
  text-decoration: line-through;
}

.controls {
  display:flex;
  align-items:center;
  gap:8px;
}

.qty {
  display:flex;
  align-items:center;
  border:1px solid #e6f3ea;
  background:#f7fff7;
  border-radius:6px;
  overflow:hidden;
}

.qty button {
  background: transparent;
  border: none;
  width: 28px;
  height: 28px;
  cursor: pointer;
  font-size: 16px;
  color: #18a74a;
}
.qty input {
  width: 36px;
  text-align:center;
  border: none;
  background: transparent;
  font-size: 13px;
  padding: 4px 0;
  outline: none;
}

.add-btn {
  background: #e9f8ee;
  color: #18a74a;
  border: 1px solid #d7f0dc;
  padding: 6px 10px;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 700;
  font-size: 13px;
}
.add-btn:hover {
  background: #dff6e6;
}
</style>