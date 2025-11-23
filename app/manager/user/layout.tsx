import ManagerTemplate from "@/components/managerTemplate";
import MenuList from "../menuList";

export const metadata = { title: "Profil | Fooder" };

export default function UserLayout({ children }: { children: React.ReactNode }) {
  return (
    <ManagerTemplate title="Profil" id="user" menuList={MenuList}>
      {children}
    </ManagerTemplate>
  );
}