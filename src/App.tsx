import { Button } from "antd";
import "./App.css";
import { ModalForm } from "./ModalForm";
import { useDialog } from "./hooks/use-dialog";

const mockData = {
  name: "John Doe",
  gender: "male",
  email: "asd@gmail.com",
  phone: "1234567890",
  address: "123 Main St, Anytown, USA",
};

function App() {
  const { data, open, hideDialog, showDialog } = useDialog<typeof mockData>();

  return (
    <div className="m-44 space-x-2">
      <Button type="primary" size="large" onClick={() => showDialog()}>
        Create
      </Button>
      <Button type="primary" size="large" onClick={() => showDialog(mockData)}>
        Edit
      </Button>
      <ModalForm open={open} onCancel={hideDialog} data={data} />
    </div>
  );
}

export default App;
