<script setup>
import { computed, onActivated, ref, watch } from 'vue';
import { useHomeStore } from '../../stores/modules/home';
import HomeCategory from './cpn/homeCategory.vue';
import HomeContent from './cpn/homeContent.vue';
import HomeNavBar from './cpn/homeNavBar.vue';
import HomeSearchBox from './cpn/homeSearchBox.vue';
import useScroll from '../../hooks/useScroll';
import SearchBar from '../../component/searchBar/searchBar.vue';

const homeStore = useHomeStore();
homeStore.fetchHomeHotSuggests(); //不加await/.then是因为store中的数据获取到后会重新渲染
homeStore.fetchHomeCategoryList();
homeStore.fetchHomeHouseList();

const homeRef = ref();
const{ reachBottom, scrollTop } = useScroll(homeRef);
watch(reachBottom, async (newValue) => {
  if(newValue) {
    await homeStore.fetchHomeHouseList();
    reachBottom.value = false;
  }
})

const isShowSearchBar = computed(() => {
  return scrollTop.value > 300
})

// 跳转回home时, 保留原来的位置
onActivated(() => {
  homeRef.value?.scrollTo({
    top: scrollTop.value
  })
})

</script>

<template>
  <div class="home" ref="homeRef">
    <HomeNavBar />
    <div class="banner">
      <img src="../../assets/img/home/banner.webp" alt="">
    </div>
    <HomeSearchBox />
    <HomeCategory />
    <SearchBar v-if="isShowSearchBar"/>
    <HomeContent />
  </div> 
</template>

<style lang="less" scoped>
.home {
    height: 100vh;
    overflow-y: auto;
    box-sizing: border-box;
    padding-bottom: 60px;
}

.banner {
    img {
        width: 100%;
    }
}

</style>
