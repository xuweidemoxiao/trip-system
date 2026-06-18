<script setup>
import { onMounted, ref } from 'vue';
import DetailSection from '../../../component/detailSection/detailSection.vue';

const mapRef = ref();

const props = defineProps({
    position: {
        type: Object,
        default: () => ({})
    }
})

onMounted(() => {
    const map = new BMapGL.Map(mapRef.value); // 创建地图实例 
    const point = new BMapGL.Point(props.position.longitude, props.position.latitude); // 创建点坐标 
    map.centerAndZoom(point, 15); // 初始化地图，设置中心点坐标和地图级别
    const marker = new BMapGL.Marker(point);        // 创建标注   
    map.addOverlay(marker);                     // 将标注添加到地图中
})
</script>

<template>
    <div class="baiduMap">
        <detail-section title="位置周边" more-text="查看更多周边信息">
            <div class="baidu" ref="mapRef"></div>
        </detail-section>
    </div>
</template>

<style lang="less" scoped>
.baidu {
  height: 250px;
}
</style>
