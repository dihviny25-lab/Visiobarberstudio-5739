import { useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { Home, Camera, Users, Scissors, Palette } from 'lucide-react';

const tabs = [
  { path: '/', icon: Home, label: 'Dashboard' },
  { path: '/scanner', icon: Camera, label: 'Scanner' },
  { path: '/clientes', icon: Users, label: 'Clientes' },
  { path: '/estilos', icon: Palette, label: 'Estilos' },
  { path: '/veredito', icon: Scissors, label: 'Veredito' },
];

export function NavBar() {
  const [location, navigate] = useLocation();

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 safe-bottom"
      style={{
        background: 'rgba(20,20,21,0.95)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderTop: '0.5px solid rgba(201,168,76,0.3)',
      }}
    >
      <div className="flex items-center justify-around px-4 py-3 max-w-md mx-auto">
        {tabs.map(({ path, icon: Icon, label }) => {
          const isActive = location === path || (path !== '/' && location.startsWith(path));
          return (
            <button
              key={path}
              onClick={() => navigate(path)}
              className="flex flex-col items-center gap-1 min-w-[56px] py-1 relative"
            >
              {isActive && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-0.5 rounded-full"
                  style={{ background: '#C9A84C' }}
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <Icon
                size={20}
                className="transition-colors duration-200"
                style={{ color: isActive ? '#C9A84C' : '#E2E2E2' }}
              />
              <span
                className="text-[10px] font-manrope font-medium transition-colors duration-200"
                style={{ color: isActive ? '#C9A84C' : '#E2E2E2' }}
              >
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
