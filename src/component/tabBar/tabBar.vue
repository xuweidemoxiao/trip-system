<script setup>
import { ref, watch } from 'vue';
import tabbarData from '../../assets/data/tabbar';
import tabBarItem from './tabBarItem.vue';
import { useRoute, useRouter } from 'vue-router';

const currentIndex = ref(0);
const router = useRouter();
const route = useRoute();

watch(() => route.path,(newPath) => {
    const index = tabbarData.findIndex(item => item.path === newPath); //找不到返回-1
    if (index !== -1) {
      currentIndex.value = index;
    }
  }
)

const handleClick = (index) => {
  currentIndex.value = index;
  router.push(tabbarData[index].path);
}

</script>

<template>
<div class="tab-bar">
  <template v-for="(item, index) in tabbarData" :key="index">
    <tabBarItem :item="item" :isActive="currentIndex === index" @click="handleClick(index)" />
  </template>

</div>
</template>

<style lang="less" scoped>
.tab-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 50px;
  display: flex;
  background: #fff;
}
</style>
