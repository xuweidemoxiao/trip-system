import { createRouter, createWebHistory } from "vue-router";
import Home from "../views/home/home.vue";
import Favor from "../views/favor/favor.vue";
import City from "../views/city/city.vue";
import Message from "../views/message/message.vue";
import Order from "../views/order/order.vue";
import Search from "../views/search/search.vue";
import Detail from "../views/detail/detail.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      redirect: "/home",
    },
    {
        path: "/home",
        name: "Home",
        component: Home,
    },
    {
        path: "/favor",
        name: "favor",
        component: Favor,
    },
    {
        path: "/city",
        name: "city",
        component: City, 
        meta: {
            hideTabbar: true
        }
    },
    {
        path: "/message",
        name: "message",
        component: Message,
    },
    {
        path: "/order",
        name: "order",
        component: Order,
    },
    {
        path: "/search",
        name: "search",
        component: Search,
        meta: {
            hideTabbar: true
        }
    },
    {
        path: "/detail/:id",
        name: "detail",
        component: Detail,
    },
  ]
});

export default router;