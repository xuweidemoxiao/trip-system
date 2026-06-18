<script setup>
import { storeToRefs } from 'pinia';
import { useHomeStore } from '../../../stores/modules/home';

const homeStore = useHomeStore();
const { categoryList } = storeToRefs(homeStore);
</script>

<template>
    <div class="category">
        <template v-for="(item,index) in categoryList" :key="item.id">
            <div class="item">
                <img :src="item.pictureUrl" alt="">
                <span class="text">{{ item.title }}</span>
            </div>
        </template>
    </div>
</template>

<style lang="less" scoped>
.category {
    display: flex;
    overflow-x: auto;
    padding: 10px;
    margin-top: 6px;
    &::-webkit-scrollbar {
        display: none;
    }
    
    .item {
        display: flex;
        flex-shrink: 0;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        width: 70px;

        img {
            width: 32px;
            height: 32px;
        }

        .text {
            margin-top: 6px;
        }
    }
}
</style>
