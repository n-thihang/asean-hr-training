import React, { useCallback, useState } from "react";
import { Badge, Calendar, Radio, Row } from "antd";
import type { BadgeProps, CalendarProps } from "antd";
import type { Dayjs } from "dayjs";
import dayjs from "dayjs";
import updateLocale from "dayjs/plugin/updateLocale";
import { GetListData, getMonthData } from "@constants/*";

import "./index.scss";

// dayjs.extend(updateLocale);
// dayjs.updateLocale("en", {
//   weekdaysMin: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
//   shortWeekDays: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"],
// });

const CalendarComponent: React.FC = () => {
  const [value, setValue] = useState(dayjs());
  const [viewMode, setViewMode] = useState<"month" | "year">("month"); //| "week"
  const [selectedButton, setSelectedButton] = useState<"previous" | "today" | "next" | "month" | "year">("month");

  // const weekCellRender = (date: Dayjs) => {
  //   const listData = getListData(date);
  //   return (
  //     <ul className='events'>
  //       {listData.map((item) => (
  //         <li key={item.content}>
  //           <Badge status={item.type as BadgeProps["status"]} text={item.content} />
  //         </li>
  //       ))}
  //     </ul>
  //   );
  // };

  const monthCellRender = useCallback((date: Dayjs) => {
    const listData = GetListData(date);
    return (
      <ul className='events'>
        {listData.map((item) => (
          <li key={item.content}>
            <Badge status={item.type as BadgeProps["status"]} text={item.content} />
          </li>
        ))}
      </ul>
    );
  }, []);

  const yearCellRender = useCallback((date: Dayjs) => {
    const num = getMonthData(date);
    return num ? (
      <div className='notes-month'>
        <section>{num}</section>
        <span>Backlog number</span>
      </div>
    ) : null;
  }, []);

  const getDateRange = useCallback(() => {
    switch (viewMode) {
      case "year":
        return `${value.format("YYYY")}`;
      default:
        return `${value.format("MMMM YYYY")}`;
    }
  }, [value, viewMode]);

  const onSelect = useCallback((newValue: Dayjs) => {
    setValue(newValue);
  }, []);

  const onPanelChange = useCallback((newValue: Dayjs) => {
    setValue(newValue);
  }, []);

  const cellRender: CalendarProps<Dayjs>["cellRender"] = useCallback(
    (current: Dayjs, info: any) => {
      // if (info.type === "week") return weekCellRender(current);
      if (info.type === "date") return monthCellRender(current);
      if (info.type === "month") return yearCellRender(current);
      return info.originNode;
    },
    [monthCellRender, yearCellRender],
  );

  const headerRender = useCallback(
    () => (
      <Row className='container'>
        <Radio.Group size='middle'>
          <Radio.Button
            className={"default"}
            onClick={() => setValue(value.add(-1, viewMode === "year" ? "year" : "month"))}
          >
            Previous {viewMode === "year" ? "Year" : "Month"}
          </Radio.Button>
          <Radio.Button className={"default"} onClick={() => setValue(dayjs())}>
            Today
          </Radio.Button>
          <Radio.Button
            className={"default"}
            onClick={() => setValue(value.add(1, viewMode === "year" ? "year" : "month"))}
          >
            Next {viewMode === "year" ? "Year" : "Month"}
          </Radio.Button>
        </Radio.Group>
        <Row>
          <span className='SelectedDate'>{getDateRange()}</span>
        </Row>
        <Radio.Group size='middle'>
          <Radio.Button
            className={selectedButton === "month" ? "selected" : "default"}
            onClick={() => {
              setSelectedButton("month");
              setViewMode("month");
            }}
          >
            Month
          </Radio.Button>
          {/* <Radio.Button onClick={() => setViewMode("week")}>Week</Radio.Button> */}
          <Radio.Button
            className={selectedButton === "year" ? "selected" : "default"}
            onClick={() => {
              setSelectedButton("year");
              setViewMode("year");
            }}
          >
            Year
          </Radio.Button>
        </Radio.Group>
      </Row>
    ),
    [value, viewMode, getDateRange],
  );

  return (
    <div className='calendar'>
      <div className='calendar-header'>
        <div className='calendar-title'>Scheduled Deposit Calendar</div>
        {/* <div className='relative w-6 h-6' /> */}
      </div>
      <Calendar
        cellRender={cellRender}
        fullscreen
        value={value}
        onSelect={onSelect}
        onPanelChange={onPanelChange}
        headerRender={headerRender}
        mode={viewMode}
      />
    </div>
  );
};

export default CalendarComponent;
