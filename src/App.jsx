// https://chatgpt.com/
//https://themewagon.com/theme-tag/education-template/
//https://preview.themewagon.com/kiddy/index.html?#
//
// https://themewagon.github.io/edusite/contact.html
// https://themewagon.github.io/BabyCare/about.html
// https://themewagon.github.io/kiddy/
//
// https://www.youtube.com/watch?app=desktop&v=yFuYpoXfQ9g
// https://github.com/PD-Patel/amazon-clone-frontend/blob/main/src/axios.js



//payment   بايمنْت  قسط
//application     طلب
//safety أمان   سايفْلي  
// seller   بائع  سالر   
// best seller    الأكثر مبيعًا
// undoubtedly    بالتأكيد, من غير شك, يقينا   أنْدَبتلي
// Leaders   ليدر  زعيم, قائد, رئيس
// Template   تامبلت  نموذج
//  about us  آس يو أَبَوت  معلومات عنا
// Strive  سْترَيف  يجتهد
//creatives  كْرايايتفس  المبدعين
//recognize   راكْكنَيز   يتعرف على
//suggesting     سيكجاسْتن     اقتراح
//Shall شَلْ سوف
//guard ua=o قارْد  يحمي
//sticking  الالتصاق  سْتاكين
//guarantees  الضمانات كارنتيس
//maintaining   الحفاظ على    ماينتاينين
//ideas  أفكار  أيدييس 
//cloning    كلانين   استنساخ
//nicely  بشكل جيد    نَيسلي
//shrink  شرينك-تقلص, انقبض   ينكمش
//Whether  سواء وازر
//touches   لمسات   تَتشس 
//properly   على وجه صحيح   برابلي
//backticks باكتيكس ``
//  كارنتيguarantee  يضمن




import "./App.css";


import Navbar from "./Nav/Navb.jsx";
import "./Nav/Navb.css";
// import Navbar1 from "./Nav/Navbar1.jsx";

import Footer from "./Footer/footer.jsx";
// import Hero from "./marfac/Hero.jsx";
// import MediaCenter from "./marfac/MediaCenter.jsx";

import LoginPage from "./LoginSchool/LoginPage.jsx";
import "./LoginSchool/LoginPage.css";

import ChangePasswordPage from "./LoginSchool/ChangePasswordPage";
import "./LoginSchool/ChangePasswordPage.css";
import RegisterPage from "./LoginSchool/RegisterPage";
import Homesch from "./SCHOOL/homesch.jsx";
import "./SCHOOL/homesch.css";
// import Homesch from "./SCHOOL/homesch.jsx";
// import   "./SCHOOL/homesch.css";
import Eventsch from "./SCHOOL/eventsch.jsx";
import "./SCHOOL/eventsch.css";
import Aboutsch from "./SCHOOL/aboutsch.jsx";
import "./SCHOOL/aboutsch.css";
import Contactsch from "./SCHOOL/contactsch.jsx";
import "./SCHOOL/contactsch.css";
import Eventmoresch from "./SCHOOL/eventmore.jsx";
import "./SCHOOL/eventmore.css";
// import Login from './SCHOOL/Login.jsx'
// import   "./SCHOOL/Login.css";

import { BrowserRouter, Route, Routes } from "react-router-dom";

// https://fontawesome.com/icons/whatsapp?f=brands&s=solid
// icon in react: https://react-icons.github.io/react-icons/icons/fi/
// import {
//   FiInstagram, FiMapPin, FiMail, FiPhone,
// } from "react-icons/fi";
// import { AiTwotoneQuestionCircle } from "react-icons/ai";

import 'bootstrap/dist/css/bootstrap.min.css'
// import Events from '../schcrud/User.jsx'
// import   "../schcrud/User.css";
// import Events from './User'
import Admin from './schcrud/admin.jsx'
import "./schcrud/admin.css";

import Events from './schcrud/Event.jsx'
import "./schcrud/Event.css";

import CreateEvent from './schcrud/CreateEvent.jsx'
import "./schcrud/CreateEvent.css";

import UpdateEvent from './schcrud/UpdateEvent.jsx'
import "./schcrud/UpdateEvent.css";


export default function App() {
  return (
    
    <div>
      <BrowserRouter >
        <div className="homeaboutmoto-menu-homesch">
        </div>
        {/* <Navbar1/> */}

        <Navbar/>

        <Routes>
                  {/* <Route path="/marfac" element={<Hero/>} /> 
                  <Route path="/center" element={<MediaCenter />} />  */}

          {/* <Route path="/homesch" element={<Navbar/>} />  */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/change-password" element={<ChangePasswordPage />} />
          <Route path="/register" element={<RegisterPage />} />

          <Route path="/" element={<Homesch />} />
          <Route path="/eventsch" element={<Eventsch />} />
          <Route path="/aboutsch" element={<Aboutsch />} />
          <Route path="/contactsch" element={<Contactsch />} />

          <Route path="/eventmoresch" element={<Eventmoresch />} />    {/* */}
          <Route path='/admin' element={<Admin />}></Route>
          <Route path='/event' element={<Events />} />
          <Route path='/create' element={<CreateEvent />} />
          <Route path='/update/:id' element={<UpdateEvent />} />

        </Routes>
      </BrowserRouter>
<Footer/>

      </div>

  );
}




















// https://talabatk-ebbb5.web.app/






// https://react.dev/learn/updating-arrays-in-state#challenges
// https://react.dev/learn/choosing-the-state-structure#challenges
// https://react.dev/learn/sharing-state-between-components#challenges
// https://react.dev/learn/updating-arrays-in-state#


// State as a Snapshot

// //  import   "./Adding Interactivity/SaS/app.css";
// // import Counter from "./Adding Interactivity/SaS/app.js";

// // import Gallery from "./Adding Interactivity/SCM/Appchallaeng.js";
// import   "./Adding Interactivity/SCM/Talabatak.css";
// import Talab from "./Adding Interactivity/SCM/Talabatak.js";

//  export default function App() { 

//   return (

// //   // <Gallery/> 
// //   // <Form/>
// // <Counter/> 
//   <Talab/>
// );
// }
