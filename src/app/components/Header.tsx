import { Bell, Search, Command, ArrowLeft } from "lucide-react";
import { Link, useNavigate } from "react-router";

interface HeaderProps {
  title?: string;
  showSearch?: boolean;
  showNotifications?: boolean;
  showBack?: boolean;
  onCommandClick?: () => void;
}

export function Header({ 
  title = "NanoBot", 
  showSearch = false, 
  showNotifications = true,
  showBack = false,
  onCommandClick
}: HeaderProps) {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 bg-white/95 backdrop-blur-sm border-b border-gray-100 z-40">
      <div className="max-w-md mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {showBack ? (
            <button 
              onClick={() => navigate(-1)}
              className="p-2 hover:bg-gray-100 rounded-xl transition-colors -ml-2"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
          ) : (
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">NB</span>
            </div>
          )}
          <h1 className="font-semibold text-gray-900">{title}</h1>
        </div>
        
        <div className="flex items-center gap-2">
          {showSearch && onCommandClick && (
            <button 
              onClick={onCommandClick}
              className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
            >
              <Command className="w-5 h-5 text-gray-600" />
            </button>
          )}
          {showNotifications && (
            <Link to="/notifications" className="p-2 hover:bg-gray-100 rounded-xl transition-colors relative">
              <Bell className="w-5 h-5 text-gray-600" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}