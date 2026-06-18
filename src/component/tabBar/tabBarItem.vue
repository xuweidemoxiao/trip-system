<script setup>
import { getAssetURL } from '../../utils/loadAssets';

const props = defineProps({
  item: {
      type: Object,
      default: () => ({})
  },
  isActive: {
      type: Boolean,
      default: false
  }
})
</script>

<template>
<div class="tab-bar-item" :class="{active: isActive}">
  <img class="icon" v-if="!isActive" :src="getAssetURL(item.image)" alt="">
  <img class="icon" v-else :src="getAssetURL(item.imageActive)" alt="">
  <div class="text">{{item.text}}</div>
</div> 
</template>

<style lang="less" scoped>
.tab-bar-item {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    &.active {
        color: var(--primary-color);
    }

    img {
        width: 36px;
    }

    .text {
        font-size: 12px;
    }
}
</style>
