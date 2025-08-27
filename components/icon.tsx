import { useTheme } from "next-themes"

import deleteIcon from "@/assets/icons/cross.png"
import drag1Icon from "@/assets/icons/drag1.png"
import stepIcon from "@/assets/icons/step.png"
import ingredientsIcon from "@/assets/icons/ingredients.png"
import summaryIcon from "@/assets/icons/summary.png"
import pictureIcon from "@/assets/icons/picture.png"
import checkIcon from "@/assets/icons/check.png"
import leafIcon from "@/assets/icons/leaf.png"
import arrowIcon from "@/assets/icons/arrow.png"
import downIcon from "@/assets/icons/down.png"
import clockIcon from "@/assets/icons/clock.png"
import burnIcon from "@/assets/icons/burn.png"
import lunch3Icon from "@/assets/icons/lunch3.png"
import breakfastIcon from "@/assets/icons/breakfast.png"
import breakfast2Icon from "@/assets/icons/2n breakfast.png"
import dinnerIcon from "@/assets/icons/dinner.png"
import snackIcon from "@/assets/icons/snack.png"
import lunchIcon from "@/assets/icons/lunch.png"
import passwordIcon from "@/assets/icons/password.png"
import emailIcon from "@/assets/icons/email.png"
import userIcon from "@/assets/icons/user.png"
import chefIcon from "@/assets/icons/chef.png"
import dietitianIcon from "@/assets/icons/dietitian.png"
import trainerIcon from "@/assets/icons/trainer.png"
import foodieIcon from "@/assets/icons/foodie.png"
import otherIcon from "@/assets/icons/other.png"

type IconProps = {
    name: string,
    className?: string,
    onClick?: () => void
}

export const Icon = ({ name, className, onClick }: IconProps) => {

    const { theme } = useTheme();

    const icon = (src: string) => {
        return (
            <img src={src} className={`${className}`} onClick={onClick}/>
        )
    }

    switch (name) {
        case 'delete': return icon(deleteIcon.src)
        case 'drag1': return icon(drag1Icon.src)
        case 'step': return icon(stepIcon.src)
        case 'ingredients': return icon(ingredientsIcon.src)
        case 'summary': return icon(summaryIcon.src)
        case 'picture': return icon(pictureIcon.src)
        case 'check': return icon(checkIcon.src)
        case 'leaf': return icon(leafIcon.src)
        case 'arrow': return icon(arrowIcon.src)
        case 'down': return icon(downIcon.src)
        case 'lunch': return icon(lunchIcon.src)
        case 'clock': return icon(clockIcon.src) 
        case 'burn': return icon(burnIcon.src)
        case 'lunch3': return icon(lunch3Icon.src)
        case 'breakfast': return icon(breakfastIcon.src)
        case '2nd breakfast': return icon(breakfast2Icon.src)
        case 'dinner': return icon(dinnerIcon.src)
        case 'snack': return icon(snackIcon.src)
        case 'email': return icon(emailIcon.src)
        case 'password': return icon(passwordIcon.src)
        case 'user': return icon(userIcon.src)
        case 'chef': return icon(chefIcon.src)
        case 'dietitian': return icon(dietitianIcon.src)
        case 'trainer': return icon(trainerIcon.src)
        case 'foodie': return icon(foodieIcon.src)
        case 'other': return icon(otherIcon.src)
        default:
            return null;
    }
}