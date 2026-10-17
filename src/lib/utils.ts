import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// src/styles/tokens/typography.css의 텍스트 스타일.
// 등록하지 않으면 text-title-xl을 색으로 보고 text-text-primary와 충돌시켜 하나를 지운다.
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        {
          text: [
            "display-xl",
            "display-lg",
            "display-md",
            "display-sm",
            "title-xl",
            "title-lg",
            "title-md",
            "title-sm",
            "body-lg",
            "body-md",
            "label-lg",
            "label-md",
            "label-sm",
          ],
        },
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
