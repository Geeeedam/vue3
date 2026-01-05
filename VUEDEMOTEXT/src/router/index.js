import { 
    createRouter, 
    createWebHistory 
} from 'vue-router'
import Home from '../views/home.vue'
import New from '../views/new.vue'
<<<<<<< HEAD
import geleizujian from '../views/geleizujian.vue'
=======
>>>>>>> d1207ddc5ab454818868300b22843c914d91be65

const routes = [{
        path: '/',
        name: 'Home',
        component: Home
    },
    {
        path: '/new',
        name: 'New',
        component: New
<<<<<<< HEAD
    },
    {
        path: '/geleizujian',
        name: 'geleizujian',
        component: geleizujian
    },
=======
    }
>>>>>>> d1207ddc5ab454818868300b22843c914d91be65
]

const router = createRouter({
    history: createWebHistory(),
    routes
})
export default router
