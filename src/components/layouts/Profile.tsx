import Image from "next/image";
import MyPhoto from "../../assets/profile/MyProfile.png";

export default function Profile() {
  return (
    <div className="flex justify-center items-center z-10">
      <div className="relative w-60 h-60 sm:w-48 sm:h-48 md:w-80 md:h-80 lg:w-150 lg:h-150 rounded-full overflow-hidden shadow-lg border border-white/30">
        <Image src={MyPhoto} alt="Mockup" fill className="object-cover" />
      </div>
    </div>
  );
}
