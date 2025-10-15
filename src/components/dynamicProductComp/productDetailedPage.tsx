"use client";
import React, { useEffect, useState } from "react";
import { Wrapper } from "../wrapper";
import { FaStar, FaRegStar } from "react-icons/fa";
import { FaMinus, FaPlus } from "react-icons/fa6";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { WaveComponent } from "../waveComponent";
import { ProductType } from "../type";
import AOS from 'aos';
import 'aos/dist/aos.css';
export const ProductDetailedPage = ({ product }: { product: ProductType }) => {
   useEffect(() => {
       AOS.init({ once: true, delay: 300, duration: 1000 });
    },[])
  return (
    <div
      style={{
        backgroundColor: product.lightColor
      }}
      className=" overflow-clip "
    >
      <Wrapper>
        <div >
          <div className="flex flex-col mt-[-75px] gap-8 items-center justify-center ">
            <div className="relative z-[999] " data-aos="fade-up">
              <h1
                style={{
                  color: product.color,
                }}
                className="text-[48px] xs:text-[64px] md:text-[84px] lg:text-[96px]   font-bold tracking-[-2.56px]  leading-[1] font-oswald z-10 relative uppercase text-center"
              >
                {product.title}
              </h1>
              <h1
                className="absolute inset-0 z-0 stroke-[40px]  text-[48px] xs:text-[64px] md:text-[84px] lg:text-[96px]  font-bold tracking-[-2.56px]  leading-[1] uppercase font-oswald text-center"
                style={{
                  WebkitTextStrokeWidth: "30px",
                  WebkitTextStrokeColor: product.lightColor,
                  color: "transparent",
                }}
              >
                {product.title}
              </h1>
            </div>
            <div
              style={{
                color: product.color,
              }}
              className="flex items-center justify-center gap-4"
            data-aos="fade-up"
            >
              <div className="flex items-center justify-center gap-0.5  ">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaRegStar />
                <FaRegStar />
              </div>
              <h1 className="text-[16px] font-oswald font-bold leading-[1.5] ">
                5 Reviews
              </h1>
            </div>
          </div>
          <div className="mt-[40px] xs:mt-[60px] pb-[60px] xs:pb-[80px] md:pb-[96px] lg:pb-[160px] flex flex-col lg:flex-row items-center justify-between gap-9 lg:gap-0">
            <div className="mb-[20px] lg:mb-0" data-aos="fade-up">
              <Accordin color={product.color} />
            </div>
            <div data-aos="fade-up">
              <ProductImage product={product}/>
            </div>
            <div data-aos="fade-up">
              <ProductQuantitySelector color = {product.color}/>
            </div>
          </div>
        </div>
      </Wrapper>
      <div className="" style={{color: product.color}}>
        <WaveComponent />
      </div>
    </div>
  );
};

export const Accordin = ({ color }: { color: string }) => {
  const [openSection, setOpenSection] = useState("ingredients");

// eslint-disable-next-line @typescript-eslint/no-explicit-any
  const toggleSection = (section: any) => {
    setOpenSection((prev) => (prev === section ? prev : section));
  };
  return (
    <div
      style={{
        color: color,
      }}
      className="max-w-[330px] flex flex-col gap-[28px] font-oswald"
    >
      {/* INGREDIENTS */}
      <div>
        <div
          className="flex justify-between items-center cursor-pointer"
          onClick={() => toggleSection("ingredients")}
        >
          <h2 className="uppercase text-[20px] font-bold ">INGREDIENTS</h2>
          {openSection === "ingredients" ? (
            <FaMinus size={22} />
          ) : (
            <FaPlus size={22} />
          )}
        </div>

        {/* Animation wrapper */}
        <AnimatePresence>
          {openSection === "ingredients" && (
            <motion.div
              key="ingredients"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <p className="text-[16px] capitalize leading-[1.5] mt-2">
                Cream, Skim Milk, Cane Sugar, Peanut Butter, Water, Brown Rice
                Syrup, Unsweetened Chocolate, Egg Yolks, Cocoa Butter, Less Than
                0.5%: Alkalized Cocoa Powder, Baking Soda, Molasses, Rice
                Starch, Vanilla Extract, Soy Lecithin, Chocolate Extract, Sea
                Salt, Carob Gum, Guar Gum
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div
        style={{
          backgroundColor: color,
        }}
        className="w-full h-[2px] "
      ></div>

      {/* NUTRITIONS */}
      <div>
        <div
          className="flex justify-between items-center cursor-pointer"
          onClick={() => toggleSection("nutrition")}
        >
          <h2 className="uppercase text-[20px] font-bold ">NUTRITIONS</h2>
          {openSection === "nutrition" ? (
            <FaMinus size={22} />
          ) : (
            <FaPlus size={22} />
          )}
        </div>

        {/* Animation wrapper */}
        <AnimatePresence>
          {openSection === "nutrition" && (
            <motion.div
              key="nutrition"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <p className="text-[16px] capitalize leading-[1.5] mt-2">
                Calories: 250 kcal, Total Fat: 14g, Saturated Fat: 8g,
                Carbohydrates: 28g, Sugars: 22g, Protein: 5g, Sodium: 80mg,
                Calcium: 10%.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export const ProductImage = ({product}:{product:ProductType}) => {
  const images = [
    product.image,
    product.bgImage
  ];

  const [selectedImage, setSelectedImage] = useState(images[0]);
  return (
    <div 
    className="max-w-[420px] ">
      {/* --- Main Image --- */}
      <div className="relative w-full h-[280px] md:h-[320px] flex items-center justify-center px-4 pb-6 md:pb-9 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedImage}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="w-full h-full flex items-center justify-center"
          >
            <Image
              src={selectedImage}
              width={400}
              height={400}
              alt="Selected Product"
              className="object-contain max-h-[300px] rounded-xl"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* --- Thumbnails --- */}
      <div className="flex items-center justify-center gap-6 mt-[10px] md:mt-[28px]">
        {images.map((img, index) => (
          <motion.div
            style={{
              borderColor: selectedImage === img? product.color: "transparent",
            }}
            key={index}
            onClick={() => setSelectedImage(img)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className={`cursor-pointer border-2 rounded-md overflow-hidden flex items-center justify-center ${
              selectedImage === img
                ? "border-[#875421]"
                : "border-transparent hover:border-[#875421]/50"
            }`}
            
          >
            <Image
              src={img}
              width={64}
              height={64}
              alt={`Thumbnail ${index + 1}`}
              className="w-[64px] h-[64px] object-cover"
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export const ProductQuantitySelector = ({color}: {color: string}) => {
  const [quantity, setQuantity] = useState(1);

  const handleIncrease = () => setQuantity((prev) => prev + 1);
  const handleDecrease = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  return (
    <div 
    style={{
      color: color
    }}
    className="max-w-[330px] w-full font-oswald  text-[16px] ">
      <h2 className="mb-[16px] md:mb-[32px] font-oswald text-[24px] md:text-[36px] font-bold leading-[1]  ">
        $ 12.00 USD
      </h2>
      <p className=" capitalize leading-[1.5] ">
        A uniquely floral and fruity profile, with delicate notes of cherry,
        plum, and a subtle sweetness
      </p>
      <div className="mt-[24px] md:mt-[64px]">
        <p className="font-bold">Quantity</p>

        <div 
        style={{
          borderColor: color
        }}
        className="border p-[8px_36px] flex items-center justify-between mb-[20px] rounded-full mt-[16px] ">
          {/* Minus Button */}
          <button
            onClick={handleDecrease}
            className=" hover:scale-110 transition-transform cursor-pointer"
          >
            <FaMinus size={14} />
          </button>

          {/* Input */}
          <input
            type="number"
            name="quantity"
            id="quantity"
            value={quantity}
            onChange={(e) => {
              const value = Math.max(1, Number(e.target.value) || 1);
              setQuantity(value);
            }}
            className="w-[40px] text-center appearance-none bg-transparent outline-none border-none   text-[18px] [-moz-appearance:textfield] font-bold"
          />

          {/* Plus Button */}
          <button
            onClick={handleIncrease}
            className=" hover:scale-110 transition-transform cursor-pointer"
          >
            <FaPlus size={14} />
          </button>
        </div>
      </div>
      <button 
      style={{
        backgroundColor : color
      }}
      className="font-bold w-full text-white p-[9px_32px] rounded-full text-[18px] uppercase cursor-pointer transform transition-transform duration-300 hover:scale-x-[1.2] hover:scale-y-[0.9] overflow-hidden">
        Add To Cart
      </button>
    </div>
  );
};
