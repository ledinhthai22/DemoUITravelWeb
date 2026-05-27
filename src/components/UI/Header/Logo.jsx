import { useNavigate, useLocation } from 'react-router-dom';
import LogoImg from '~/assets/Image/Logo.png';

export default function Logo() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleClick = () => {
    if (location.pathname === "/") {
      window.location.reload(); // đang ở home → reload
    } else {
      navigate("/"); // chưa ở home → chuyển về
    }
  };

  return (
    <div onClick={handleClick} className="flex items-center gap-2 cursor-pointer">
      <img src={LogoImg} className="h-9 w-auto" alt="Logo" />
      <span className="text-lg md:text-xl font-bold text-slate-600 hover:text-blue-600">
        Lối Riêng Travel
      </span>
    </div>
  );
}