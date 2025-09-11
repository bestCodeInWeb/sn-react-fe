import { Outlet, useParams } from "react-router-dom";
import MainLayout from "../components/layouts/MainLayout";
import DialogsList from "../components/business/dialogs/DialogsList";
import { useMemo } from "react";

const DialogsPage = () => {
  const { id } = useParams();

  const isDialogOpen = useMemo(() => {
    return !!id;
  }, [id]);

  return (
    <MainLayout>
      <div className="flex min-h-[calc(100vh-90px)]">
        <div className={`${isDialogOpen ? 'hidden xl:block' : 'flex-grow-1'}`}>
          <DialogsList />
        </div>
        <div className={`${!isDialogOpen ? 'hidden xl:block' : 'flex-grow-1'}`}>
          <Outlet />
        </div>
      </div>
    </MainLayout>
  );
};

export default DialogsPage;
