import BaseDirectories from "@/baseDir/baseDirectories";
import { sideBar } from "@/data/landing";
import { signOutUser } from "@/lib/signOut";
import { mdiLogout } from "@mdi/js";
import Icon from "@mdi/react";
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

const Sidebar = ({ onNavigate }: { onNavigate?: () => void }) => {
  const navigate = useNavigate();
  const [signingOut, setSigningOut] = useState(false);
  const signOut = async () => {
    setSigningOut(true);
    onNavigate?.();
    await signOutUser().catch(() => undefined);
    navigate("/login", { replace: true });
  };
  return (
    <aside className="flex flex-col  h-full mx-4 justify-between ">
      <div className="">
        <div className="">
          <img loading="lazy" decoding="async" src={`${BaseDirectories.LOGOS_DIR}/brand.png`} alt="Loadstone" />
        </div>
        <div className="mt-8">
          <div className="flex flex-col space-y-6">
            {sideBar.map((link) => {
              return (
                <div className="relative group " key={link.text}>
                  <NavLink
                    to={link.url}
                    end={link.url === "/dashboard"}
                    onClick={onNavigate}
                    className={({ isActive }) =>
                      ` font-bold flex items-center px-4 space-x-2 py-2 ${
                        isActive
                          ? "text-brand-white flex bg-brand-purple rounded-md "
                          : " flex text-start text-gray-700"
                      }`
                    }
                  >
                    {" "}
                    <Icon path={link.icon} className="size-4 font-bold" />
                    <span className="">{link.text}</span>
                  </NavLink>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <button
        type="button"
        onClick={signOut}
        disabled={signingOut}
        className="mb-6 inline-flex items-center justify-start gap-2 rounded-md px-4 py-2 font-bold text-gray-700 hover:bg-red-50 hover:text-red-700 disabled:opacity-60"
      >
        <Icon path={mdiLogout} className="size-4" />
        <span>{signingOut ? "Signing out…" : "Sign out"}</span>
      </button>
    </aside>
  );
};
export default Sidebar;
