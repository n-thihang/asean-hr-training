import { DatePicker } from "antd";
import dayjs from "dayjs";

import "./index.scss";
import { useEffect, useState } from "react";

type PickerType = "day" | "week" | "month" | "year" | null;

const generateDummyData = () => {
  return {
    salesAmount: `¥${(Math.random() * 10000).toFixed(2)}`,
    estimatedSalesAmount: `¥${(Math.random() * 10000).toFixed(2)}`,
    purchaseAmount: `¥${(Math.random() * 10000).toFixed(2)}`,
  };
};

const InventoryManager = () => {
  const [selected, setSelected] = useState<PickerType>(null);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [data, setData] = useState({
    salesAmount: "¥00.00",
    estimatedSalesAmount: "¥00.00",
    purchaseAmount: "¥00.00",
  });

  useEffect(() => {
    if (selectedDate) {
      const fetchedData = generateDummyData();
      setData(fetchedData);
    } else {
      setData({
        salesAmount: "¥00.00",
        estimatedSalesAmount: "¥00.00",
        purchaseAmount: "¥00.00",
      });
    }
  }, [selectedDate]);

  const handleChange = (date: dayjs.Dayjs | null, dateString: string | string[], pickerType: PickerType) => {
    if (Array.isArray(dateString)) {
      setSelectedDate(dateString.join(" - "));
    } else {
      setSelectedDate(dateString || null);
    }
    setSelected((prev) => (prev === pickerType ? null : pickerType));
  };

  return (
    <div className='valueBaseInventory'>
      <div className='valueBaseInventory-title'>Valued-Based Inventory Management</div>
      <div className='time-selector'>
        <div className='showDate'>{selectedDate ? `${selectedDate}` : ""}</div>
        <DatePicker
          placeholder='Specify Date'
          disabled={selected !== "day" && selected !== null}
          onChange={(date, dateString) => handleChange(date, dateString, "day")}
        />
        <DatePicker
          picker='week'
          placeholder='1 week'
          disabled={selected !== "week" && selected !== null}
          onChange={(date, dateString) => handleChange(date, dateString, "week")}
        />
        <DatePicker
          picker='month'
          placeholder='1 month'
          disabled={selected !== "month" && selected !== null}
          onChange={(date, dateString) => handleChange(date, dateString, "month")}
        />
        <DatePicker
          picker='year'
          placeholder='1 year'
          disabled={selected !== "year" && selected !== null}
          onChange={(date, dateString) => handleChange(date, dateString, "year")}
        />
      </div>
      <div className='amount'>
        <div className='SalesAmount'>
          <div>Sales Amount</div>
          <div>{data.salesAmount}</div>
        </div>
        <div className='EstimatedSalesAmount'>
          <div>Estimated Sales Amount</div>
          <div>{data.estimatedSalesAmount}</div>
        </div>
        <div className='PurchaseAmount'>
          <div>Purchase Amount</div>
          <div>{data.purchaseAmount}</div>
        </div>
      </div>
    </div>
  );
};

export default InventoryManager;
