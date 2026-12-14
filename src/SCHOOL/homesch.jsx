
import { useState, useEffect } from "react";
import axios from "axios";

// import { inform } from './datasch.jsx';


import { FiMapPin } from "react-icons/fi";
import { IoMdTime } from "react-icons/io";

import { useNavigate } from 'react-router-dom';


function Section1({ title, text }) {
  return (
    <section>

      <div className='img1-title-description-home'>

        {/* {console.log(" Image URL:", imageId)} */}
        <div>
          <img
            className="img1-home-sec1-sch"
            // src={imageId + '.jpg'} 
            // src={imageId}
            src={'https://www.gettingsmart.com/wp-content/uploads/2016/07/Modern-School-Building-Feature-Image.jpg'}
            alt='productName'
          />
        </div>
        <div className='title-description-sec1-home'>

          <h1>{title}</h1>
          {/* <h1>{title}</h1> */}
          {/* <p className="text-sec2-event ">{text} </p> */}
          {/* <p className="description-sec2-event ">{description} </p> */}
          <p style={{ whiteSpace: "pre-line" }}>{text.split("</br>").join("\n")} </p>

        </div>
      </div>

    </section>
  );
}


function Section2({ title, text }) {
  return (
    // <section className="profile">

    // <div className="profile-card">

    <section>
      <div className='img2-title-text-home'>

        <div className='title-text-sect2-home' >
          <h1>{title}</h1>
          {/* <h1 className='title-sec1-event '>{title}</h1> */}
          {/* <div </br> className='lost' style={{ whiteSpace: "pre-line" }}>{lost.split("</br>").join("\n")}</div> */}
          <p style={{ whiteSpace: "pre-line" }}>{text.split("</br>").join("\n")}</p>

          {/* <p className="text-sec1-event" style={{ whiteSpace: "pre-line" }}>{text.split("</br>").join("\n")} </p> */}

        </div>
        <div>
          <img
            className="img2-home-sec2-sch"
            // src={imageId + '.jpg'} 
            // src={imageId}
            src={'https://www.iss.edu/wp-content/uploads/12Questions_NCIC-stairs.jpg'}
            alt='productName'
          />
        </div>
      </div>
    </section>
  );
}




function Section3({ images = [], mainImage, date, place, title, text }) {
  const [expanded, setExpanded] = useState(false);
  const navigate = useNavigate();
  //  const handleMoreClick = () => {
  //     navigate("/eventmoresch", { state: { event: { imageId, date, place, title, text, } } });
  //   };
  const handleMoreClick = () => {
    const eventData = { images, mainImage, date, place, title, text };

    // save in localStorage
    // localStorage.setItem("selectedEvent", JSON.stringify(eventData));

    navigate("/eventmoresch", { state: { event: eventData }});
  };

  return (
    <section>

      <div className="listitems-event">

        {/* <img className="img2-event-sch" src={mainImage} alt={title} /> */}
        {/* <img className="img2-event-sch" src={`http://localhost:3001${mainImage}`} alt="Main" /> */}
        <img className="img2-event-sch" src={mainImage} alt="Main" />

        <div className="place-title-sec3-event">
          <div className="date-sec3-event"><span className='icontime'><IoMdTime /></span>{date}</div>

          <div className="place-sec3-event"> {place} <FiMapPin className='' /></div>
        </div>
        <div className="text-title-sec3-event">
          <div className="title-sec3-event">{title}</div>

          <div
            className="text-sec3-event"
            style={{
              display: "-webkit-box",
              WebkitLineClamp: expanded ? "unset" : 2, // 👈 show 2 lines first
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              textAlign: "right",
              direction: "rtl",
            }}
          >

            {text}
            {/* <p> {text}</p> */}
          </div>
        </div>

        <div
          // onClick={() => setExpanded(!expanded)}
          onClick={handleMoreClick}

          style={{
            // marginTop: "4px",
            width: "90px",
            marginLeft: "20px",
            color: "blue",
            cursor: "pointer",
            background: "none",
            border: "none",
          }}
        >
          {/* {expanded ? " " : "  عرض المزيد "} */}
          عرض المزيد
        </div>
      </div>
    </section>
  );
}


// function Section3({ imageId, title, text }) {
//   const [expanded, setExpanded] = useState(false);
//   const navigate = useNavigate();

//   const handleMoreClick = () => {
//     navigate("/eventsch"); // ✅ go to page without id
//   };

//   return (
//     <section>
//       <div className="listitems">
//         <img className="img2sch" src={imageId} alt={title} />

//         <div className="title-sec3-home">{title}</div>

//         <div
//           className="text-sec3-home"
//           style={{
//             display: "-webkit-box",
//             WebkitLineClamp: expanded ? "unset" : 2, // 👈 show 2 lines first
//             WebkitBoxOrient: "vertical",
//             overflow: "hidden",
//           }}
//         >
//           {text}
//         </div>

//         <div
//           onClick={handleMoreClick}
//           style={{
//             width: "90px",
//             marginLeft: "20px",
//             color: "blue",
//             cursor: "pointer",
//             background: "none",
//             border: "none",
//           }}
//         >
//           عرض المزيد
//         </div>
//       </div>
//     </section>
//   );
// }




// const FloatingLabelInput = ({ id, labelText, type = 'text', placeholder }) => {
//   return (
//     <div className="input-group" dir="rtl">
//       <input
//         type={type}
//         id={id}
//         className="input-field"
//         placeholder={placeholder} // The placeholder text is mandatory for this CSS-only trick
//       />
//       <label htmlFor={id} className="input-label">
//         {labelText} {/* e.g., "البريد الالكتروني" */}
//       </label>
//     </div>
//   );
// };


export default function Homesch() {

  //  const listItems = inform.map(listsch =>
  //     <li key={listsch.id}>
  //       {/* <img
  //         src={getImageUrl(person)}
  //         alt={sect3sch.name}
  //       /> */}
  //     <div className='listitems'>
  //     {/* <div> */}
  //        <img
  //           className="avatar2sch"
  //           // src={imageId + '.jpg'} 
  //           src={listsch.imageId}

  //           alt='name'

  //         />
  //         <hr/>
  //         <div className=''>{listsch.title}</div>        <hr/>
  //         <p className="">{listsch.text} </p>
  //         </div>
  //       {/* <p>
  //         <b>{sect3sch.name}:</b>
  //         {' ' + person.profession + ' '}
  //         known for {person.accomplishment}
  //       </p> */}
  //     </li>
  //   );

  const navigate = useNavigate();
  const [inform, setInform] = useState([]);
  //this will keep our sensitive information secureand out of the main code 
  const backendUrl = import.meta.env.VITE_BACKEND_URL;


  useEffect(() => {
    // Fetch data from your backend API 
    axios.get(`${backendUrl}/`)
      // axios.get('http://localhost:3001/')

      .then((res) => {
        console.log('see product :', res.data);
        const data = res.data;
        setInform(Array.isArray(data) ? data : []);

        // setInform(res.data);
      })
      .catch((err) => {
        console.error("Error fetching data:", err);
        setInform([]);

      });
  }, [backendUrl]);
  return (

// https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDwnMnrQ3l2KuEF0Yd6kMOA8pmWRdwmnW_SOE1R7-h1A&s=10
    <div className="page">

      <div className="container-image-home">
        
        <div className="content-home">
          <h2> مدرسة البدر للتربية والتعليم  </h2>
          <p>مؤسسة تربوية تعليمية، لا تتوخى الربح، مرخص لها من السلطة اللبنانية، بموجب قانون رقم 6384 تاريخ 23\2\1995 .</p>
        </div>
      </div>

      <div className="sect1home">
        <Section1
          title=" الرؤية"
          text='Lorem ipsum dolor sit amet, conseta viva tempus ornare velit, </br>sapien luctus urna dictum pharetra. Aenean turpis odio, gravida nisl porta,</br> cursus ante sed, pretium felis at, aliquam eros'
        />
      </div>

      <div className="sect2home">
        <Section2
          //         // imageId: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRu5DoqF7PBa-MgldlEW-VUYgs9-rE86Za3SQ&s"
          //         //  imageId: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQF8UhOkTG9alEkYKkzPfnlHawXQRXK15XUQ&s'

          title="الرسالة"
          text=' 
          Lorem ipsum dolor sit amet, conseta viva tempus ornare velit, </br>sapien luctus urna dictum pharetra. Aenean turpis odio, gravida nisl porta, </br>cursus ante sed, pretium felis at, aliquam eros 
          '
        />

      </div>

      <div className="sect3-homes">

        <div className="sect3home">

          {inform.slice(0,3).map((listsch, index) => (
            <Section3 key={listsch._id || index}
              // imageId={item.imageId}
              // title={item.title}
              // name={item.title}
              {...listsch}
            />

          ))}
        </div>

        <button className="but-show-sch-home" onClick={() => navigate("/eventsch")}
        >عرض المزيد  </button>

      </div>

    </div>

  )
}



// <div className="page3">
//       <div >
//         <div className="title-talab2"><h1 >أطلب منتجك</h1></div>

//         <Profile2
//           // title="Verified Graduate1"
//           // lost=" "

//           // lost='    نحن هنا لتلبية احتياجاتك   إذا كنت بحاجة إلى اي منتج غير متوفر حاليًاعلى موقعنا  </br>  هل تبحث عن منتج لم تجده في قائمتنا؟'
//           lost='  هل تبحث عن منتج لم تجده في قائمتنا؟ </br>نحن هنا لتلبية احتياجاتك ! </br>  إذا كنت بحاجة إلى اي منتج غير متوفر حاليًاعلى موقعنا'

//         // but="أطلب الان"

//         />
//       </div>
//       {/* <button className='buttontalab2'>          أطلب الان</button> */}

//     </div>


// <div className="page3">
//         <div className="title-talab2"><h1 >أطلب منتجك</h1></div>
//         {/* <Profile2
//           // title="Verified Graduate1"
//           // lost=" "

//           // lost='    نحن هنا لتلبية احتياجاتك   إذا كنت بحاجة إلى اي منتج غير متوفر حاليًاعلى موقعنا  </br>  هل تبحث عن منتج لم تجده في قائمتنا؟'
//           lost='  هل تبحث عن منتج لم تجده في قائمتنا؟ </br>نحن هنا لتلبية احتياجاتك ! </br>  إذا كنت بحاجة إلى اي منتج غير متوفر حاليًاعلى موقعنا'

//         // but="أطلب الان"

//         /> */}
//         <Section1
//           imageId="szV5sdG"
//           title="szV5sdG"
//           text="szV5sdG"
//         // bbb={item.bbb}

//         // imageId={item.imageId}
//         // title={item.title}
//         // price={item.price}
//         //  {...item}

//         />
//       {/* <button className='buttontalab2'>          أطلب الان</button> */}

//     </div>

// <div className="page3">
//         <div className="title-talab2"><h1 >أطلب منتجك</h1></div>
//         {/* <Profile2
//           // title="Verified Graduate1"
//           // lost=" "

//           // lost='    نحن هنا لتلبية احتياجاتك   إذا كنت بحاجة إلى اي منتج غير متوفر حاليًاعلى موقعنا  </br>  هل تبحث عن منتج لم تجده في قائمتنا؟'
//           lost='  هل تبحث عن منتج لم تجده في قائمتنا؟ </br>نحن هنا لتلبية احتياجاتك ! </br>  إذا كنت بحاجة إلى اي منتج غير متوفر حاليًاعلى موقعنا'

//         // but="أطلب الان"

//         /> */}
//         <Section2
//           imageId="szV5sdG"
//           title="szV5sdG"
//           text="szV5sdG"
//         // bbb={item.bbb}

//         // imageId={item.imageId}
//         // title={item.title}
//         // price={item.price}
//         //  {...item}

//         />
//       {/* <button className='buttontalab2'>          أطلب الان</button> */}

//     </div>