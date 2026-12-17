import Image from "next/image";
import styles from "./page.module.css";
import CarouselComp from "./src/components/CarouselComp";
// import Navbar from "./src/components/NavBar";
import Navbar from "./src/components/Navbar/Navbar";
import Carousel from "./src/components/Carousel";
import Grid from "./src/components/Grid";
import FBox from "./src/components/Fbox/FBox";
import StatsCounter from "./src/components/StatesCounter";
import ThoughtsCarousel from "./src/components/ThoughtsCarousel";
import ContributeBox from "./src/components/Contribute/ContributeBox";
import GlowingCta from "./src/components/GlowingCta";
import CurvedSplitCard from "./src/components/CurvedBox/CurvedImageContent";
import CoreValueSection from "./src/components/CoreValueSection/CoreValueSection";

export default function Home() {
  const slideData = [
    {
      id: 1,
      image: '/pics/ADB1.png',
      title: 'Explore creature',
      description: 'Discover scenic mountain valleys and crystal-clear lakes.',
    },
    {
      id: 2,
      image: '/pics/bhim2.jpg',
      title: 'Adventure Awaits',
      description: 'Plan your next outdoor expedition with ease.',
    },
    {
      id: 3,
      image: '/pics/bhim3.jpg',
      title: 'Peaceful Escapes',
      description: 'Unwind in quiet forest trails away from the city.',
    },
  ];
  const peopleThoughts = [
    {
      id: 1,
      name: 'आरव शर्मा',
      role: 'संस्थापक और मुख्य आयोजक',
      avatar: 'https://unsplash.com',
      thought:
        'हमारा लक्ष्य हमेशा से ऐसे उत्साही लोगों को एक साथ लाना और कुछ ऐसा सार्थक बनाना रहा है, जिसका लंबे समय तक असर रहे',
    },
    {
      id: 2,
      name: 'प्रिया शर्मा',
      role: 'सामुदायिक संरक्षक',
      avatar: 'https://unsplash.com',
      thought:
        'सदस्यों को हर दिन एक-दूसरे का समर्थन करते देखना ही इस पहल की असली ताकत है।.',
    },
    {
      id: 3,
      name: 'रोहन मेहता',
      role: 'वरिष्ठ समर्थक',
      avatar: 'https://unsplash.com',
      thought:
        'पहले दिन से ही, इस टीम की पारदर्शिता और समर्पण ने उनके मिशन का समर्थन करना आसान बना दिया।',
    },
    {
      id: 4,
      name: 'अनन्या नायर',
      role: 'मुख्य सदस्य',
      avatar: 'https://unsplash.com',
      thought:
        'इस समुदाय से जुड़ने पर मेरा संपर्क ऐसे मेंटर्स और साथियों से हुआ, जो मुझे लगातार आगे बढ़ने के लिए प्रेरित करते हैं।',
    },
  ];
  const ctadata={
    title : 'राष्ट्र की शक्ति ',
  description : 'Build faster, smoother web experiences with our modern components and clean architecture.',
  buttonText : 'Explore Now',
  href : '/services'};

 const cardData = {
    image: '/bhim1.jpg',
    title: 'Explore New Horizons',
    message: 'Discover curated insights and tools built to streamline your workflow.',
    bgColor: 'rgba(255, 255, 255, 0.85)',
  }
const values1 = [
    {
      title: 'Community First',
      description:
        'Every decision we make is guided by how much value and support it brings to our members.',
    },
    {
      title: 'Transparency & Trust',
      description:
        'We believe in open communication, honest collaboration, and keeping our supporters informed at every step.',
    },
    {
      title: 'Continuous Growth',
      description:
        'We embrace new ideas, modern technology, and shared learning to build lasting impact together.',
    },
    
  ];

  return (
    <div >
  
  
    <Carousel slides={slideData} autoPlay={true} interval={3500} />
    <GlowingCta data={ctadata}/>
    
   <FBox />
      <CoreValueSection values={values1}/>

   <ThoughtsCarousel thoughts={peopleThoughts}/>
   <StatsCounter />
   <br></br>
   <br></br>
   <br></br>
    </div>
  );
}
