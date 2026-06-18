import { defineStore } from "pinia";
import { getHomeCategoryList, getHomeHotSuggests, getHomeHouseList } from '../../sevice/modules/home';

export const useHomeStore = defineStore('home', {
    state: () => ({
        hotSuggests: [],
        categoryList: [],
        houseList: [],
        currentPage: 1,
    }),
    actions: {
        async fetchHomeHotSuggests() {
            const res = await getHomeHotSuggests();
            this.hotSuggests = res.data;
        },
        async fetchHomeCategoryList() {
            const res = await getHomeCategoryList();
            this.categoryList = res.data;
        },
        async fetchHomeHouseList() {
            const res = await getHomeHouseList(this.currentPage++);
            this.houseList.push(...res.data);
        }
    }
})


