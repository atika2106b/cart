import Products from './Products'
import UserCart from './UserCart'
import Checkout from './Checkout'
import Admin from './Admin'
import Settings from './Settings'
const Controllers = {
    Products: Object.assign(Products, Products),
UserCart: Object.assign(UserCart, UserCart),
Checkout: Object.assign(Checkout, Checkout),
Admin: Object.assign(Admin, Admin),
Settings: Object.assign(Settings, Settings),
}

export default Controllers