import { useState } from "react";
import { FaChevronLeft } from "react-icons/fa";
import { FaChevronDown } from "react-icons/fa";

const dropDownItems = [
  { label: "First Name", value: "first_name" },
  { label: "Last Name", value: "last_name" },
  { label: "Gender", value: "gender" },
  { label: "Age", value: "age" },
  { label: "Account name", value: "account_name" },
  { label: "City", value: "city" },
  { label: "State", value: "state" },
];

type ModalBoxProps = {
  setIsModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

interface SchemaProps {
  label: string;
  value: string;
}

const ModalBox = ({ setIsModalOpen }: ModalBoxProps) => {
  const [availiableItems, setAvailiableItems] =
    useState<SchemaProps[]>(dropDownItems);
  const [isSchemaSelect, setIsSchemaSelect] = useState<boolean>(false);
  const [isSchemaUpdate, setIsSchemaUpdate] = useState<boolean>(false);
  const [updateSchema, setUpdateSchema] = useState<SchemaProps>();
  const [selectedSchema, setSelectedSchema] = useState<SchemaProps>({
    label: "Add schema to segment",
    value: "add_schema",
  });
  const [addedItems, setAddedItems] = useState<SchemaProps[]>([]);

  const closeModal = () => setIsModalOpen(false);

  const handleSave = async () => {
    try {
      const result = {
        schema: addedItems.map(({ value, label }) => ({ [value]: label })),
      };
      const response = await fetch(
        "https://webhook.site/1cfd1670-da46-4de2-8e24-cebc6f6c9628",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(result),
        }
      );
      const results = await response.json();
      console.log("res", results);
    } catch (err) {
      throw new Error("add failed");
    }
  };

  const handleSelectSchema = () => {
    setIsSchemaSelect((prevSchema) => !prevSchema);
  };

  const handleSchema = (currentSchema: SchemaProps) => {
    setSelectedSchema(currentSchema);
    setIsSchemaSelect(false);
  };

  const handleNewSchema = () => {
    if (selectedSchema.value !== "add_schema") {
      setAddedItems((prevItems: SchemaProps[]) => [
        ...prevItems,
        selectedSchema,
      ]);
    }
    setSelectedSchema({
      label: "Add schema to segment",
      value: "add_schema",
    });
    setAvailiableItems((prevItems) =>
      prevItems.filter((item) => item.value !== selectedSchema.value)
    );
  };

  const handleUpdateSchema = (selected: SchemaProps) => {
    setUpdateSchema(selected);
    setIsSchemaUpdate((prev) => !prev);
  };

  const handleUpdate = (
    Selectedschema: SchemaProps,
    oldSchema: SchemaProps
  ) => {
    setAvailiableItems((prevItems) =>
      prevItems.map((item) =>
        item.value === oldSchema.value
          ? Selectedschema
          : item.value === Selectedschema.value
          ? oldSchema
          : item
      )
    );

    setAddedItems((prevItems) =>
      prevItems.map((item) =>
        item.value === oldSchema.value
          ? Selectedschema
          : item.value === Selectedschema.value
          ? oldSchema
          : item
      )
    );
  };

  return (
    <section className="relative h-full">
      <div className="flex gap-2 items-center bg-cyan-300 py-3 text-gray-50 px-3">
        <FaChevronLeft onClick={closeModal} />
        <h3>Saving Segment</h3>
      </div>
      <div className="p-2">
        <label className="mb-2">Enter the name of the Segment</label>
        <br />
        <input
          placeholder="Name of the Segment"
          required
          className="border-2 border-gray-200 leading-none py-3 px-4"
        />
        <p className="py-5">
          To save your segment, you need to add the schemas to build the query
        </p>
        {addedItems?.length > 0 && (
          <ul className="mb-2 border-2 border-blue-600 max-w-96">
            {addedItems.map((items) => (
              <li key={items.value} onClick={() => handleUpdateSchema(items)}>
                <section className="flex justify-between items-center border-2 border-gray-300 max-w-xs px-4 m-2">
                  <p className="py-3">{items?.label}</p>
                  <FaChevronDown
                    className={`transform transition-transform duration-100 ${
                      updateSchema?.value === items?.value ? "-rotate-180" : ""
                    }`}
                  />
                </section>
                {updateSchema?.value === items?.value && isSchemaUpdate && (
                  <section>
                    {availiableItems.map((dropDown) => (
                      <li
                        key={dropDown.value}
                        onClick={() => handleUpdate(dropDown, updateSchema)}
                        className="px-4 py-1 border border-gray-200 max-w-xs "
                      >
                        {dropDown.label}
                      </li>
                    ))}
                  </section>
                )}
              </li>
            ))}
          </ul>
        )}
        <div
          className="flex justify-between items-center border-2 border-gray-300 max-w-xs px-4"
          onClick={handleSelectSchema}
        >
          <p className="py-3">{selectedSchema.label}</p>
          <FaChevronDown
            className={`transform transition-transform duration-100 ${
              isSchemaSelect ? "-rotate-180" : ""
            }`}
          />
        </div>
        {isSchemaSelect && (
          <ul className="border-2 border-gray-300 mt-2 max-w-xs">
            {availiableItems.map((dropDown) => (
              <li
                key={dropDown.value}
                onClick={() => handleSchema(dropDown)}
                className="px-4 py-1 border border-gray-200"
              >
                {dropDown.label}
              </li>
            ))}
          </ul>
        )}
        <button className="my-10" onClick={handleNewSchema}>
          +Add new schema
        </button>
        <div className="bg-gray-200 p-4 -mx-2 flex gap-4 ">
          <button
            className="bg-cyan-300 text-gray-200 rounded-sm px-4 py-3 font-semibold leading-none"
            onClick={handleSave}
          >
            Save the Segment
          </button>
          <button
            className="bg-white text-red-500 px-4 py-3 rounded-sm font-semibold leading-none"
            onClick={closeModal}
          >
            Cancel
          </button>
        </div>
      </div>
    </section>
  );
};
export default ModalBox;
