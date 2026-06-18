<script setup>
import { useRoute } from 'vue-router';
import tabBar from './component/tabBar/tabBar.vue';
import Loading from './component/loading/loading.vue';

const route = useRoute();

</script>

<template>
  <div class="app">
    <router-view v-slot="props">
      <keep-alive include="home"> 
        <component :is="props.Component" />
      </keep-alive>
    </router-view>
    <!-- 使用v-if可能会有bug -->
    <tabBar v-show="!route.meta.hideTabbar"/>
    <Loading />
  </div> 
</template>

<style lang="less" scoped>
 
</style>
