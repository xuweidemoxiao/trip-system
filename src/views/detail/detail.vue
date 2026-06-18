<script setup>
import { useRoute, useRouter } from 'vue-router';
import { getDetailInfo } from '../../sevice/modules/detail';
import DetailSwipe from './cpn/detailSwipe.vue';
import DetailInfos from './cpn/detailInfos.vue';
import { computed, ref } from 'vue';

import DetailFacility from './cpn/detailFacility.vue';
import DetailLandlord from './cpn/detailLandlord.vue';
import DetailComment from './cpn/detailComment.vue';
import DetailNotice from './cpn/detailNotice.vue';
import DetailMap from '../home/cpn/detailMap.vue';
import DetailIntro from '../home/cpn/detailIntro.vue';
import useScroll from '../../hooks/useScroll';

const router = useRouter();
const route = useRoute();

const active = ref('');

const detailRef = ref(null);
const { scrollTop } = useScroll(detailRef)
const isShowTabControl = computed(() => {
    return scrollTop.value > 530
})

const detailInfo = ref({});
const mainPart = computed(() => detailInfo.value.mainPart)

getDetailInfo(route.params.id).then(res => {
    detailInfo.value = res.data;
})

const onClickLeft = () => {
    router.back();
}
</script>

<template>
    <div class="detail top-page" ref="detailRef">
        <van-nav-bar
            title="房屋详情"
            left-text="返回"
            left-arrow
            @click-left="onClickLeft"
        />
        <div v-if="mainPart"> 
            <detail-swipe :swipe-data="mainPart.topModule.housePicture.housePics"/>
            <detail-infos :topInfos="mainPart.topModule"/>
            <van-tabs v-model:active="active" scrollspy sticky>
                <van-tab title="设施" name="facility">
                    <detail-facility :house-facility="mainPart.dynamicModule.facilityModule.houseFacility"/>
                </van-tab>
                <van-tab title="房东" name="landlord">
                    <detail-landlord :landlord="mainPart.dynamicModule.landlordModule"/>
                </van-tab>
                <van-tab title="评论" name="comment">
                    <detail-comment :comment="mainPart.dynamicModule.commentModule"/>
                </van-tab>
                <van-tab title="须知" name="notice">
                    <detail-notice :order-rules="mainPart.dynamicModule.rulesModule.orderRules"/>
                </van-tab>
                <van-tab title="周边" name="map">
                    <detail-map :position="mainPart.dynamicModule.positionModule"/>
                </van-tab>
            </van-tabs>                
            <detail-intro :price-intro="mainPart.introductionModule"/>
        </div>
    </div>
    

</template>

<style lang="less" scoped>
 
</style>
