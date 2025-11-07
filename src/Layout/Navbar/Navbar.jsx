import { BiLogoLinkedin, BiSolidPhoneCall } from "react-icons/bi";
import {
  FaFacebookF,
  FaPinterestP,
  FaRegHeart,
  FaTwitter,
} from "react-icons/fa";
import { PiMapPinAreaFill } from "react-icons/pi";
import { RiInstagramFill } from "react-icons/ri";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import Marquee from "react-fast-marquee";
import { TfiShoppingCartFull } from "react-icons/tfi";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const closeAllDetails = () => {
    document
      .querySelectorAll("details[open]")
      .forEach((d) => d.removeAttribute("open"));
  };

  const navOptions = (
    <>
      <li>
        <NavLink
          className={({ isActive }) =>
            `${isActive ? "bg-none border-b-2 border-[#228800]" : ""}`
          }
          to="/"
          onClick={closeAllDetails}
        >
          Home
        </NavLink>
      </li>
      <li>
        <NavLink
          className={({ isActive }) =>
            `${isActive ? "bg-none border-b-2 border-[#228800]" : ""}`
          }
          to="/about"
          onClick={closeAllDetails}
        >
          About
        </NavLink>
      </li>
      <li className="relative group">
        <span className="cursor-pointer flex items-center">
          Products
          <svg
            className="ml-1 h-4 w-4 transition-transform group-hover:rotate-180"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </span>
        <ul
          className="bg-white text-black border-b-2 space-y-1 w-60 absolute top-10 -left-4 p-4
                    shadow-lg rounded
                    opacity-0 scale-95
                    pointer-events-none
                    transition
                    group-hover:opacity-100 group-hover:scale-100 group-hover:pointer-events-auto"
        >
          <li className="hover:bg-[#228800] hover:text-white  text-sm">
            <NavLink
              className={({ isActive }) =>
                `${
                  isActive
                    ? "bg-[#228800] text-white"
                    : "hover:bg-[#228800] hover:text-white"
                }`
              }
              to="/curry"
              onClick={closeAllDetails}
            >
              Curry Product
            </NavLink>
          </li>
          <li className="hover:bg-[#228800] hover:text-white  text-sm">
            <NavLink
              className={({ isActive }) =>
                `${
                  isActive
                    ? "bg-[#228800] text-white"
                    : "hover:bg-[#228800] hover:text-white"
                }`
              }
              to="/grocery"
              onClick={closeAllDetails}
            >
              Grocery product
            </NavLink>
          </li>
          <li className="hover:bg-[#228800] hover:text-white  text-sm">
            <NavLink
              className={({ isActive }) =>
                `${
                  isActive
                    ? "bg-[#228800] text-white"
                    : "hover:bg-[#228800] hover:text-white"
                }`
              }
              to="/baby"
              onClick={closeAllDetails}
            >
              Baby product
            </NavLink>
          </li>
          <li className="hover:bg-[#228800] hover:text-white  text-sm">
            <NavLink
              className={({ isActive }) =>
                `${
                  isActive
                    ? "bg-[#228800] text-white"
                    : "hover:bg-[#228800] hover:text-white"
                }`
              }
              to="/cosmetics"
              onClick={closeAllDetails}
            >
              Cosmetics product
            </NavLink>
          </li>
          <li className="hover:bg-[#228800] hover:text-white  text-sm">
            <NavLink
              className={({ isActive }) =>
                `${
                  isActive
                    ? "bg-[#228800] text-white"
                    : "hover:bg-[#228800] hover:text-white"
                }`
              }
              to="/cloth "
              onClick={closeAllDetails}
            >
              Cloth product
            </NavLink>
          </li>
          <li className="hover:bg-[#228800] hover:text-white  text-sm">
            <NavLink
              className={({ isActive }) =>
                `${
                  isActive
                    ? "bg-[#228800] text-white"
                    : "hover:bg-[#228800] hover:text-white"
                }`
              }
              to="/electronic"
              onClick={closeAllDetails}
            >
              Electronic product
            </NavLink>
          </li>
          <li className="hover:bg-[#228800] hover:text-white  text-sm">
            <NavLink
              className={({ isActive }) =>
                `${
                  isActive
                    ? "bg-[#228800] text-white"
                    : "hover:bg-[#228800] hover:text-white"
                }`
              }
              to="/accessories"
              onClick={closeAllDetails}
            >
              Accessories product
            </NavLink>
          </li>
          <li className="hover:bg-[#228800] hover:text-white  text-sm">
            <NavLink
              className={({ isActive }) =>
                `${
                  isActive
                    ? "bg-[#228800] text-white"
                    : "hover:bg-[#228800] hover:text-white"
                }`
              }
              to="/others"
              onClick={closeAllDetails}
            >
              Others product
            </NavLink>
          </li>
        </ul>
      </li>
      <li>
        <NavLink
          to="/contact"
          onClick={closeAllDetails}
          className={({ isActive }) =>
            `${isActive ? "bg-none text2 border-b-2 border-[#228800]" : ""}`
          }
        >
          Contact
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/wishlist"
          onClick={closeAllDetails}
          className={({ isActive }) =>
            `${isActive ? "bg-none text2 border-b-2 border-[#228800]" : ""}`
          }
        >
          <FaRegHeart size={25} className="mt-1" />
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/cart"
          onClick={closeAllDetails}
          className={({ isActive }) =>
            `${isActive ? "bg-none text2 border-b-2 border-[#228800]" : ""}`
          }
        >
          <TfiShoppingCartFull size={25} className="mt-1" />
        </NavLink>
      </li>
    </>
  );

  return (
    <div className="">
      {/* top nav  */}

      <div className="bg-amber-300 px-4 py-1">
        <div className="hidden lg:flex items-center text-black">
          <div className="w-5/12 flex justify-start items-center gap-2">
            <PiMapPinAreaFill size={24} />
            <p className="font-medium text-lg">বাংলাদেশ (BD)</p>
          </div>
          <div>
            <Marquee speed={80}>
              🛒 আজকের বাজার অফার! 🎉 আজকের দিনে পেয়ে যান চমৎকার সব ছাড় ও অফার
              — শুধুমাত্র আজকের জন্য! 🥦 সবজি ও ফলমূলে ২০% পর্যন্ত ছাড়! 🍚
              চাল-ডালে বিশেষ মূল্যছাড়! 🥩 মাংস ও মাছে এক্সক্লুসিভ ডিসকাউন্ট! 🧴
              নিত্যপ্রয়োজনীয় পণ্যে কিনুন ১টি, পান ১টি ফ্রি! 📍 অফারটি সীমিত
              সময়ের জন্য প্রযোজ্য। ⏰ আজই চলে আসুন নিকটস্থ বাজারে বা অনলাইনে
              অর্ডার করুন! 📞 অর্ডার ও বিস্তারিত জানতে কল করুন: ০১XXXXXXXXX 🌐
              ভিজিট করুন: www.ajkerbazar.com
            </Marquee>
          </div>
          <div className="w-6/12 flex justify-end items-center gap-2">
            <BiSolidPhoneCall size={24} />
            <p className="text-lg"> +880 1XXXXXXXXXX</p>
          </div>
        </div>
      </div>
      {/* Ended Top nav  */}

      {/* main nav  */}

      <div className="bg-[#43c24e] px-4 py-1">
        <div className="flex justify-between items-center text2 relative">
          <div>
            <div className="dropdown lg:hidden absolute right-0 top-7">
              <div
                tabIndex={0}
                // onClick={() => setIsOpen(!isOpen)}
                // onClick={() => setIsOpen((o) => !o)}
                onMouseEnter={() => setIsOpen((o) => !o)}
                role="button"
                className=" lg:hidden absolute right-2"
              >
                {isOpen ? <X size={28} /> : <Menu size={28} />}
              </div>
              <ul
                tabIndex={0}
                className={`menu menu-sm overflow-y-auto left-0 bgC text2 z-20 mt-10 w-96 h-screen rounded-lg p-6 pt-16 shadow space-y-10 transition-all ${
                  isOpen ? "block" : "hidden"
                }`}
              >
                {/* {navOptions} */}
                {/* <li>
                  <NavLink
                    to="/"
                    className={({ isActive }) =>
                      `${
                        isActive
                          ? "bg1 text1 text-xl border-b-2 py-2"
                          : "hover:bg-[#228800] hover:text-white text-xl border-b-2 md:border-b-2 py-2"
                      }`
                    }
                  >
                    Home
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/about"
                    className={({ isActive }) =>
                      `${
                        isActive
                          ? "bg1 text1 text-xl border-b-2 py-2"
                          : "hover:bg-[#228800] hover:text-white text-xl border-b-2 md:border-b-2 py-2"
                      }`
                    }
                  >
                    About
                  </NavLink>
                </li>
                <li>
                  <details>
                    <summary className="text-xl border-b-2 md:border-b-2 pb-4 md:pb-0">
                      Products
                    </summary>
                    <ul className=" lg:bg-white text-black lg:border-b-2 rounded-sm w-40">
                      <li>
                        <NavLink
                          className={({ isActive }) =>
                            `${
                              isActive
                                ? "bg1 text1 text-xl border-b-2 md:border-b-2 py-2 w-64 mt-2"
                                : "text2 text-xl border-b-2 md:border-b-2 py-2 w-64 mt-2"
                            }`
                          }
                          to="/clover-flex"
                        >
                          Clover Flex 3G & 4G
                        </NavLink>
                      </li>
                      <li>
                        <NavLink
                          className={({ isActive }) =>
                            `${
                              isActive
                                ? "bg1 text1 text-xl border-b-2 md:border-b-2 py-2 w-64 mt-2"
                                : "text2 text-xl border-b-2 md:border-b-2 py-2 w-64 mt-2"
                            }`
                          }
                          to="/clover-duo"
                        >
                          Clover Duo Station
                        </NavLink>
                      </li>
                      <li>
                        <NavLink
                          className={({ isActive }) =>
                            `${
                              isActive
                                ? "bg1 text1 text-xl border-b-2 md:border-b-2 py-2 w-64 mt-2"
                                : "text2 text-xl border-b-2 md:border-b-2 py-2 w-64 mt-2"
                            }`
                          }
                          to="/a920-android"
                        >
                          A920 Android SmartPOS
                        </NavLink>
                      </li>
                      <li>
                        <NavLink
                          className={({ isActive }) =>
                            `${
                              isActive
                                ? "bg1 text1 text-xl border-b-2 md:border-b-2 py-2 w-64 mt-2"
                                : "text2 text-xl border-b-2 md:border-b-2 py-2 w-64 mt-2"
                            }`
                          }
                          to="/a80-andriod"
                        >
                          A80 Android Desktop
                        </NavLink>
                      </li>
                      <li>
                        <NavLink
                          className={({ isActive }) =>
                            `${
                              isActive
                                ? "bg1 text1 text-xl border-b-2 md:border-b-2 py-2 w-64 mt-2"
                                : "text2 text-xl border-b-2 md:border-b-2 py-2 w-64 mt-2"
                            }`
                          }
                          to="/desk"
                        >
                          Desk/5000 Countertop Terminal
                        </NavLink>
                      </li>
                      <li>
                        <NavLink
                          className={({ isActive }) =>
                            `${
                              isActive
                                ? "bg1 text1 text-xl border-b-2 md:border-b-2 py-2 w-64 mt-2"
                                : "text2 text-xl border-b-2 md:border-b-2 py-2 w-64 mt-2"
                            }`
                          }
                          to="/move"
                        >
                          Move/5000 Wireless Terminal
                        </NavLink>
                      </li>
                      <li>
                        <NavLink
                          className={({ isActive }) =>
                            `${
                              isActive
                                ? "bg1 text1 text-xl border-b-2 md:border-b-2 py-2 w-64 mt-2"
                                : "text2 text-xl border-b-2 md:border-b-2 py-2 w-64 mt-2"
                            }`
                          }
                          to="/newland"
                        >
                          Newland N910 Smart Terminal
                        </NavLink>
                      </li>
                      <li>
                        <NavLink
                          className={({ isActive }) =>
                            `${
                              isActive
                                ? "bg1 text1 text-xl border-b-2 md:border-b-2 py-2 w-64 mt-2"
                                : "text2 text-xl border-b-2 md:border-b-2 py-2 w-64 mt-2"
                            }`
                          }
                          to="/poynt"
                        >
                          Poynt C Smart Terminal
                        </NavLink>
                      </li>
                    </ul>
                  </details>
                </li>
                <li>
                  <NavLink
                    to="/services"
                    className={({ isActive }) =>
                      `${
                        isActive
                          ? "bg1 text1 text-xl border-b-2 py-2"
                          : "hover:bg-[#228800] hover:text-white text-xl border-b-2 md:border-b-2 py-2"
                      }`
                    }
                  >
                    Services
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/features"
                    className={({ isActive }) =>
                      `${
                        isActive
                          ? "bg1 text1 text-xl border-b-2 py-2"
                          : "hover:bg-[#228800] hover:text-white text-xl border-b-2 md:border-b-2 py-2"
                      }`
                    }
                  >
                    Features
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/partnership"
                    className={({ isActive }) =>
                      `${
                        isActive
                          ? "bg1 text1 text-xl border-b-2 py-2"
                          : "hover:bg-[#228800] hover:text-white text-xl border-b-2 md:border-b-2 py-2"
                      }`
                    }
                  >
                    Partnership
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    className={({ isActive }) =>
                      `${
                        isActive
                          ? "bg1 text1 text-xl border-b-2 py-2"
                          : "hover:bg-[#228800] hover:text-white text-xl border-b-2 md:border-b-2 py-2"
                      }`
                    }
                    to="/contact"
                  >
                    Contact
                  </NavLink>
                </li> */}
                <li>
                  <Link to="/contact" className="btn1 uppercase w-48">
                    Get started
                  </Link>
                </li>
              </ul>
            </div>
            <Link to="/">
              <div className="">
                <h1 className="text-2xl">আজকের বাজার</h1>
              </div>
            </Link>
          </div>
          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal items-center gap-2 text-xl  font-medium">
              {navOptions}
              {/* <li>
                <NavLink
                  className={({ isActive }) =>
                    `${
                      isActive
                        ? "bg-none text2 border-b-2 border-[#228800]"
                        : ""
                    }`
                  }
                  to="/about"
                  onClick={closeAllDetails}
                >
                  About
                </NavLink>
              </li>
              <li className="relative group">
                <span className="cursor-pointer flex items-center">
                  Products
                  <svg
                    className="ml-1 h-4 w-4 transition-transform group-hover:rotate-180"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </span>
                <ul
                  className="bg-white text-black border-b-2 space-y-1 w-60 absolute top-11 -left-4 p-4 
                    shadow-lg rounded
                    opacity-0 scale-95
                    pointer-events-none
                    transition
                    group-hover:opacity-100 group-hover:scale-100 group-hover:pointer-events-auto"
                >
                  <li className="hover:bg-[#228800] hover:text-white  text-sm">
                    <NavLink
                      className={({ isActive }) =>
                        `${
                          isActive
                            ? "bg1 text1"
                            : "hover:bg-[#228800] hover:text-white"
                        }`
                      }
                      to="/curry"
                      onClick={closeAllDetails}
                    >
                      Curry Product
                    </NavLink>
                  </li>
                  <li className="hover:bg-[#228800] hover:text-white  text-sm">
                    <NavLink
                      className={({ isActive }) =>
                        `${
                          isActive
                            ? "bg1 text1"
                            : "hover:bg-[#228800] hover:text-white"
                        }`
                      }
                      to="/grocery"
                      onClick={closeAllDetails}
                    >
                      Grocery product
                    </NavLink>
                  </li>
                  <li className="hover:bg-[#228800] hover:text-white  text-sm">
                    <NavLink
                      className={({ isActive }) =>
                        `${
                          isActive
                            ? "bg1 text1"
                            : "hover:bg-[#228800] hover:text-white"
                        }`
                      }
                      to="/baby"
                      onClick={closeAllDetails}
                    >
                     Baby product
                    </NavLink>
                  </li>
                  <li className="hover:bg-[#228800] hover:text-white  text-sm">
                    <NavLink
                      className={({ isActive }) =>
                        `${
                          isActive
                            ? "bg1 text1"
                            : "hover:bg-[#228800] hover:text-white"
                        }`
                      }
                      to="/cosmetics"
                      onClick={closeAllDetails}
                    >
                      Cosmetics product
                    </NavLink>
                  </li>
                  <li className="hover:bg-[#228800] hover:text-white  text-sm">
                    <NavLink
                      className={({ isActive }) =>
                        `${
                          isActive
                            ? "bg1 text1"
                            : "hover:bg-[#228800] hover:text-white"
                        }`
                      }
                      to="/cloth "
                      onClick={closeAllDetails}
                    >
                      Cloth product
                    </NavLink>
                  </li>
                  <li className="hover:bg-[#228800] hover:text-white  text-sm">
                    <NavLink
                      className={({ isActive }) =>
                        `${
                          isActive
                            ? "bg1 text1"
                            : "hover:bg-[#228800] hover:text-white"
                        }`
                      }
                      to="/electronic"
                      onClick={closeAllDetails}
                    >
                      Electronic product
                    </NavLink>
                  </li>
                  <li className="hover:bg-[#228800] hover:text-white  text-sm">
                    <NavLink
                      className={({ isActive }) =>
                        `${
                          isActive
                            ? "bg1 text1"
                            : "hover:bg-[#228800] hover:text-white"
                        }`
                      }
                      to="/accessories"
                      onClick={closeAllDetails}
                    >
                      Accessories product
                    </NavLink>
                  </li>
                  <li className="hover:bg-[#228800] hover:text-white  text-sm">
                    <NavLink
                      className={({ isActive }) =>
                        `${
                          isActive
                            ? "bg1 text1"
                            : "hover:bg-[#228800] hover:text-white"
                        }`
                      }
                      to="/others"
                      onClick={closeAllDetails}
                    >
                      Others product
                    </NavLink>
                  </li>
                </ul>
              </li>
              <li>
                <NavLink
                  to="/contact"
                  onClick={closeAllDetails}
                  className={({ isActive }) =>
                    `${
                      isActive
                        ? "bg-none text2 border-b-2 border-[#228800]"
                        : ""
                    }`
                  }
                >
                  Contact
                </NavLink>
              </li> */}
            </ul>
          </div>
          <div>
            <Link to="/contact" className="text-sm uppercase">
              Get started
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
