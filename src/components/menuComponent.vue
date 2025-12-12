<template>
  <div class="menu-component">
    <h3 v-if="title" class="menu-title">{{ title }}</h3>
    <ul class="menu-list">
      <li
        v-for="tab in menuTabs"
        :key="tab"
        @click="selectTab(tab)"
        :class="{ active: isActive(tab) }"
      >
        {{ tab }}
      </li>
    </ul>
  </div>
</template>

<script lang="ts">
import { defineComponent, computed } from 'vue'
import { useProductStore, type Group } from '@/stores/productStore'

export default defineComponent({
  name: 'MenuComponent',
  props: {
    title: {
      type: String,
      required: false,
    },
    tabs: {
      type: Array as () => string[] | null,
      required: false,
      default: null,
    },
    activeTab: {
      type: String,
      required: false,
      default: '',
    },
    storeKey: {
      type: String as () => 'category' | 'product',
      required: false,
      default: 'category',
    },
  },
  setup(props) {
    const productStore = useProductStore()

    const groupNames = computed(() => {
      const groups = productStore.groups || []
      if (groups.length === 0) return ['All']

      if (typeof groups[0] === 'string') {
        return ['All', ...(groups as unknown as string[])]
      }

      return ['All', ...(groups as Group[]).map((g) => g.name)]
    })

    const menuTabs = computed(() => {
      return props.tabs && props.tabs.length > 0 ? props.tabs : groupNames.value
    })

    const isActive = (tabName: string) => {
      if (props.storeKey === 'category') return productStore.selectedCategoryGroup === tabName
      return productStore.selectedProductGroup === tabName
    }

    const selectTab = (tabName: string) => {
      if (props.storeKey === 'category') productStore.selectedCategoryGroup = tabName
      else productStore.selectedProductGroup = tabName
    }

    return {
      productStore,
      groupNames,
      menuTabs,
      selectTab,
      isActive,
    }
  },
})
</script>

<style scoped>
.menu-title {
  text-align: center;
  margin: 8px 0;
  font-weight: 600;
}
.menu-component {
  display: flex;
  gap: 20px;
  justify-content: center;
  margin-left: 43px;
  margin-right: 43px;
  border-radius: 5px;
  padding: 15px 0;
  background-color: #f9f9f9;
  border-bottom: 1px solid #eee;
}

.menu-list {
  display: flex;
  list-style: none;
  justify-content: center;
  gap: 20px;
  flex-wrap: wrap;
  margin: 0;
  padding: 0;
}

.menu-list li {
  padding: 8px 16px;
  border-radius: 20px;
  cursor: pointer;
  font-weight: 500;
  transition:
    background-color 0.2s,
    color 0.2s;
}

.menu-list li:hover {
  background-color: #e0e0e0;
}

.menu-list li.active {
  background-color: #007bff;
  color: white;
}
</style>
