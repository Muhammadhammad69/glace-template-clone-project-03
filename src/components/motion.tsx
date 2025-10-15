"use client"
import React, { useEffect, useState } from "react";
import { motion, useAnimation, useScroll, useTransform } from "motion/react";
import Image from "next/image";
const MotionImage = motion.create(Image);
export const Motion = () => {
    const { scrollYProgress } = useScroll();
 const controls1 = useAnimation();
  const controls2 = useAnimation();

   useEffect(() => {
    async function sequence() {
      while (true) {
        // 🟦 Step 1: Image 2 rotates
        await controls2.start({
          rotateZ: [5, -5,],
          transition: { duration: 5, ease: "easeInOut" },
        });

        // Pause for a bit
        await new Promise((res) => setTimeout(res, 500));

        // 🟥 Step 2: Image 1 rotates
        await controls1.start({
          rotateZ: [ 5, -5, ],
          transition: { duration: 5, ease: "easeInOut" },
        });

        // Pause again
        await new Promise((res) => setTimeout(res, 500));
      }
    }

    sequence();
  }, [controls1, controls2]);
  // When scrolling → move from -50px to +50px on X-axis
  const x = useTransform(scrollYProgress, [0, 1], [0, 1000])

  return (
    <div className="w-[300px] h-[200px] bg-light-blue text-[20px] font-bold font-oswald ">
      <h2 className=" text-[20px] font-bold font-oswald ">Motion</h2>
      {/* <motion.div 
      animate = {{
        
        y: -100,
        rotateZ: 5

      }}
      transition={{
        duration: 6,
        delay: 1,
       
      }}
      className="
       h-[200px] w-[200px] bg-red-600"
      ></motion.div> */}
      {/* <MotionImage
        src="/1.webp"
        width={500}
        height={500}
        alt="image" 
        animate={controls1}
        style={{
          x,
          transformStyle: "preserve-3d",
          willChange: "transform",
          
        }}
      />
      <MotionImage
        src="/2.webp"
        width={500}
        height={500}
        alt="image-2"
        animate={controls2}
        style={{
          transformStyle: "preserve-3d",
          willChange: "transform",
        }}
      />
      <p className="mt-[100px] ">
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ducimus vero recusandae vel sint libero dicta itaque soluta quaerat repudiandae illum. Unde corrupti odio obcaecati quis quidem eum deserunt neque sunt voluptas alias. Quaerat explicabo omnis, veritatis distinctio modi exercitationem molestiae. Optio fugit in officia aut aperiam odit exercitationem,<br /> <br /> <br /> <br /> accusamus praesentium sit ea perspiciatis autem, debitis ab illo assumenda modi deleniti? Quod debitis voluptatem nulla, nisi commodi saepe. Ad doloremque cupiditate itaque suscipit. Neque quasi accusamus, perspiciatis iusto aliquid nostrum cupiditate! Dignissimos, sed quo deserunt corrupti illum minus exercitationem. Magnam quam illo ducimus, libero sunt reprehenderit ipsam consequatur mollitia possimus cupiditate, dignissimos aperiam quae aliquam ad officia fugit officiis, non quo culpa et suscipit ab. Repellat ullam fugit labore voluptates, vitae, numquam atque omnis sit consectetur accusantium quas magnam perferendis illum voluptate at iste non eveniet veritatis tenetur quis dolorum quos vero. Illo cumque saepe aspernatur architecto non odio aliquam voluptate tenetur fugit consequuntur aperiam, quibusdam ipsa voluptatibus, sit doloremque possimus temporibus. Ea eaque vel ducimus pariatur esse dicta harum quisquam reiciendis mollitia doloribus est quo non iste magni dolore, consectetur expedita sit unde autem qui cum! At possimus saepe consequatur cum itaque ullam quam, fugiat laborum fugit voluptates, eius temporibus, aut nihil facere molestias aspernatur officia nulla aperiam corporis. Qui nulla repudiandae tenetur nesciunt totam fuga, sapiente, harum dolores sunt consequuntur tempora cum distinctio magni fugiat, pariatur nobis consequatur blanditiis optio itaque architecto necessitatibus odio? Recusandae autem impedit ratione labore consectetur soluta quis, delectus vel voluptate nihil, a ea animi temporibus dignissimos dolorum tenetur nobis reprehenderit, eius laboriosam illo. Asperiores, neque placeat! Architecto, molestias. Eaque alias voluptatibus eum, blanditiis minima id distinctio aut nesciunt temporibus quos rem ea? Suscipit optio modi dolore officiis harum laborum quasi porro neque labore molestiae placeat architecto voluptatem quis deserunt unde laudantium, cupiditate aut ratione eaque autem quod provident. Fugit ex assumenda error distinctio omnis dicta, minima voluptas porro consequatur quasi temporibus atque ut nostrum eum quia odit eligendi quis quae perferendis earum consequuntur officiis? Hic mollitia minus, doloribus facere cupiditate aliquam laborum molestiae saepe fuga esse veritatis dignissimos, praesentium sit accusantium nemo quia ducimus ratione qui quis! Ea, minima enim at officia culpa quis dolor odio esse doloremque aspernatur earum necessitatibus similique, dignissimos quam, reprehenderit facere autem eius dicta! Repellat reprehenderit, commodi reiciendis id architecto tempore sit aliquam facere nesciunt porro inventore non alias. Earum perspiciatis ea sint repellat laudantium unde illum, quaerat et est quia rerum ex libero eveniet temporibus beatae quos magni velit ipsum voluptas atque iure aut corrupti illo eligendi! Incidunt eveniet, perferendis praesentium sed inventore laborum blanditiis distinctio ullam eius, beatae illo modi obcaecati numquam libero dolore architecto, deleniti doloremque odit culpa tenetur corporis animi! Distinctio facilis ipsam consequuntur ea veritatis? Placeat aspernatur quisquam delectus sint non laboriosam dolores maxime quos doloribus, deserunt aperiam quae voluptate? Perferendis iure autem corporis atque voluptatem architecto voluptates, fugiat similique dolores deserunt! Quas illo facere nostrum odio ratione iste quos rerum, quod natus voluptatem veniam nam at maxime ipsa asperiores, nobis maiores nemo nisi deleniti blanditiis, veritatis libero quis exercitationem eligendi. Aut culpa, quaerat libero suscipit reprehenderit nisi autem minus odit eius eveniet. Asperiores recusandae dolorem possimus ducimus. Sed maiores perferendis amet? Veniam consectetur voluptates sit ipsa molestias dolorum labore perspiciatis beatae aliquid nobis, praesentium fugiat impedit numquam ducimus itaque non necessitatibus repellat qui saepe nesciunt amet odio quas quis? Facilis similique natus error, harum maxime maiores optio deserunt magnam rerum inventore laboriosam sapiente sed quo tempora ex quam ut hic dolore vel a. Aliquam, quia pariatur neque aperiam iste amet ipsam eum non. Veniam in quaerat officiis dolor magnam quisquam architecto dignissimos nemo, distinctio explicabo quia saepe laborum fugiat expedita deserunt eligendi! Maiores obcaecati id quisquam eius sequi eligendi fugiat ipsam error, iusto dolore quae ut assumenda asperiores cumque nulla dicta deleniti facere similique mollitia voluptatum maxime rerum. Laboriosam accusamus voluptatem voluptates. Aperiam esse nam quia fugit ex! Praesentium animi nostrum optio rem dignissimos illum, illo cupiditate aliquid quos dolorum saepe cum numquam maiores accusamus et inventore itaque assumenda ratione magni labore a! Iure aliquid reprehenderit, rem possimus deserunt maiores est esse, minus illo nulla quibusdam, minima dolorem aspernatur dolores excepturi velit quam placeat dolorum officiis ea quisquam quo quod culpa totam! Praesentium pariatur ratione consectetur a, magni porro. Facilis ratione illum voluptates deleniti. Alias maiores voluptate veniam nulla quod eveniet dicta ratione. Iste illo magni adipisci voluptatem enim, eveniet esse voluptatibus perspiciatis? Quisquam asperiores dolorem impedit mollitia doloremque unde eos et expedita odio non, corrupti deserunt ea sint exercitationem reprehenderit facilis explicabo deleniti voluptas sunt. Facilis temporibus voluptatibus inventore neque ipsa quaerat hic, esse minima fugit, molestiae omnis cupiditate. Veritatis sint vel labore, repellat molestiae aliquam quasi officia et, blanditiis quae aut. Dignissimos quis saepe vitae voluptatum fugit. In, porro repudiandae doloribus eligendi expedita nesciunt quas. Labore porro quae impedit? Asperiores et, modi ipsa molestiae sed labore tempore illum eaque itaque voluptatum expedita suscipit, velit officiis quae in alias necessitatibus ea. Eveniet nesciunt nobis fugit doloribus eos ipsum qui dolore vero tenetur praesentium maiores ullam ab dolores mollitia eaque fuga, ducimus ipsam hic necessitatibus quia. Architecto dolor corporis voluptates. Aliquam obcaecati repellat hic consequuntur assumenda perferendis, sit reprehenderit, adipisci, quod soluta nisi quidem consectetur incidunt impedit at et officiis ut quibusdam atque illum accusamus. Iure voluptatibus, suscipit id perspiciatis ipsam, reprehenderit, eveniet commodi totam vero molestiae laborum in sed distinctio inventore nemo eius incidunt enim amet veniam maxime impedit eaque voluptate velit! Repellat tenetur qui, doloremque praesentium consequuntur atque libero quos eius vel neque fugiat doloribus maxime, minus porro, sequi quas est dolore perferendis rerum aperiam voluptate! Veniam facere saepe, earum iste itaque voluptate maiores perspiciatis obcaecati, rem soluta molestiae? Aspernatur nostrum quisquam dolorem quis possimus assumenda quod nulla asperiores dolore voluptas doloribus dolores repudiandae omnis autem, eaque accusamus consequuntur optio commodi dolor similique recusandae a enim. Dolorem sequi, quod quo vel, ratione eius dolore eligendi facere molestiae officia labore officiis molestias reiciendis? Atque rerum facilis a reiciendis placeat doloremque deleniti nostrum fugiat animi delectus laboriosam, nam maxime praesentium earum nemo voluptatem.
      </p> */}
       
    </div>
  );
};
