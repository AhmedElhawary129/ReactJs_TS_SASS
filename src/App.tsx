import { Ban, Bell, CheckCheck, Info, TriangleAlert } from "lucide-react";
import Alert from "./components/ui/Alert/Alert";

const App = () => {
  return (
    <div>
      <Alert
        type={"alert-default"}
        icon={<Bell size={20} />}
        title={"Upgrade your plan"}
      >
        <p>
          "Lorem, ipsum dolor sit amet consectetur adipisicing elit.
          Debitisipsam incidunt <a href="/">laboriosam</a> veritatis
          voluptatibus dignissimos nostrum sintaliquam autem exercitationem
          quia."
        </p>
      </Alert>
      <Alert
        type={"alert-info"}
        icon={<Info size={20} />}
        title={"Note"}
        description="Lorem, ipsum dolor sit amet consectetur adipisicing elit. Debitis ipsam
        incidunt veritatis voluptatibus dignissimos nostrum sint aliquam autem
        exercitationem quia."
      />
      <Alert
        type={"alert-success"}
        icon={<CheckCheck size={20} />}
        title={"Your order has been processed"}
        description="Lorem, ipsum dolor sit amet consectetur adipisicing elit. Debitis
            ipsam inciduntveritatis voluptatibus dignissimos nostrum sint
            aliquam autem exercitationem quia."
      />
      <Alert
        type={"alert-error"}
        icon={<Ban size={20} />}
        title={"Something went wrong"}
        description="Lorem, ipsum dolor sit amet consectetur adipisicing elit. Debitis ipsam
        incidunt veritatis voluptatibus dignissimos nostrum sint aliquam autem
        exercitationem quia."
      />
      <Alert
        type={"alert-warning"}
        icon={<TriangleAlert size={20} />}
        title={"Tips & Tricks"}
        description="Lorem, ipsum dolor sit amet consectetur adipisicing elit. Debitis ipsam
        incidunt veritatis voluptatibus dignissimos nostrum sint aliquam autem
        exercitationem quia."
      />
    </div>
  );
};

export default App;
