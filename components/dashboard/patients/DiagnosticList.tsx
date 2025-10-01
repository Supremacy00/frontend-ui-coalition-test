import { Diagnostic } from "@/@types";

type Props = {
  diagnosticList: Diagnostic[];
};

const DiagnosticList = ({ diagnosticList }: Props) => {
  return (
    <section className="bg-white rounded-2xl px-5 pt-5 mb-5">
      <h3 className="text-2xl font-extrabold text-primary">Diagnostic List</h3>
      <div className="grid grid-cols-3 gap-20 mt-5 mb-3 text-sm font-bold py-3 px-4 bg-neutral rounded-full">
        <span>Problem</span>
        <span>Description</span>
        <span>Status</span>
      </div>
      {diagnosticList.map((item, index) => (
        <div
          key={index}
          className="grid grid-cols-3 gap-20 p-4 border-b border-gray-100 last:border-none text-sm text-primary"
        >
          <h3 className="font-medium">{item.name}</h3>
          <h3>{item.description}</h3>
          <h3 className="font-light">{item.status}</h3>
        </div>
      ))}
    </section>
  );
};

export default DiagnosticList;
