import ManagerTemplate from "@/components/managerTemplate";
import MenuList from "../menuList";

export const metadata = { title: "Berita | Fooder" };

export default function BeritaLayout({ children }: { children: React.ReactNode }) {
  return (
    <ManagerTemplate title="Berita" id="berita" menuList={MenuList}>
      {children}
    </ManagerTemplate>
  );
}
