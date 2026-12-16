import { SiAppwrite, SiNextdotjs, SiNodedotjs, SiReact, SiReactquery, SiRedux } from "react-icons/si";
import { TbBrandTwilio } from "react-icons/tb";
import { LuClapperboard, LuExpand, LuLayoutDashboard, LuMonitorSmartphone, LuMousePointerClick, LuBookOpen, LuPenTool, LuSmartphone, LuSparkles } from "react-icons/lu";

// Icons for tags that have no image `path`, keyed by tag name.
export const tagIcons = {
    'Next.js': { Icon: SiNextdotjs, color: '#ffffff' },
    'Node.js': { Icon: SiNodedotjs, color: '#5fa04e' },
    'React Native': { Icon: SiReact, color: '#61dafb' },
    'React Query': { Icon: SiReactquery, color: '#ff4154' },
    'Redux Toolkit': { Icon: SiRedux, color: '#9f7aea' },
    'Appwrite': { Icon: SiAppwrite, color: '#fd366e' },
    'Twilio': { Icon: TbBrandTwilio, color: '#f22f46' },
    'UI Systems': { Icon: LuLayoutDashboard },
    'Product UX': { Icon: LuSparkles },
    'Interactive UI': { Icon: LuMousePointerClick },
    'Animations': { Icon: LuClapperboard },
    'Responsive Web': { Icon: LuMonitorSmartphone },
    'Responsive UI': { Icon: LuMonitorSmartphone },
    'Storytelling': { Icon: LuBookOpen },
    'Mobile UX': { Icon: LuSmartphone },
    'UX Design': { Icon: LuPenTool },
    'Scalable UI': { Icon: LuExpand },
};
