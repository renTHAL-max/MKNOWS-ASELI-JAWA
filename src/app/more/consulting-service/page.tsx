import { ConsultingModules } from "@/app/modules/consulting-service/module";
import { NextPage } from "next";

const ConsultingPage: NextPage = () => {
  return (
    <>
      <div className="pt-[80px]">
        <ConsultingModules />
      </div>
    </>
  );
};

export default ConsultingPage;
