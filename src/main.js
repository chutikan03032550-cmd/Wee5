import './style.css'
import { Homepages } from './pages/Home.js'
import { Profilepages } from './pages/Profile.js'
function render() {
const path = window.location.pathname
console.log(path)
if (path=='/'){
   Homepages()
 } else if (path=='/Profile'){
   Profilepages()
   }else{
      document.querySelector('#app').innerHTML = '<h> ไม่พบหน้าที่ค้นหา </h>>'
   }
}
render()