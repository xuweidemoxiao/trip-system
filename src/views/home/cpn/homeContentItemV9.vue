<script setup>
const props = defineProps({
    itemData: {
        type: Object,
        default: () => ({})
    }
})
</script>

<template>
    <div class="houseItem">
        <div class="inner">
            <img :src="itemData.image.url" alt="">
            <div class="info">
                <div class="summary">{{ itemData.summaryText }}</div>
                <div class="name">{{ itemData.houseName }}</div>
                <div class="scoreAndPride">
                    <van-rate :model-value="Number(itemData.commentScore)" allow-half readonly size = "14"/>
                    <div>¥ {{ itemData.finalPrice }}</div>
                </div>
            </div>
        </div>

    </div>
</template>

<style lang="less" scoped>
.houseItem {
    width: 50%; 

    .inner {
        position: relative;
        background: #fff;
        margin: 5px;
        border-radius: 6px;
        overflow: hidden;
        
        img {
            width: 100%;
        }

        .info {
            position: absolute;
            bottom: 0;
            padding: 8px 10px;
            color: #fff;

            .summary {
                font-size: 12px;
            }

            .name {
                margin: 5px 0;
                overflow: hidden;
                text-overflow: ellipsis;
                display: -webkit-box;
                -webkit-line-clamp: 2;
                -webkit-box-orient: vertical;
            }

            .scoreAndPride {
                display: flex;
                justify-content: space-between;
                margin-top: 10px;
            }
        }
    }
}
</style>
