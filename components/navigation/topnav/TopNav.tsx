"use client";
import Link from "next/link";
import Image from "next/image";

const TopNav = () => {
  const navItems = [
    {
      name: "Overview",
      icon: "/assets/icons/home.png",
      size: 15,
      active: "",
    },
    {
      name: "Patients",
      icon: "/assets/icons/group_FILL0.png",
      size: 19,
      active: "jessica-taylor",
    },
    {
      name: "Schedule",
      icon: "/assets/icons/calendar.png",
      size: 15,
      active: "",
    },
    {
      name: "Messages",
      icon: "/assets/icons/chat_bubble.png",
      size: 16,
      active: "",
    },
    {
      name: "Transactions",
      icon: "/assets/icons/credit_card.png",
      size: 17,
      active: "",
    },
  ];

  return (
    <header className="bg-white px-6 h-[72px] my-5 rounded-full w-[1564px] max-w-full">
      <div className="flex h-full items-center justify-between">
        <Link href="/" className="flex items-center">
          <Image
            src="/assets/logos/TestLogo.svg"
            alt="Logo"
            width={210.58}
            height={48}
            className="mr-2 shrink-0"
          />
        </Link>
        <nav className="flex items-center space-x-4 mx-4">
          {navItems.map((item) => (
            <div
              key={item.name}
              className={`flex items-center gap-1.5 text-sm px-4 py-2.5 rounded-full ${
                item.active === "jessica-taylor"
                  ? "bg-custom8"
                  : "hover:bg-gray-100"
              } text-primary font-bold`}
            >
              <Image
                src={item.icon}
                alt={item.name}
                width={item.size}
                height={item.size}
                className="shrink-0"
              />
              <span>{item.name}</span>
            </div>
          ))}
        </nav>

        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-2">
            <Image
              src="/assets/images/senior-woman-doctor.png"
              alt="Profile"
              width={44}
              height={44}
              className="rounded-full shrink-0"
            />
            <div>
              <h2 className="text-sm text-primary font-bold">
                Dr. Jose Simmons
              </h2>
              <h3 className="text-xs text-secondary">General Practitioner</h3>
            </div>
          </div>
          <div className="ml-2 h-8 w-px bg-gray-200" />
          <div className="flex items-center gap-3">
            <Image
              src="/assets/icons/settings.png"
              alt="Settings Icon"
              width={17}
              height={17}
              className="shrink-0"
            />

            <Image
              src="/assets/icons/more_vert.png"
              alt="Settings Icon"
              width={3.5}
              height={3}
              className="shrink-0"
            />
          </div>
        </div>
      </div>
    </header>
  );
};
export default TopNav;
