<script setup>
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useCityStore } from '../../../stores/modules/city';
import { useHomeStore } from '../../../stores/modules/home';
import { storeToRefs } from 'pinia';
import { dateFormat, nextDateFormat } from '../../../utils/dateFormat';
import { useMainStore } from '../../../stores/modules/main';

const router = useRouter();
const cityStore = useCityStore();
const { currentCity } = storeToRefs(cityStore); //获取响应式数据
const homeStore = useHomeStore();
const { hotSuggests } = storeToRefs(homeStore);
const mainStore = useMainStore();
const { startDate, endDate } = storeToRefs(mainStore);


const startDateStr = computed(() => dateFormat(startDate.value, "MM月DD日"));
const endDateStr = computed(() => dateFormat(endDate.value, "MM月DD日"));
const stayCount = ref(1);
const showCalendar = ref(false);

const cityClick = () => {
    router.push('/city');
}

const positionClick = () => {
    navigator.geolocation.getCurrentPosition(function(position) {
        console.log(position);
    }, function(error) {
        console.log(error);
    });
}

const onConfirm = (dates) => {
    startDate.value = dates[0];
    endDate.value = dates[1];
    stayCount.value = (new Date(dates[1]) - new Date(dates[0])) / (1000 * 60 * 60 * 24);
    showCalendar.value = false;
}

const searchClick = () => {
    router.push({
        path: '/search',
        query: {
            startDate: startDateStr.value,
            endDate: endDateStr.value,
        }
    });
}
</script>

<template>
    <!-- 位置信息 -->
    <div class="search-bar">
        <div class="location bottom-gray-line ">
            <div class="city" @click="cityClick">{{ currentCity.cityName }}</div>
            <div class="position" @click="positionClick">
                <span class="text">我的位置</span>
                <img src="../../../assets/img/home/icon_location.png" alt="">
            </div>
        </div>
    </div>
    <!-- 日期选择 -->
    <div class="section date-range bottom-gray-line " @click="showCalendar = true">
        <div class="start">
            <div class="date">
                <span class="tip">入住</span>
                <span class="time">{{ startDateStr }}</span>
            </div>
            <div class="stay">共{{ stayCount }}晚</div>
        </div>
        <div class="end">
            <div class="date">
                <span class="tip">离店</span>
                <span class="time">{{ endDateStr }}</span>
            </div>
        </div>
    </div>
    <van-calendar 
        v-model:show="showCalendar" 
        type="range" 
        color="#ff9854"
        @confirm="onConfirm" 
    />
    <!-- 价格/人数选择 -->
    <div class="section price-counter bottom-gray-line">
      <div class="start">价格不限</div>
      <div class="end">人数不限</div>
    </div>
    <!-- 关键字 -->
    <div class="section keyword bottom-gray-line">关键字/位置/民宿名</div>
    <!-- 热门推荐 -->
    <div class="section hot-suggests">
        <template v-for="(item, index) in hotSuggests" :key="index">
        <div 
            class="item"
            :style="{ color: item.tagText.color, background: item.tagText.background.color }"
        >
            {{ item.tagText.text }}
        </div>
        </template>
    </div>
    <!-- 搜索按钮 -->
     <div class="section search-btn" @click="searchClick">
        <div class="btn">开始搜索</div>
     </div>
</template>

<style lang="less" scoped>
.search-bar {
    --van-calendar-popup-height: 100%;
}

.location {
    display: flex;
    align-items: center;
    height: 44px;
    padding: 0 20px;

    .city {
        flex: 1;
        color: #333;
        font-size: 15px;
    }

    .position {
        width: 74px;
        display: flex;
        align-items: center;

        .text {
            position: relative;
            top: 2px;
            color: #666;
            font-size: 12px;
        }

        img {
            margin-left: 5px;
            margin-top: 5px;
            width: 18px;
            height: 18px;
        }
    }
}

.section {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    padding: 0 20px;
    color: #999;
    height: 44px;

    .start {
        flex: 1;
        display: flex;
        height: 44px;
        align-items: center;
    }

    .end {
        min-width: 30%;
        padding-left: 20px;
    }

    .date {
        display: flex;
        flex-direction: column;

        .tip {
        font-size: 12px;
        color: #999;
        }

        .time {
        margin-top: 3px;
        color: #333;
        font-size: 15px;
        font-weight: 500;
        }
    }
}

.date-range {
  height: 44px;
  .stay {
    flex: 1;
    text-align: center;
    font-size: 12px;
    color: #666;
  }
}

.price-counter {
  .start {
    border-right: 1px solid  var(--line-color);
  }
}

.hot-suggests {
    padding: 10px;
    height: auto;
    .item{
        padding: 4px 8px;
        margin: 4px;
        border-radius: 14px;
    }
}

.search-btn {
  .btn {
    width: 342px;
    height: 38px;
    max-height: 50px;
    font-weight: 500;
    font-size: 18px;
    line-height: 38px;
    text-align: center;
    border-radius: 20px;
    color: #fff;
    background-image: var(--theme-linear-gradient);
  }
}
</style>