<script setup>
import { storeToRefs } from 'pinia';
import { useHomeStore } from '../../../stores/modules/home';
import HomeContentItemV9 from './homeContentItemV9.vue';
import HomeContentItemV3 from './homeContentItemV3.vue';
import { useRouter } from 'vue-router';

const homeStore = useHomeStore();
const { houseList } = storeToRefs(homeStore);

const router = useRouter();

const itemClick = (itemData) => {
    router.push('detail/' + itemData.houseId)
}

</script>

<template>
    <div class="content">
        <span class="title">热门推荐</span>
        <div class="list">
            <template v-for="(item, index) in houseList" :key="item.data.houseId">
                <HomeContentItemV9 v-if="item.discoveryContentType === 9" :itemData="item.data" @click="itemClick(item.data)"/>
                <HomeContentItemV3 v-else :itemData="item.data" @click="itemClick(item.data)"/>
            </template>
        </div>
    </div>
</template>

<style lang="less" scoped>
.content {
    padding: 10px 8px;

    .title {
        font-size: 22px;
        padding: 10px;
    }

    .list {
        display: flex;
        flex-wrap: wrap;
    }
}
</style>
