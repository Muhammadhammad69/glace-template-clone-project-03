import { HeroSection } from "./heroSection";
import {ShopNow} from "./shopNow"
import {HappinessSection} from './happinessSection'
import {BlueSky} from "./blueSky"
import { LearnMore } from "./learnMore";
import { Nutrition } from "./nutrition";
import {OurStore} from "./ourStore"
import { HomeBlogs } from "./homeBlogs";
import {ScoopOfPraise} from "./scoopOfPraise"
import { FollowUs } from "./followUs";

export const HomeMain = () => {
  return (
    <div>
     <HeroSection />
     <ShopNow />
     <HappinessSection />
     <BlueSky />
     <Nutrition />
     {/* <div className="h-[600px] mt-[-5px]">

     </div> */}
     <LearnMore />
     <ScoopOfPraise color="#4821ab"/>
     <OurStore />
     <HomeBlogs />
     <FollowUs />
    </div>
  );
};
