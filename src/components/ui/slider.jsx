import React, { useState, useMemo } from "react";
import * as SliderPrimitive from "@radix-ui/react-slider@1.2.3";
import { cn } from "./utils"; // your utility for conditional classNames

/**
 * Dynamic Slider component
 * @param {Array} images - Array of image URLs
 * @param {number} defaultIndex - initial index for the slider
 */
function Slider({ images = [], defaultIndex = 0, className, ...props }) {
  const [value, setValue] = useState([defaultIndex]);

  const _values = useMemo(() => [value[0]], [value]);

  return (
    <div className="w-full max-w-xl mx-auto">
      {/* Main image */}
      <div className="mb-6">
        <img
          src={images[value[0]]}
          alt={`Slide ${value[0]}`}
          className="w-full h-64 object-cover rounded-xl shadow-lg"
        />
      </div>

      {/* Slider */}
      <SliderPrimitive.Root
        value={value}
        min={0}
        max={images.length - 1}
        step={1}
        onValueChange={(val) => setValue(val)}
        className={cn(
          "relative flex w-full touch-none items-center select-none data-[disabled]:opacity-50",
          className
        )}
        {...props}
      >
        <SliderPrimitive.Track className="bg-gray-300 relative grow overflow-hidden rounded-full h-4">
          <SliderPrimitive.Range className="bg-blue-600 absolute h-full" />
        </SliderPrimitive.Track>

        {_values.map((val, index) => (
          <SliderPrimitive.Thumb
            key={index}
            className="border-blue-600 bg-white block w-10 h-10 rounded-full border shadow-sm relative flex items-center justify-center overflow-hidden"
          >
            <img
              src={images[val]}
              alt={`Thumb ${val}`}
              className="w-full h-full object-cover rounded-full"
            />
          </SliderPrimitive.Thumb>
        ))}
      </SliderPrimitive.Root>
    </div>
  );
}

export default Slider;
export { Slider };
