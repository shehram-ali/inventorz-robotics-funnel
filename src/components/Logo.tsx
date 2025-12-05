import logo from "@/assets/logo.png";

const Logo = () => {
  return (
    <div className="flex justify-center py-6">
      <img src={logo} alt="Inventorz.ae - Inventing Inventors" className="h-16 md:h-20" />
    </div>
  );
};

export default Logo;
