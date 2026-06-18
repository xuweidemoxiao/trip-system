<script setup>
  import { computed } from 'vue';
  import { useCityStore } from '../../../stores/modules/city';
  import { useRouter } from 'vue-router';

  const props = defineProps({
    groupData: {
      type: Object,
      default: () => ({})
    }
  })

  const router = useRouter();
  const cityStore = useCityStore();
  
  const indexList = computed(() => {
    const list = props.groupData.cities.map(item => item.group)
    list.unshift("#")
    return list
  })

  const cityClick = (city) => {
    cityStore.currentCity = city;
    router.back();
  }

</script>

<template>
  <div class="cityGroup">
    <van-index-bar :index-list="indexList">
        <van-index-anchor index="热门" />
          <div class="hot">
            <template v-for="hotCity in groupData.hotCities" :key="hotCity">
              <div class="hot-city" @click="cityClick(hotCity)">{{hotCity.cityName}}</div>
            </template>
          </div>      
      <template v-for="(group,index) in groupData.cities" :key="index">
          <van-index-anchor :index="group.group" />
          <template v-for="(city,indey) in group.cities" :key="indey">
              <van-cell :title="city.cityName" @click="cityClick(city)" />
          </template>
      </template>
    </van-index-bar>
  </div>
</template>
  
<style lang="less" scoped>
  .cityGroup{
    .hot{
      display: flex;
      flex-wrap: wrap;
      justify-content: space-around;
      padding: 10px;
      padding-right: 25px;

      .hot-city{
        width: 70px;
        height: 28px;
        line-height: 28px;
        text-align: center;
        background-color: #fff4ec;
        border-radius: 14px;
        margin: 6px;
      }
    }
  }
</style>
