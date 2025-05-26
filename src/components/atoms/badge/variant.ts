import { cva, type VariantProps } from "class-variance-authority";


export const badgeCVA = cva("flex items-center justify-center rounded-full px-4 py-1 font-regular cursor-pointer font-NotoSansRegular border-2 focus:border-2 focus:border-red-500 hover:!border-red-500 hover:!bg-red-500 hover:!text-gray-900 translate delay-300 duration-300 ", {
    variants: {
        variant: {
            default: "bg-gray-600 text-white border border-gray-500",
            active: "bg-red-500 text-gray-900 border border-red-500",
        }
    }
})

export type BadgeVariants = VariantProps<typeof badgeCVA>