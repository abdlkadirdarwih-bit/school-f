


import {
  FiInstagram, FiMapPin, FiMail, FiPhone,
} from "react-icons/fi";



function Footer() {
 

  return (
    <>
      <div className="contact-details-footer-homesch">
        <div className="homeabout-footer-homesch">

          <ul>
            <li><a href="/">الرئيسية </a></li>
            <li><a href="/aboutsch"> حول المدرسة </a></li>
            <li><a href="/eventsch">الأنشطة </a></li>
            <li><a href="/contactsch">الاتصال </a></li>

          </ul>
        </div>

        <div className="phoneemailaddresssch">
          <div><FiPhone /> +961 78 823 881</div>
          <div><FiMail /> bader2025@gmail.com</div>
          <div className="contact-item-akkar"> <FiMapPin /> Akkar-Lebanon</div>
          <div className="folow-sch"> <FiInstagram /> Folow Us:</div>

        </div>
      </div>
      <div className="Copyright">
        <div className="Talabatk1">BaderSchool, Copyright 2025, All Rights Reserved</div>
        <div className="Developed2">Developed by Alzakaa simple Solutions</div>
      </div>
</>

  )
}
export default Footer;
