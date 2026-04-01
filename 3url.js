import {URL} from 'url'

const url1=new URL ('http://localhost:3000/products?id=1&laptop&name=laptop')
console.log(url1)
console.log(url1.pathname)