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
                <div class="location">
                    <img src="../../../assets/img/home/location.png" alt="">
                    <span class="text">{{ itemData.location }}</span>
                </div>
                <div class="name">{{ itemData.houseName }}</div>
                <div class="summary">{{ itemData.summaryText }}</div>                
                <div class="price">
                    <div class="new">¥ {{ itemData.finalPrice }}</div>
                    <div class="old">¥ {{ itemData.productPrice }}</div>
                    <div class="tip" v-if="itemData.priceTipBadge">{{ itemData.priceTipBadge.text }}</div>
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

        .location {
            display: flex;
            align-items: center;
            margin-top: 5px;

            img {
                width: 12px;
                height: 12px;
            }

            .text {
                margin-left: 2px;
                font-size: 12px;
                color: #666;
            }
        }

        .name {
            margin: 5px 0;
            font-size: 14px;
            color: #333;

            overflow: hidden;
            text-overflow: ellipsis;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            }

            .price {
            display: flex;
            align-items: flex-start;
            margin: 8px 0;
            
            .new {
                color: #ff9645;
                font-size: 14px;
            }

            .old {
                margin: 0 3px;
                color: #999;
                font-size: 12px;
                text-decoration: line-through;
            }

            .tip {
                background-image: linear-gradient(270deg,#f66,#ff9f9f);
                color: #fff;
                padding: 0 6px;
                border-radius: 8px;
            }
        }
    }
}
</style>
