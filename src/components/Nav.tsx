import { motion, AnimatePresence } from 'motion/react';
import {
  Home,
  User,
  Layers,
  FolderGit2,
  Activity,
  CheckSquare,
  Mail,
} from 'lucide-react';

export type PageId =
  | 'home'
  | 'about'
  | 'services'
  | 'work'
  | 'github'
  | 'testimonials'
  | 'contact';

export const navData: { name: string; id: PageId; Icon: typeof Home }[] = [
  { name: 'home', id: 'home', Icon: Home },
  { name: 'about', id: 'about', Icon: User },
  { name: 'services', id: 'services', Icon: Layers },
  { name: 'work', id: 'work', Icon: FolderGit2 },
  { name: 'github live', id: 'github', Icon: Activity },
  { name: 'how I work', id: 'testimonials', Icon: CheckSquare },
  { name: 'contact', id: 'contact', Icon: Mail },
];

interface NavProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export default function Nav({ activePage, onNavigate }: NavProps) {
  // Hidden on the outside Home hero screen; only appears when the user enters inside via MY PROJECTS
  const showDock = activePage !== 'home';

  return (
    <AnimatePresence>
      {showDock && (
        <motion.nav
          key="floating-side-nav"
          aria-label="Floating Side Navigation"
          initial={{ y: 180, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 180, opacity: 0 }}
          transition={{
            delay: 0.45,
            duration: 0.55,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="flex flex-col items-center xl:justify-center gap-y-4 fixed h-max bottom-0 mt-auto xl:right-[2%] z-50 top-0 w-full xl:w-16 xl:max-w-md xl:h-screen pointer-events-none"
        >
          <div className="pointer-events-auto flex w-full xl:flex-col items-center justify-between xl:justify-center gap-y-10 px-4 md:px-40 xl:px-0 h-[80px] xl:h-max py-8 bg-white/10 backdrop-blur-sm text-3xl xl:text-xl xl:rounded-full">
            {navData.map((link) => {
              const isActive = link.id === activePage;
              const IconComponent = link.Icon;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => onNavigate(link.id)}
                  className={`relative flex items-center group hover:text-[#F13024] transition-all duration-300 cursor-pointer focus-visible:outline-none ${
                    isActive ? 'text-[#F13024]' : 'text-white'
                  }`}
                  aria-label={link.name}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {/* Exact white tooltip from awersome-portfolio.netlify.app */}
                  <div className="absolute pr-14 right-0 hidden xl:group-hover:flex">
                    <div className="bg-white relative flex text-[#131424] items-center p-[6px] rounded-[3px]">
                      <div className="text-[12px] leading-none font-semibold capitalize whitespace-nowrap">
                        {link.name}
                      </div>
                      <div className="border-solid border-l-white border-l-8 border-y-transparent border-y-[6px] border-r-0 absolute -right-2" />
                    </div>
                  </div>

                  <IconComponent className="w-[22px] h-[22px]" />
                </button>
              );
            })}
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
