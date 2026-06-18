<script setup>
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useCityStore } from '../../stores/modules/city';
import { storeToRefs } from 'pinia';
import CityGroup from './cpns/cityGroup.vue';

const router = useRouter();

const cityStore = useCityStore();
cityStore.fetchAllCitiesData();
const { allCities } = storeToRefs(cityStore); //获取响应式数据

const value = ref("");
const tabActive = ref("");

// const currentGroup = computed(() => allCities.value[tabActive.value]);

const cancelClick = () => {
  router.back();
}
</script>

<template>
<div class="city">
  <div class="top">
    <van-search 
      v-model="value" 
      placeholder="请输入搜索关键词" 
      shape="round"
      show-action
      @cancel="cancelClick"
    />
    <van-tabs v-model:active="tabActive" color="#ff9854">
      <template v-for="(value,key,index) in allCities" :key="index">
        <van-tab :title="value.title" :name="key"></van-tab>
      </template>
    </van-tabs>
  </div>
  <div class="content">
    <!-- <template v-for="item in currentGroup?.cities">
      <div>{{item}}</div>
    </template> -->
    <template v-for="(value,key) in allCities" :key="key">
      <city-group v-show="tabActive === key" :groupData="value"/>
    </template>
  </div>
</div>
</template>

<style scoped>
.city{
  .top {
    position: relative;
    z-index: 9;
  }

  .content {
    height: calc(100vh - 98px);
    overflow-y: auto;
  }
}
</style>
