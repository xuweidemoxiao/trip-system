<script setup>
const props = defineProps({
    swipeData: {
        type: Array,
        default: () => []
    }
})

// 自定义指示器数据转换
const swipeGroup = {}

// 根据enumPictureCategory形成{ 1:[item1,item2,item3], 2:[item4,item5,item6] }的数据结构
for(const item of props.swipeData) {
    let valueArray = swipeGroup[item.enumPictureCategory]
    if(!valueArray) {
        valueArray = []
        swipeGroup[item.enumPictureCategory] = valueArray
    }
    valueArray.push(item)
}

// 对类别格式的转换
const getName = (name) => {
    return name.replace('：', '').replace("】", "").replace("【", "")
}

// 获取当前索引
const getCurrentIndex = (value) => {
    let valueArray = swipeGroup[value.enumPictureCategory]
    return valueArray.findIndex(item => item === value) + 1
}
</script>

<template>
    <div class="swipe">
        <van-swipe class="my-swipe" :autoplay="3000" indicator-color="white">
            <template v-for="item in swipeData">
                <van-swipe-item>
                    <img :src="item.url" alt="">
                </van-swipe-item>
            </template>
             <template #indicator="{ active, total }">
                <div class="custom-indicator">
                    <template v-for="(value, key, index) in swipeGroup""> 
                        <span class="item" :class="{ active: swipeData[active]?.enumPictureCategory == key }">
                            <span class="text">{{ getName(value[0].title) }}</span>
                            <span class="count" v-if="swipeData[active]?.enumPictureCategory == key">
                                {{ getCurrentIndex(swipeData[active]) }}/{{ value.length }}
                            </span>
                        </span>
                    </template>
                </div>
            </template>
        </van-swipe>
    </div>
</template>

<style lang="less" scoped>
.swipe {
    img {
        width: 100%;
    }

    .custom-indicator {
        position: absolute;
        right: 5px;
        bottom: 5px;
        padding: 2px 5px;
        font-size: 12px;
        background: rgba(0, 0, 0, 0.1);

        .item {
            margin-right: 5px;
            
            .count {
                margin-left: 5px;
            }
        }

        .active {
            padding: 0 2px;
            border-radius: 5px;
            background-color: #fff;
            color: #333;
        }
    }
}
</style>
