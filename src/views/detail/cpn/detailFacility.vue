<script setup>
import DetailSection from '../../../component/detailSection/detailSection.vue';

defineProps({
  houseFacility: {
    type: Object,
    default: () => ({})
  }
})
</script>

<template>
    <div class="facility">
        <detail-section title="房屋设施" moreText="查看全部设施">
            <div class="facilityInner">
                <template v-for="(facilityItem, index) in houseFacility.houseFacilitys" :key="index">
                    <div class="facilityItem" v-if="houseFacility.facilitySort.includes(index)">
                        <div class="head">
                            <img :src="facilityItem.icon" alt="">
                            <div class="text">{{ facilityItem.groupName }}</div>
                        </div>
                        <div class="list">
                            <template v-for="(smallItem, indey) in facilityItem.facilitys.slice(0, 4)" :key="indey">
                                <div class="smallItem">
                                    <i class="icon_check icon"></i>
                                    <span class="text">{{ smallItem.name }}</span>
                                </div>
                            </template>
                        </div>
                    </div>
                </template>
            </div>
        </detail-section>
    </div>
</template>

<style lang="less" scoped>
.facilityInner {
    padding: 5px 0;
    border-radius: 6px;
    font-size: 12px;
    background-color: #f7f9fb;

    .facilityItem {
        display: flex;
        margin: 25px 0;

        .head {
            width: 90px;
            text-align: center;

            img {
                width: 20px;
                height: 20px;
            }

            .text {
                margin-top: 5px;
                color: #000;
            }
        }

        .list {
            display: flex;
            flex: 1;
            flex-wrap: wrap;
            align-items: center;

            .smallItem {
                display: flex;
                align-items: center;
                box-sizing: border-box;
                width: 50%;
                margin: 4px 0;

                .icon {
                    margin-right: 6px;
                }

                .text {
                    color: #333;
                }
            }
        }
    }
}
</style>
