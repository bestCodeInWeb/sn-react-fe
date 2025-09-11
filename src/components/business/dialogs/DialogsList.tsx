import { MagnifyingGlassIcon } from "@heroicons/react/24/solid";
import { useNavigate } from "react-router-dom";
import Input from "../../UI/Input";

const DialogsList = () => {
  const navigate = useNavigate();

  const onDialogClick = (id: string) => {
    navigate(`/dialogs/${id}`);
  };

  return (
    <div className="w-full xl:w-96 pr-3 bg-gray-100">
      <header className="w-full">
        <span className='relative'>
          <Input placeholder='Search dialogs' className="px-9" />
          <MagnifyingGlassIcon className="size-5 absolute top-1/2 left-3 -translate-y-1/2 text-gray-400" />
        </span>
      </header>
      <div className="h-[calc(100vh-140px)] overflow-y-auto scrollbar-md">
        <p onClick={() => onDialogClick("1")}>DialogsList</p>
        <p onClick={() => onDialogClick("2")}>DialogsList</p>
        <p onClick={() => onDialogClick("3")}>DialogsList</p>
        <p onClick={() => onDialogClick("4")}>DialogsList</p>
        <p onClick={() => onDialogClick("5")}>DialogsList</p>
        <p onClick={() => onDialogClick("6")}>DialogsList</p>
        <p onClick={() => onDialogClick("7")}>DialogsList</p>
        <p onClick={() => onDialogClick("8")}>DialogsList</p>
        <p onClick={() => onDialogClick("9")}>DialogsList</p>
        <p onClick={() => onDialogClick("10")}>DialogsList</p>
        <p onClick={() => onDialogClick("11")}>DialogsList</p>
        <p onClick={() => onDialogClick("12")}>DialogsList</p>
        <p onClick={() => onDialogClick("13")}>DialogsList</p>
        <p onClick={() => onDialogClick("14")}>DialogsList</p>
        <p onClick={() => onDialogClick("15")}>DialogsList</p>
        <p onClick={() => onDialogClick("16")}>DialogsList</p>
        <p onClick={() => onDialogClick("17")}>DialogsList</p>
        <p onClick={() => onDialogClick("18")}>DialogsList</p>
        <p onClick={() => onDialogClick("19")}>DialogsList</p>
        <p onClick={() => onDialogClick("19")}>DialogsList</p>
        <p onClick={() => onDialogClick("20")}>DialogsList</p>
        <p onClick={() => onDialogClick("21")}>DialogsList</p>
        <p onClick={() => onDialogClick("22")}>DialogsList</p>
        <p onClick={() => onDialogClick("23")}>DialogsList</p>
        <p onClick={() => onDialogClick("24")}>DialogsList</p>
        <p onClick={() => onDialogClick("25")}>DialogsList</p>
        <p onClick={() => onDialogClick("26")}>DialogsList</p>
        <p onClick={() => onDialogClick("27")}>DialogsList</p>
        <p onClick={() => onDialogClick("28")}>DialogsList</p>
        <p onClick={() => onDialogClick("29")}>DialogsList</p>
        <p onClick={() => onDialogClick("30")}>DialogsList</p>
        <p onClick={() => onDialogClick("31")}>DialogsList</p>
        <p onClick={() => onDialogClick("32")}>DialogsList</p>
        <p onClick={() => onDialogClick("33")}>DialogsList</p>
        <p onClick={() => onDialogClick("34")}>DialogsList</p>
        <p onClick={() => onDialogClick("35")}>DialogsList</p>
        <p onClick={() => onDialogClick("36")}>DialogsList</p>
        <p onClick={() => onDialogClick("37")}>DialogsList</p>
        <p onClick={() => onDialogClick("38")}>DialogsList</p>
      </div>
    </div>
  );
};

export default DialogsList;
